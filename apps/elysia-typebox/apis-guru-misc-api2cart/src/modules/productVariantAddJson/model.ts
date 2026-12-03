import { t, type UnwrapSchema } from 'elysia'

export const ProductVariantAddJsonModel = {
  ProductVariantAddResponse200: t.Object({
    result: t.Optional(t.Object({ product_variant_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductVariantAddJsonModel = {
  [k in keyof typeof ProductVariantAddJsonModel]: UnwrapSchema<
    (typeof ProductVariantAddJsonModel)[k]
  >
}
