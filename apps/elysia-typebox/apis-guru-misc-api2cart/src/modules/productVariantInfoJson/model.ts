import { t, type UnwrapSchema } from 'elysia'
import { ProductSchema } from '../../components/schemas'

export const ProductVariantInfoJsonModel = {
  ProductVariantInfoQuery: t.Object({
    params: t.Optional(t.String({ default: 'id,name,description,price' })),
    exclude: t.Optional(t.String()),
    id: t.String(),
    store_id: t.Optional(t.String()),
  }),
  ProductVariantInfoResponse200: t.Object({
    result: t.Optional(ProductSchema),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductVariantInfoJsonModel = {
  [k in keyof typeof ProductVariantInfoJsonModel]: UnwrapSchema<
    (typeof ProductVariantInfoJsonModel)[k]
  >
}
