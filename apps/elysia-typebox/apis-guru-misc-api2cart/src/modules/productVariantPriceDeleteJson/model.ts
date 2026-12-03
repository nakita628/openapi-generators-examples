import { t, type UnwrapSchema } from 'elysia'

export const ProductVariantPriceDeleteJsonModel = {
  ProductVariantPriceDeleteQuery: t.Object({
    id: t.String(),
    group_prices: t.Optional(t.String()),
  }),
  ProductVariantPriceDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ deleted: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductVariantPriceDeleteJsonModel = {
  [k in keyof typeof ProductVariantPriceDeleteJsonModel]: UnwrapSchema<
    (typeof ProductVariantPriceDeleteJsonModel)[k]
  >
}
