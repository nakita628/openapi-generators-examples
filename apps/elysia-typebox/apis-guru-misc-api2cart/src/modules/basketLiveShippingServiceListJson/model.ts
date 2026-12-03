import { t, type UnwrapSchema } from 'elysia'
import { BasketLiveShippingServiceSchema } from '../../components/schemas'

export const BasketLiveShippingServiceListJsonModel = {
  BasketLiveShippingServiceListQuery: t.Object({
    store_id: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
  }),
  BasketLiveShippingServiceListResponse200: t.Object({
    result: t.Optional(
      t.Object({ live_shipping_services: t.Optional(t.Array(BasketLiveShippingServiceSchema)) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type BasketLiveShippingServiceListJsonModel = {
  [k in keyof typeof BasketLiveShippingServiceListJsonModel]: UnwrapSchema<
    (typeof BasketLiveShippingServiceListJsonModel)[k]
  >
}
