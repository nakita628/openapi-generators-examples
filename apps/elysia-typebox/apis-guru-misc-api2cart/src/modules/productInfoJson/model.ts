import { t, type UnwrapSchema } from 'elysia'
import { ProductSchema } from '../../components/schemas'

export const ProductInfoJsonModel = {
  ProductInfoQuery: t.Object({
    id: t.String(),
    params: t.Optional(t.String({ default: 'id,name,description,price,categories_ids' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    currency_id: t.Optional(t.String()),
    report_request_id: t.Optional(t.String()),
    disable_report_cache: t.Optional(t.Boolean({ default: false })),
  }),
  ProductInfoResponse200: t.Object({
    result: t.Optional(ProductSchema),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductInfoJsonModel = {
  [k in keyof typeof ProductInfoJsonModel]: UnwrapSchema<(typeof ProductInfoJsonModel)[k]>
}
