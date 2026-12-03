import { t, type UnwrapSchema } from 'elysia'

export const CustomerListJsonModel = {
  CustomerListQuery: t.Object({
    page_cursor: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    created_from: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'id,email,first_name,last_name' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    group_id: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    customer_list_id: t.Optional(t.String()),
    avail: t.Optional(t.Boolean({ default: true })),
  }),
} as const

export type CustomerListJsonModel = {
  [k in keyof typeof CustomerListJsonModel]: UnwrapSchema<(typeof CustomerListJsonModel)[k]>
}
