import { t, type UnwrapSchema } from 'elysia'

export const OrderAbandonedListJsonModel = {
  OrderAbandonedListQuery: t.Object({
    customer_id: t.Optional(t.String()),
    customer_email: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    skip_empty_email: t.Optional(t.Boolean({ default: false })),
    store_id: t.Optional(t.String()),
    page_cursor: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    params: t.Optional(t.String({ default: 'customer,totals,items' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
  }),
} as const

export type OrderAbandonedListJsonModel = {
  [k in keyof typeof OrderAbandonedListJsonModel]: UnwrapSchema<
    (typeof OrderAbandonedListJsonModel)[k]
  >
}
