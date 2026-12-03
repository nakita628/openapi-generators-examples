import { t, type UnwrapSchema } from 'elysia'

export const DeleteAccountModel = {
  deleteUserAccountParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type DeleteAccountModel = {
  [k in keyof typeof DeleteAccountModel]: UnwrapSchema<(typeof DeleteAccountModel)[k]>
}
