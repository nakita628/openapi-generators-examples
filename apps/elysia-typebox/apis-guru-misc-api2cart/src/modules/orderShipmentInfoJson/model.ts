import { t, type UnwrapSchema } from 'elysia'

export const OrderShipmentInfoJsonModel = {
  OrderShipmentInfoQuery: t.Object({
    id: t.String(),
    order_id: t.String(),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    params: t.Optional(t.String({ default: 'id,order_id,items,tracking_numbers' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
  }),
} as const

export type OrderShipmentInfoJsonModel = {
  [k in keyof typeof OrderShipmentInfoJsonModel]: UnwrapSchema<
    (typeof OrderShipmentInfoJsonModel)[k]
  >
}
