import { t, type UnwrapSchema } from 'elysia'

export const OrderCountJsonModel = {
  OrderCountQuery: t.Object({
    customer_id: t.Optional(t.String()),
    customer_email: t.Optional(t.String()),
    order_status: t.Optional(t.String()),
    order_status_ids: t.Optional(t.Array(t.String())),
    created_to: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    ids: t.Optional(t.String()),
    order_ids: t.Optional(t.String()),
    ebay_order_status: t.Optional(t.String()),
    financial_status: t.Optional(t.String()),
    fulfillment_status: t.Optional(t.String()),
    shipping_method: t.Optional(t.String()),
    delivery_method: t.Optional(t.String()),
    ship_node_type: t.Optional(t.String()),
  }),
  OrderCountResponse200: t.Object({
    result: t.Optional(
      t.Object({ orders_count: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderCountJsonModel = {
  [k in keyof typeof OrderCountJsonModel]: UnwrapSchema<(typeof OrderCountJsonModel)[k]>
}
