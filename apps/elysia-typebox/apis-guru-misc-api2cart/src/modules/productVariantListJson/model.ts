import { t, type UnwrapSchema } from 'elysia'
import { ProductSchema } from '../../components/schemas'

export const ProductVariantListJsonModel = {
  ProductVariantListQuery: t.Object({
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    params: t.Optional(t.String({ default: 'id,name,description,price' })),
    exclude: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    category_id: t.Optional(t.String()),
    product_id: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
  }),
  ProductVariantListResponse200: t.Object({
    result: t.Optional(t.Object({ variant: t.Optional(t.Array(ProductSchema)) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductVariantListJsonModel = {
  [k in keyof typeof ProductVariantListJsonModel]: UnwrapSchema<
    (typeof ProductVariantListJsonModel)[k]
  >
}
