import { t, type UnwrapSchema } from 'elysia'

export const OrderShipmentAddJsonModel = {
  OrderShipmentAddResponse200: t.Object({
    result: t.Optional(t.Object({ shipment_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderShipmentAddJsonModel = {
  [k in keyof typeof OrderShipmentAddJsonModel]: UnwrapSchema<(typeof OrderShipmentAddJsonModel)[k]>
}
