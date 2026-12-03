import { t, type UnwrapSchema } from 'elysia'

export const OrderIsReadyForPickupModel = {
  putOrderIsReadyForPickupResponsedefault: t.Object({
    Details: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    OrderId: t.Optional(t.String()),
    Timestamp: t.Optional(t.Date()),
  }),
} as const

export type OrderIsReadyForPickupModel = {
  [k in keyof typeof OrderIsReadyForPickupModel]: UnwrapSchema<
    (typeof OrderIsReadyForPickupModel)[k]
  >
}
