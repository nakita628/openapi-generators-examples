import { t, type UnwrapSchema } from 'elysia'
import { ProductOptionSchema } from '../../components/schemas'

export const ProductOptionListJsonModel = {
  ProductOptionListQuery: t.Object({
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    params: t.Optional(t.String({ default: 'id,name,description' })),
    exclude: t.Optional(t.String()),
    response_fields: t.Optional(t.String()),
    product_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
  }),
  ProductOptionListResponse200: t.Object({
    result: t.Optional(t.Object({ option: t.Optional(t.Array(ProductOptionSchema)) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductOptionListJsonModel = {
  [k in keyof typeof ProductOptionListJsonModel]: UnwrapSchema<
    (typeof ProductOptionListJsonModel)[k]
  >
}
