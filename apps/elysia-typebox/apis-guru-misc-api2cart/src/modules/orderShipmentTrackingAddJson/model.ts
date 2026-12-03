import { t, type UnwrapSchema } from 'elysia'

export const OrderShipmentTrackingAddJsonModel = {
  OrderShipmentTrackingAddResponse200: t.Object({
    result: t.Optional(t.Object({ tracking_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderShipmentTrackingAddJsonModel = {
  [k in keyof typeof OrderShipmentTrackingAddJsonModel]: UnwrapSchema<
    (typeof OrderShipmentTrackingAddJsonModel)[k]
  >
}
