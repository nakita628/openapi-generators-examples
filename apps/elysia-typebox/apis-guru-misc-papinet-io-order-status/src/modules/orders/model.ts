import { t, type UnwrapSchema } from 'elysia'

export const OrdersModel = {
  getOrdersQuery: t.Object({
    orderStatus: t.Optional(
      t.UnionEnum(['Active', 'Cancelled', 'Completed'], { default: undefined }),
    ),
    offset: t.Optional(t.String()),
    limit: t.Optional(t.String()),
  }),
  getOrdersByOrderIdParams: t.Object({ orderId: t.String({ format: 'uuid' }) }),
} as const

export type OrdersModel = { [k in keyof typeof OrdersModel]: UnwrapSchema<(typeof OrdersModel)[k]> }
