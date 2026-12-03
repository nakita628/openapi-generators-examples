import { t, type UnwrapSchema } from 'elysia'

export const ProductListJsonModel = {
  ProductListQuery: t.Object({
    page_cursor: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    params: t.Optional(t.String({ default: 'id,name,description,price,categories_ids' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    category_id: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    avail_view: t.Optional(t.Boolean()),
    avail_sale: t.Optional(t.Boolean()),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    currency_id: t.Optional(t.String()),
    product_ids: t.Optional(t.String()),
    since_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    report_request_id: t.Optional(t.String()),
    disable_report_cache: t.Optional(t.Boolean({ default: false })),
    sort_by: t.Optional(t.String({ default: 'id' })),
    sort_direction: t.Optional(t.String({ default: 'asc' })),
    sku: t.Optional(t.String()),
    disable_cache: t.Optional(t.Boolean({ default: false })),
    brand_name: t.Optional(t.String()),
    product_attributes: t.Optional(t.Array(t.String())),
    status: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
} as const

export type ProductListJsonModel = {
  [k in keyof typeof ProductListJsonModel]: UnwrapSchema<(typeof ProductListJsonModel)[k]>
}
