import { t, type UnwrapSchema } from 'elysia'

export const BasketLiveShippingServiceDeleteJsonModel = {
  BasketLiveShippingServiceDeleteQuery: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  BasketLiveShippingServiceDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ status: t.Optional(t.Boolean()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type BasketLiveShippingServiceDeleteJsonModel = {
  [k in keyof typeof BasketLiveShippingServiceDeleteJsonModel]: UnwrapSchema<
    (typeof BasketLiveShippingServiceDeleteJsonModel)[k]
  >
}
