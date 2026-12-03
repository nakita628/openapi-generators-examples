import { Elysia } from 'elysia'
import { CustomerGroupSchema } from '../../components/schemas'
import { CustomerGroupAddJsonModel } from './model'

export const customerGroupAddJson = new Elysia()
  .model({ CustomerGroup: CustomerGroupSchema })
  .post('/customer.group.add.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomerGroupAddJsonModel.CustomerGroupAddQuery,
    response: { 200: CustomerGroupAddJsonModel.CustomerGroupAddResponse200 },
    detail: {
      tags: ['customer'],
      description: 'Create customer group.',
      operationId: 'CustomerGroupAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })
