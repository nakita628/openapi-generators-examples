import { t, type UnwrapSchema } from 'elysia'

export const CustomerGroupListJsonModel = {
  CustomerGroupListQuery: t.Object({
    page_cursor: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    group_ids: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'id,name,additional_fields' })),
    exclude: t.Optional(t.String()),
    response_fields: t.Optional(t.String()),
  }),
} as const

export type CustomerGroupListJsonModel = {
  [k in keyof typeof CustomerGroupListJsonModel]: UnwrapSchema<
    (typeof CustomerGroupListJsonModel)[k]
  >
}
