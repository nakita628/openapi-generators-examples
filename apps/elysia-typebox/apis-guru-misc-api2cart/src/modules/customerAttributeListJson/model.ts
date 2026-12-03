import { t, type UnwrapSchema } from 'elysia'

export const CustomerAttributeListJsonModel = {
  CustomerAttributeListQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    page_cursor: t.Optional(t.String()),
    customer_id: t.String(),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'force_all' })),
    exclude: t.Optional(t.String()),
    response_fields: t.Optional(t.String()),
  }),
} as const

export type CustomerAttributeListJsonModel = {
  [k in keyof typeof CustomerAttributeListJsonModel]: UnwrapSchema<
    (typeof CustomerAttributeListJsonModel)[k]
  >
}
