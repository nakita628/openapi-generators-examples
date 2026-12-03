import { t, type UnwrapSchema } from 'elysia'

export const OrderRefundAddJsonModel = {
  OrderRefundAddResponse200: t.Object({
    result: t.Optional(t.Object({ refund_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderRefundAddJsonModel = {
  [k in keyof typeof OrderRefundAddJsonModel]: UnwrapSchema<(typeof OrderRefundAddJsonModel)[k]>
}
