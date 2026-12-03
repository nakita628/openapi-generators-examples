import { t, type UnwrapSchema } from 'elysia'

export const OrdersModel = {
  OrdersParams: t.Object({ orderID: t.String(), name: t.String() }),
  OrdersHeaders: t.Object({ accept: t.String() }),
  OrdersResponse200: t.String(),
} as const

export type OrdersModel = { [k in keyof typeof OrdersModel]: UnwrapSchema<(typeof OrdersModel)[k]> }
