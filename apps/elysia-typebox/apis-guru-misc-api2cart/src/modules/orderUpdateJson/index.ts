import { Elysia } from 'elysia'
import { OrderUpdateJsonModel } from './model'

export const orderUpdateJson = new Elysia().put('/order.update.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: OrderUpdateJsonModel.OrderUpdateQuery,
  response: { 200: OrderUpdateJsonModel.OrderUpdateResponse200 },
  detail: {
    tags: ['order'],
    description: 'Update existing order.',
    operationId: 'OrderUpdate',
    security: [{ api_key: [], store_key: [] }],
  },
})
