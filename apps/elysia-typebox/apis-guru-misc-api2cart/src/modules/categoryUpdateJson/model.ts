import { t, type UnwrapSchema } from 'elysia'

export const CategoryUpdateJsonModel = {
  CategoryUpdateQuery: t.Object({
    id: t.String(),
    name: t.Optional(t.String()),
    parent_id: t.Optional(t.String()),
    stores_ids: t.Optional(t.String({ default: 0 })),
    avail: t.Optional(t.Boolean()),
    sort_order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    modified_time: t.Optional(t.String()),
    description: t.Optional(t.String()),
    meta_title: t.Optional(t.String()),
    meta_description: t.Optional(t.String()),
    meta_keywords: t.Optional(t.String()),
    seo_url: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
  }),
  CategoryUpdateResponse200: t.Object({
    result: t.Optional(
      t.Object({ updated_items: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CategoryUpdateJsonModel = {
  [k in keyof typeof CategoryUpdateJsonModel]: UnwrapSchema<(typeof CategoryUpdateJsonModel)[k]>
}
