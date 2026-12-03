import { t, type UnwrapSchema } from 'elysia'

export const ProductChildItemListJsonModel = {
  ProductChildItemListQuery: t.Object({
    page_cursor: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    params: t.Optional(t.String({ default: 'force_all' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    product_id: t.Optional(t.String()),
    product_ids: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    currency_id: t.Optional(t.String()),
    avail_sale: t.Optional(t.Boolean()),
    report_request_id: t.Optional(t.String()),
    disable_report_cache: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type ProductChildItemListJsonModel = {
  [k in keyof typeof ProductChildItemListJsonModel]: UnwrapSchema<
    (typeof ProductChildItemListJsonModel)[k]
  >
}
