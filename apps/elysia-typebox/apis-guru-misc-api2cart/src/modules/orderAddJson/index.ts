import { Elysia } from 'elysia'
import { OrderAddSchema } from '../../components/schemas'
import { OrderAddJsonModel } from './model'

export const orderAddJson = new Elysia()
  .model({ OrderAdd: OrderAddSchema })
  .post('/order.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderAdd',
    response: { 200: OrderAddJsonModel.OrderAddResponse200 },
    detail: {
      tags: ['order'],
      description: 'Add a new order to the cart.',
      operationId: 'OrderAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })
