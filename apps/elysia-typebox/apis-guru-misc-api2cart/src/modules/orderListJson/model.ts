import { t, type UnwrapSchema } from 'elysia'

export const OrderListJsonModel = {
  OrderListQuery: t.Object({
    customer_id: t.Optional(t.String()),
    customer_email: t.Optional(t.String()),
    phone: t.Optional(t.String()),
    order_status: t.Optional(t.String()),
    order_status_ids: t.Optional(t.Array(t.String())),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    page_cursor: t.Optional(t.String()),
    sort_by: t.Optional(t.String({ default: 'order_id' })),
    sort_direction: t.Optional(t.String({ default: 'asc' })),
    params: t.Optional(
      t.String({ default: 'order_id,customer,totals,address,items,bundles,status' }),
    ),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    ids: t.Optional(t.String()),
    order_ids: t.Optional(t.String()),
    ebay_order_status: t.Optional(t.String()),
    basket_id: t.Optional(t.String()),
    financial_status: t.Optional(t.String()),
    fulfillment_status: t.Optional(t.String()),
    shipping_method: t.Optional(t.String()),
    skip_order_ids: t.Optional(t.String()),
    since_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_deleted: t.Optional(t.Boolean()),
    shipping_country_iso3: t.Optional(t.String()),
    enable_cache: t.Optional(t.Boolean({ default: false })),
    delivery_method: t.Optional(t.String()),
    ship_node_type: t.Optional(t.String()),
    currency_id: t.Optional(t.String()),
  }),
} as const

export type OrderListJsonModel = {
  [k in keyof typeof OrderListJsonModel]: UnwrapSchema<(typeof OrderListJsonModel)[k]>
}
