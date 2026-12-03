import { t, type UnwrapSchema } from 'elysia'
import { BrandSchema } from '../../components/schemas'

export const ProductBrandListJsonModel = {
  ProductBrandListQuery: t.Object({
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    params: t.Optional(t.String({ default: 'id,name,short_description,active,url' })),
    brand_ids: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    response_fields: t.Optional(t.String()),
  }),
  ProductBrandListResponse200: t.Object({
    result: t.Optional(t.Object({ product: t.Optional(t.Array(BrandSchema)) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductBrandListJsonModel = {
  [k in keyof typeof ProductBrandListJsonModel]: UnwrapSchema<(typeof ProductBrandListJsonModel)[k]>
}
