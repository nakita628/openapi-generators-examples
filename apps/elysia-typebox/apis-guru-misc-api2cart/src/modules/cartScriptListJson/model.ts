import { t, type UnwrapSchema } from 'elysia'

export const CartScriptListJsonModel = {
  CartScriptListQuery: t.Object({
    page_cursor: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    created_from: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    script_ids: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'id,name,description' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
  }),
} as const

export type CartScriptListJsonModel = {
  [k in keyof typeof CartScriptListJsonModel]: UnwrapSchema<(typeof CartScriptListJsonModel)[k]>
}
