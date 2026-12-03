import { t, type UnwrapSchema } from 'elysia'

export const OrderFulfillmentStatusListJsonModel = {
  OrderFulfillmentStatusListResponse200: t.Object({
    result: t.Optional(
      t.Object({
        order_fulfillment_statuses: t.Optional(
          t.Array(t.Object({ id: t.Optional(t.String()), name: t.Optional(t.String()) })),
        ),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderFulfillmentStatusListJsonModel = {
  [k in keyof typeof OrderFulfillmentStatusListJsonModel]: UnwrapSchema<
    (typeof OrderFulfillmentStatusListJsonModel)[k]
  >
}
