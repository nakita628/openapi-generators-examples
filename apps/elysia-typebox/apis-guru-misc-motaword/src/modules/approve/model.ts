import { t, type UnwrapSchema } from 'elysia'

export const ApproveModel = {
  approveVendorApplicationParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type ApproveModel = {
  [k in keyof typeof ApproveModel]: UnwrapSchema<(typeof ApproveModel)[k]>
}
