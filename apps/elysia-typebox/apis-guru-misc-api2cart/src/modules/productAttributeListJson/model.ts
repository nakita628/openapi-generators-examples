import { t, type UnwrapSchema } from 'elysia'

export const ProductAttributeListJsonModel = {
  ProductAttributeListQuery: t.Object({
    product_id: t.String(),
    attribute_id: t.Optional(t.String()),
    variant_id: t.Optional(t.String()),
    page_cursor: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    attribute_group_id: t.Optional(t.String()),
    set_name: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    sort_by: t.Optional(t.String({ default: 'attribute_id' })),
    sort_direction: t.Optional(t.String({ default: 'asc' })),
    params: t.Optional(t.String({ default: 'attribute_id,name' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
  }),
} as const

export type ProductAttributeListJsonModel = {
  [k in keyof typeof ProductAttributeListJsonModel]: UnwrapSchema<
    (typeof ProductAttributeListJsonModel)[k]
  >
}
