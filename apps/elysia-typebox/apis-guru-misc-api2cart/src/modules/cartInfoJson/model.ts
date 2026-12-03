import { t, type UnwrapSchema } from 'elysia'
import { CartSchema } from '../../components/schemas'

export const CartInfoJsonModel = {
  CartInfoQuery: t.Object({
    params: t.Optional(t.String({ default: 'store_name,store_url,db_prefix' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
  }),
  CartInfoResponse200: t.Object({
    result: t.Optional(CartSchema),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartInfoJsonModel = {
  [k in keyof typeof CartInfoJsonModel]: UnwrapSchema<(typeof CartInfoJsonModel)[k]>
}
