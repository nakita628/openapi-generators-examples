import { t, type UnwrapSchema } from 'elysia'

export const OrderStatusListJsonModel = {
  OrderStatusListQuery: t.Object({ store_id: t.Optional(t.String()) }),
  OrderStatusListResponse200: t.Object({
    result: t.Optional(
      t.Object({
        cart_order_statuses: t.Optional(
          t.Array(t.Object({ id: t.Optional(t.String()), name: t.Optional(t.String()) })),
        ),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderStatusListJsonModel = {
  [k in keyof typeof OrderStatusListJsonModel]: UnwrapSchema<(typeof OrderStatusListJsonModel)[k]>
}
