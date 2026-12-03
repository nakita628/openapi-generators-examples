import { t, type UnwrapSchema } from 'elysia'

export const ProductVariantPriceAddJsonModel = {
  ProductVariantPriceAddResponse200: t.Object({
    result: t.Optional(t.Object({ status: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductVariantPriceAddJsonModel = {
  [k in keyof typeof ProductVariantPriceAddJsonModel]: UnwrapSchema<
    (typeof ProductVariantPriceAddJsonModel)[k]
  >
}
