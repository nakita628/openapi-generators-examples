import { t, type UnwrapSchema } from 'elysia'
import { CartShippingZoneSchema } from '../../components/schemas'

export const CartShippingZonesListJsonModel = {
  CartShippingZonesListQuery: t.Object({
    store_id: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    params: t.Optional(t.String({ default: 'id,name,enabled' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
  }),
  CartShippingZonesListResponse200: t.Object({
    result: t.Optional(CartShippingZoneSchema),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartShippingZonesListJsonModel = {
  [k in keyof typeof CartShippingZonesListJsonModel]: UnwrapSchema<
    (typeof CartShippingZonesListJsonModel)[k]
  >
}
