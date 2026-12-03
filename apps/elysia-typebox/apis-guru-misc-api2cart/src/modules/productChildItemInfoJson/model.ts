import { t, type UnwrapSchema } from 'elysia'
import { ChildSchema } from '../../components/schemas'

export const ProductChildItemInfoJsonModel = {
  ProductChildItemInfoQuery: t.Object({
    params: t.Optional(t.String({ default: 'force_all' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    product_id: t.String(),
    id: t.String(),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    currency_id: t.Optional(t.String()),
  }),
  ProductChildItemInfoResponse200: t.Object({
    result: t.Optional(ChildSchema),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductChildItemInfoJsonModel = {
  [k in keyof typeof ProductChildItemInfoJsonModel]: UnwrapSchema<
    (typeof ProductChildItemInfoJsonModel)[k]
  >
}
