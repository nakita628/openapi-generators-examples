import { t, type UnwrapSchema } from 'elysia'

export const ProductCountJsonModel = {
  ProductCountQuery: t.Object({
    category_id: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    avail_view: t.Optional(t.Boolean()),
    avail_sale: t.Optional(t.Boolean()),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    product_ids: t.Optional(t.String()),
    report_request_id: t.Optional(t.String()),
    disable_report_cache: t.Optional(t.Boolean({ default: false })),
    brand_name: t.Optional(t.String()),
    product_attributes: t.Optional(t.Array(t.String())),
    status: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  ProductCountResponse200: t.Object({
    result: t.Optional(
      t.Object({ products_count: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductCountJsonModel = {
  [k in keyof typeof ProductCountJsonModel]: UnwrapSchema<(typeof ProductCountJsonModel)[k]>
}
