import { t, type UnwrapSchema } from 'elysia'

export const BasketLiveShippingServiceCreateJsonModel = {
  BasketLiveShippingServiceCreateQuery: t.Object({
    store_id: t.Optional(t.String()),
    name: t.String(),
    callback: t.String(),
  }),
  BasketLiveShippingServiceCreateResponse200: t.Object({
    result: t.Optional(t.Object({ id: t.Optional(t.Integer({ maximum: 9007199254740991 })) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type BasketLiveShippingServiceCreateJsonModel = {
  [k in keyof typeof BasketLiveShippingServiceCreateJsonModel]: UnwrapSchema<
    (typeof BasketLiveShippingServiceCreateJsonModel)[k]
  >
}
