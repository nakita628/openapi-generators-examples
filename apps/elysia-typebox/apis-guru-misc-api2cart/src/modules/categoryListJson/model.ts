import { t, type UnwrapSchema } from 'elysia'

export const CategoryListJsonModel = {
  CategoryListQuery: t.Object({
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    page_cursor: t.Optional(t.String()),
    parent_id: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'id,parent_id,name,description' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    avail: t.Optional(t.Boolean({ default: true })),
  }),
} as const

export type CategoryListJsonModel = {
  [k in keyof typeof CategoryListJsonModel]: UnwrapSchema<(typeof CategoryListJsonModel)[k]>
}
