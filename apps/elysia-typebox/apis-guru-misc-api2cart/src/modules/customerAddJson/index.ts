import { Elysia } from 'elysia'
import { CustomerAddSchema } from '../../components/schemas'
import { CustomerAddJsonModel } from './model'

export const customerAddJson = new Elysia()
  .model({ CustomerAdd: CustomerAddSchema })
  .post('/customer.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerAdd',
    response: { 200: CustomerAddJsonModel.CustomerAddResponse200 },
    detail: {
      tags: ['customer'],
      description: 'Add customer into store.',
      operationId: 'CustomerAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })
