import { t, type UnwrapSchema } from 'elysia'

export const ProductVariantDeleteJsonModel = {
  ProductVariantDeleteQuery: t.Object({ id: t.String(), product_id: t.String() }),
  ProductVariantDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ deleted: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductVariantDeleteJsonModel = {
  [k in keyof typeof ProductVariantDeleteJsonModel]: UnwrapSchema<
    (typeof ProductVariantDeleteJsonModel)[k]
  >
}
