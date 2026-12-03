import { Elysia, t } from 'elysia'
import { OrdersModel } from './model'

export const orders = new Elysia()
  .get('/orders/:order_id/feedback/buyer', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.getOrdersByOrder_idFeedbackBuyerParams,
    response: { default: t.Void() },
    detail: {
      tags: ['orders'],
      summary: "Feedback details for an order's buyer",
      description: "Feedback details for an order's buyer",
      operationId: 'getOrdersByOrder_idFeedbackBuyer',
    },
  })
  .post('/orders/:order_id/feedback/buyer', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.postOrdersByOrder_idFeedbackBuyerParams,
    response: { default: t.Void() },
    detail: {
      tags: ['orders'],
      summary: "Add feedback about an order's buyer",
      description: "Add feedback about an order's buyer",
      operationId: 'postOrdersByOrder_idFeedbackBuyer',
      security: [{ oauth2: ['write_feedback'] }],
    },
  })
  .get('/orders/:order_id/feedback/seller', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.getOrdersByOrder_idFeedbackSellerParams,
    response: { default: t.Void() },
    detail: {
      tags: ['orders'],
      summary: "Feedback details for an order's seller",
      description: "Feedback details for an order's seller",
      operationId: 'getOrdersByOrder_idFeedbackSeller',
    },
  })
  .post('/orders/:order_id/feedback/seller', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.postOrdersByOrder_idFeedbackSellerParams,
    response: { default: t.Void() },
    detail: {
      tags: ['orders'],
      summary: "Add feedback about an order's seller",
      description: "Add feedback about an order's seller",
      operationId: 'postOrdersByOrder_idFeedbackSeller',
      security: [{ oauth2: ['write_feedback'] }],
    },
  })
