import { t, type UnwrapSchema } from 'elysia'

export const OrderTransactionListJsonModel = {
  OrderTransactionListQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    order_ids: t.String(),
    store_id: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'id,order_id,amount,description' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    page_cursor: t.Optional(t.String()),
  }),
} as const

export type OrderTransactionListJsonModel = {
  [k in keyof typeof OrderTransactionListJsonModel]: UnwrapSchema<
    (typeof OrderTransactionListJsonModel)[k]
  >
}
