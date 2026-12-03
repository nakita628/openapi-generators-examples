import { t, type UnwrapSchema } from 'elysia'

export const AttributeAddJsonModel = {
  AttributeAddQuery: t.Object({
    type: t.UnionEnum(['text', 'select', 'textarea', 'date', 'price', 'multiselect', 'boolean'], {
      default: undefined,
    }),
    code: t.Optional(t.String()),
    name: t.String(),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    visible: t.Optional(t.Boolean({ default: false })),
    required: t.Optional(t.Boolean({ default: false })),
    position: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    attribute_group_id: t.Optional(t.String()),
    is_global: t.Optional(t.String({ default: 'Store' })),
    is_searchable: t.Optional(t.Boolean({ default: false })),
    is_filterable: t.Optional(t.String({ default: 'No' })),
    is_comparable: t.Optional(t.Boolean({ default: false })),
    is_html_allowed_on_front: t.Optional(t.Boolean({ default: false })),
    is_filterable_in_search: t.Optional(t.Boolean({ default: false })),
    is_configurable: t.Optional(t.Boolean({ default: false })),
    is_visible_in_advanced_search: t.Optional(t.Boolean({ default: false })),
    is_used_for_promo_rules: t.Optional(t.Boolean({ default: false })),
    used_in_product_listing: t.Optional(t.Boolean({ default: false })),
    used_for_sort_by: t.Optional(t.Boolean({ default: false })),
    apply_to: t.Optional(t.String({ default: 'all_types' })),
  }),
  AttributeAddResponse200: t.Object({
    result: t.Optional(t.Object({ id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AttributeAddJsonModel = {
  [k in keyof typeof AttributeAddJsonModel]: UnwrapSchema<(typeof AttributeAddJsonModel)[k]>
}
