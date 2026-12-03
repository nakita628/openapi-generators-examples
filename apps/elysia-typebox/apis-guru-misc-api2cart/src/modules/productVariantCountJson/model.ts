import { t, type UnwrapSchema } from 'elysia'

export const ProductVariantCountJsonModel = {
  ProductVariantCountQuery: t.Object({
    created_from: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    category_id: t.Optional(t.String()),
    product_id: t.String(),
    store_id: t.Optional(t.String()),
  }),
  ProductVariantCountResponse200: t.Object({
    result: t.Optional(t.Object({ variants_count: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductVariantCountJsonModel = {
  [k in keyof typeof ProductVariantCountJsonModel]: UnwrapSchema<
    (typeof ProductVariantCountJsonModel)[k]
  >
}
