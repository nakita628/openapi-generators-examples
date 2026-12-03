import { Elysia, t } from 'elysia'
import { OrderAcceptedSchema } from '../../components/schemas'
import { OrderAcceptedModel } from './model'

export const orderAccepted = new Elysia()
  .model({ OrderAccepted: OrderAcceptedSchema })
  .post('/order-accepted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderAccepted',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
      summary: 'Order accepted',
      description: 'This webhook will be invoked whenever the order was accepted.',
      operationId: 'postOrderAccepted',
    },
  })
