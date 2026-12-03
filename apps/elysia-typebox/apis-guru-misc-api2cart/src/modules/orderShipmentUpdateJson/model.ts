import { t, type UnwrapSchema } from 'elysia'

export const OrderShipmentUpdateJsonModel = {
  OrderShipmentUpdateResponse200: t.Object({
    result: t.Optional(
      t.Object({ updated_items: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderShipmentUpdateJsonModel = {
  [k in keyof typeof OrderShipmentUpdateJsonModel]: UnwrapSchema<
    (typeof OrderShipmentUpdateJsonModel)[k]
  >
}
