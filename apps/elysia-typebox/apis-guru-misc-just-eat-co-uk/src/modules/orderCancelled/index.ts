import { Elysia, t } from 'elysia'
import { OrderCancelled2Schema } from '../../components/schemas'
import { OrderCancelledModel } from './model'

export const orderCancelled = new Elysia()
  .model({ OrderCancelled2: OrderCancelled2Schema })
  .post('/order-cancelled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderCancelled2',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
      summary: 'Order cancelled',
      description: 'This webhook will be invoked whenever the order was cancelled.',
      operationId: 'postOrderCancelled',
    },
  })
