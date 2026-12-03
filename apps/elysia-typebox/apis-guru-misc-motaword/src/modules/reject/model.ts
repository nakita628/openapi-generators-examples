import { t, type UnwrapSchema } from 'elysia'

export const RejectModel = {
  rejectVendorApplicationParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type RejectModel = { [k in keyof typeof RejectModel]: UnwrapSchema<(typeof RejectModel)[k]> }
