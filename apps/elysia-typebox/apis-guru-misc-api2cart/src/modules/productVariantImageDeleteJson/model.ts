import { t, type UnwrapSchema } from 'elysia'

export const ProductVariantImageDeleteJsonModel = {
  ProductVariantImageDeleteQuery: t.Object({
    product_id: t.String(),
    product_variant_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.String(),
    store_id: t.Optional(t.String()),
  }),
  ProductVariantImageDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ deleted: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductVariantImageDeleteJsonModel = {
  [k in keyof typeof ProductVariantImageDeleteJsonModel]: UnwrapSchema<
    (typeof ProductVariantImageDeleteJsonModel)[k]
  >
}
