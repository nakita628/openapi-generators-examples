import { t, type UnwrapSchema } from 'elysia'

export const ProductVariantPriceUpdateJsonModel = {
  ProductVariantPriceUpdateResponse200: t.Object({
    result: t.Optional(
      t.Object({ updated_items: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductVariantPriceUpdateJsonModel = {
  [k in keyof typeof ProductVariantPriceUpdateJsonModel]: UnwrapSchema<
    (typeof ProductVariantPriceUpdateJsonModel)[k]
  >
}
