import { Elysia } from 'elysia'
import { CustomerUpdateJsonModel } from './model'

export const customerUpdateJson = new Elysia().put('/customer.update.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CustomerUpdateJsonModel.CustomerUpdateQuery,
  response: { 200: CustomerUpdateJsonModel.CustomerUpdateResponse200 },
  detail: {
    tags: ['customer'],
    description: 'Update information of customer in store.',
    operationId: 'CustomerUpdate',
    security: [{ api_key: [], store_key: [] }],
  },
})
