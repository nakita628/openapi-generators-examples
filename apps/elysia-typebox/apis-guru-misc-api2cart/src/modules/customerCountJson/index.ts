import { Elysia } from 'elysia'
import { CustomerCountJsonModel } from './model'

export const customerCountJson = new Elysia().get('/customer.count.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CustomerCountJsonModel.CustomerCountQuery,
  response: { 200: CustomerCountJsonModel.CustomerCountResponse200 },
  detail: {
    tags: ['customer'],
    description: 'Get number of customers from store.',
    operationId: 'CustomerCount',
    security: [{ api_key: [], store_key: [] }],
  },
})
