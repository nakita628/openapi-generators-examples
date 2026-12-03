import { Elysia } from 'elysia'
import { CustomerFindJsonModel } from './model'

export const customerFindJson = new Elysia().get('/customer.find.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CustomerFindJsonModel.CustomerFindQuery,
  response: { 200: CustomerFindJsonModel.CustomerFindResponse200 },
  detail: {
    tags: ['customer'],
    description: 'Find customers in store.',
    operationId: 'CustomerFind',
    security: [{ api_key: [], store_key: [] }],
  },
})
