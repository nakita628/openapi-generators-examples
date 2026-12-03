import { Elysia } from 'elysia'
import { OrderCountJsonModel } from './model'

export const orderCountJson = new Elysia().get('/order.count.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: OrderCountJsonModel.OrderCountQuery,
  response: { 200: OrderCountJsonModel.OrderCountResponse200 },
  detail: {
    tags: ['order'],
    description: 'Count orders in store',
    operationId: 'OrderCount',
    security: [{ api_key: [], store_key: [] }],
  },
})
