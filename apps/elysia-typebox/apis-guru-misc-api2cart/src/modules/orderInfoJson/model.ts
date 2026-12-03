import { t, type UnwrapSchema } from 'elysia'
import { OrderSchema } from '../../components/schemas'

export const OrderInfoJsonModel = {
  OrderInfoQuery: t.Object({
    order_id: t.Optional(t.String()),
    id: t.Optional(t.String()),
    params: t.Optional(
      t.String({ default: 'order_id,customer,totals,address,items,bundles,status' }),
    ),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    enable_cache: t.Optional(t.Boolean({ default: false })),
  }),
  OrderInfoResponse200: t.Object({
    result: t.Optional(OrderSchema),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderInfoJsonModel = {
  [k in keyof typeof OrderInfoJsonModel]: UnwrapSchema<(typeof OrderInfoJsonModel)[k]>
}
