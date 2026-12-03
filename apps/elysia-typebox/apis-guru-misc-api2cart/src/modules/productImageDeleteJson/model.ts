import { t, type UnwrapSchema } from 'elysia'

export const ProductImageDeleteJsonModel = {
  ProductImageDeleteQuery: t.Object({
    product_id: t.String(),
    id: t.String(),
    store_id: t.Optional(t.String()),
  }),
  ProductImageDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ deleted: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductImageDeleteJsonModel = {
  [k in keyof typeof ProductImageDeleteJsonModel]: UnwrapSchema<
    (typeof ProductImageDeleteJsonModel)[k]
  >
}
