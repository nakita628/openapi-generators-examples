import { t, type UnwrapSchema } from 'elysia'

export const OrdersModel = {
  getOrdersByOrder_idFeedbackBuyerParams: t.Object({ order_id: t.String() }),
  postOrdersByOrder_idFeedbackBuyerParams: t.Object({ order_id: t.String() }),
  getOrdersByOrder_idFeedbackSellerParams: t.Object({ order_id: t.String() }),
  postOrdersByOrder_idFeedbackSellerParams: t.Object({ order_id: t.String() }),
} as const

export type OrdersModel = { [k in keyof typeof OrdersModel]: UnwrapSchema<(typeof OrdersModel)[k]> }
