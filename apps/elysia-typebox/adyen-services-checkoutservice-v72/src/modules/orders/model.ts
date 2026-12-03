import { t, type UnwrapSchema } from 'elysia'

export const OrdersModel = {
  postOrdersHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  postOrdersCancelHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
} as const

export type OrdersModel = { [k in keyof typeof OrdersModel]: UnwrapSchema<(typeof OrdersModel)[k]> }
