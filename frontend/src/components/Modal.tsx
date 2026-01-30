"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";

type ModalProps = {
  open: boolean;
  todo: {};
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const Modal = ({ open, setOpen }: ModalProps) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="sm:max-w-106.25"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>Edit Todo</DialogTitle>
          <DialogDescription>
            Make changes to your todo here. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid items-start gap-6">
          <div className="grid gap-3">
            <Label htmlFor="title">Title</Label>
            <Input id="title" onChange={() => {}} />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="description">Description</Label>
            <Textarea placeholder="description" onChange={() => {}} />
          </div>
          <div className="grid gap-3">
            <Field orientation="horizontal">
              <Checkbox
                checked={false}
                className="cursor-pointer"
                id="completed"
                onClick={() => {}}
              />
              <Label htmlFor="completed">Completed</Label>
            </Field>
          </div>
          <Button onClick={() => {}} type="button" className="cursor-pointer">
            Save changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
