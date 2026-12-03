import { t, type UnwrapSchema } from 'elysia'

export const ProductVariantUpdateJsonModel = {
  ProductVariantUpdateQuery: t.Object({
    store_id: t.Optional(t.String()),
    id: t.String(),
    product_id: t.String(),
    warehouse_id: t.Optional(t.String()),
    reserve_quantity: t.Optional(t.Number()),
    quantity: t.Optional(t.Number()),
    increase_quantity: t.Optional(t.Number({ default: 0 })),
    reduce_quantity: t.Optional(t.Number({ default: 0 })),
    price: t.Optional(t.Number()),
    special_price: t.Optional(t.Number()),
    retail_price: t.Optional(t.Number()),
    old_price: t.Optional(t.Number()),
    cost_price: t.Optional(t.Number()),
    sprice_create: t.Optional(t.String()),
    sprice_expire: t.Optional(t.String()),
    manage_stock: t.Optional(t.Boolean()),
    in_stock: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    sku: t.Optional(t.String()),
    meta_title: t.Optional(t.String()),
    meta_description: t.Optional(t.String()),
    meta_keywords: t.Optional(t.String()),
    short_description: t.Optional(t.String()),
    visible: t.Optional(t.String()),
    status: t.Optional(t.String()),
    backorder_status: t.Optional(t.String()),
    weight: t.Optional(t.Number({ default: 0 })),
    barcode: t.Optional(t.String()),
    reindex: t.Optional(t.Boolean({ default: true })),
    taxable: t.Optional(t.Boolean({ default: true })),
    options: t.Optional(t.Array(t.String())),
    harmonized_system_code: t.Optional(t.String()),
    country_of_origin: t.Optional(t.String()),
    width: t.Optional(t.Number()),
    height: t.Optional(t.Number()),
    length: t.Optional(t.Number()),
    gtin: t.Optional(t.String()),
    clear_cache: t.Optional(t.Boolean({ default: true })),
    lang_id: t.Optional(t.String()),
    model: t.Optional(t.String()),
    available_for_sale: t.Optional(t.Boolean({ default: true })),
  }),
  ProductVariantUpdateResponse200: t.Object({
    result: t.Optional(
      t.Object({ updated_items: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductVariantUpdateJsonModel = {
  [k in keyof typeof ProductVariantUpdateJsonModel]: UnwrapSchema<
    (typeof ProductVariantUpdateJsonModel)[k]
  >
}
