import { Elysia } from 'elysia'
import { OrderStatusListJsonModel } from './model'

export const orderStatusListJson = new Elysia().get('/order.status.list.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: OrderStatusListJsonModel.OrderStatusListQuery,
  response: { 200: OrderStatusListJsonModel.OrderStatusListResponse200 },
  detail: {
    tags: ['order'],
    description: 'Retrieve list of statuses',
    operationId: 'OrderStatusList',
    security: [{ api_key: [], store_key: [] }],
  },
})
