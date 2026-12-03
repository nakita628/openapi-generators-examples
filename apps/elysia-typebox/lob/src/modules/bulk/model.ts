import { t, type UnwrapSchema } from 'elysia'

export const BulkModel = {
  bulk_us_verificationsQuery: t.Object({
    case: t.Optional(t.UnionEnum(['upper', 'proper'], { default: 'upper' })),
  }),
} as const

export type BulkModel = { [k in keyof typeof BulkModel]: UnwrapSchema<(typeof BulkModel)[k]> }
