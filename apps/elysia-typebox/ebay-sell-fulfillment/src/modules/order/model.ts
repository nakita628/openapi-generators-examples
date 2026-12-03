import { t, type UnwrapSchema } from 'elysia'

export const OrderModel = {
  getOrdersQuery: t.Object({
    fieldGroups: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
    orderIds: t.Optional(t.String()),
  }),
  getOrderParams: t.Object({ order_id: t.String() }),
  getOrderQuery: t.Object({ fieldGroups: t.Optional(t.String()) }),
  getShippingFulfillmentsParams: t.Object({ order_id: t.String() }),
  createShippingFulfillmentParams: t.Object({ order_id: t.String() }),
  createShippingFulfillmentResponse201: t.Object({}),
  getShippingFulfillmentParams: t.Object({ fulfillmentId: t.String(), order_id: t.String() }),
  issueRefundParams: t.Object({ order_id: t.String() }),
} as const

export type OrderModel = { [k in keyof typeof OrderModel]: UnwrapSchema<(typeof OrderModel)[k]> }
