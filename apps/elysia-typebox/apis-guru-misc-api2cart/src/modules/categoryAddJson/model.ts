import { t, type UnwrapSchema } from 'elysia'

export const CategoryAddJsonModel = {
  CategoryAddQuery: t.Object({
    name: t.String(),
    parent_id: t.Optional(t.String()),
    stores_ids: t.Optional(t.String({ default: 0 })),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    avail: t.Optional(t.Boolean({ default: true })),
    sort_order: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    created_time: t.Optional(t.String()),
    modified_time: t.Optional(t.String()),
    description: t.Optional(t.String()),
    meta_title: t.Optional(t.String()),
    meta_description: t.Optional(t.String()),
    meta_keywords: t.Optional(t.String()),
    seo_url: t.Optional(t.String()),
  }),
  CategoryAddResponse200: t.Object({
    result: t.Optional(t.Object({ category_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CategoryAddJsonModel = {
  [k in keyof typeof CategoryAddJsonModel]: UnwrapSchema<(typeof CategoryAddJsonModel)[k]>
}
