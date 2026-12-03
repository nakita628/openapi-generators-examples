import { t, type UnwrapSchema } from 'elysia'

export const OrderShipmentDeleteJsonModel = {
  OrderShipmentDeleteQuery: t.Object({
    shipment_id: t.String(),
    order_id: t.String(),
    store_id: t.Optional(t.String()),
  }),
  OrderShipmentDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ status: t.Optional(t.Integer({ maximum: 9007199254740991 })) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderShipmentDeleteJsonModel = {
  [k in keyof typeof OrderShipmentDeleteJsonModel]: UnwrapSchema<
    (typeof OrderShipmentDeleteJsonModel)[k]
  >
}
