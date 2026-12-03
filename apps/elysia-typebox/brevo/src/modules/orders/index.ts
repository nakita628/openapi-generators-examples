import { Elysia, t } from 'elysia'
import { OrderSchema } from '../../components/schemas'
import { OrdersModel } from './model'

export const orders = new Elysia()
  .model({ Order: OrderSchema })
  .get('/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrdersModel.getOrdersQuery,
    response: { 200: t.Void(), 400: OrdersModel.getOrdersResponse400 },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Get order details',
      description: 'Get all the orders',
      operationId: 'getOrders',
    },
  })
  .post('/orders/status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Order',
    response: { 204: t.Void(), 400: OrdersModel.createOrderResponse400 },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Managing the status of the order',
      description: 'Manages the transactional status of the order',
      operationId: 'createOrder',
    },
  })
  .post('/orders/status/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: OrdersModel.createBatchOrderBody,
    response: {
      202: OrdersModel.createBatchOrderResponse202,
      400: OrdersModel.createBatchOrderResponse400,
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Create orders in batch',
      description: 'Create multiple orders at one time instead of one order at a time',
      operationId: 'createBatchOrder',
    },
  })
