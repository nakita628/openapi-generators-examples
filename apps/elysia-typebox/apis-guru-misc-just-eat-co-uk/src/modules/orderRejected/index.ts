import { Elysia, t } from 'elysia'
import { OrderRejectedSchema } from '../../components/schemas'
import { OrderRejectedModel } from './model'

export const orderRejected = new Elysia()
  .model({ OrderRejected: OrderRejectedSchema })
  .post('/order-rejected', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderRejected',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
      summary: 'Order rejected',
      description: 'This webhook will be invoked whenever the order was rejected.',
      operationId: 'postOrderRejected',
    },
  })
