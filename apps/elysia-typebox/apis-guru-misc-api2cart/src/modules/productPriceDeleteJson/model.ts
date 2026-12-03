import { t, type UnwrapSchema } from 'elysia'

export const ProductPriceDeleteJsonModel = {
  ProductPriceDeleteQuery: t.Object({
    product_id: t.String(),
    group_prices: t.Optional(t.String()),
  }),
  ProductPriceDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ deleted: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductPriceDeleteJsonModel = {
  [k in keyof typeof ProductPriceDeleteJsonModel]: UnwrapSchema<
    (typeof ProductPriceDeleteJsonModel)[k]
  >
}
