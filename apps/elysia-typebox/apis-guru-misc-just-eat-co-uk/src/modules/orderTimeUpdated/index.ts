import { Elysia, t } from 'elysia'
import { OrderTimeUpdatedSchema } from '../../components/schemas'
import { OrderTimeUpdatedModel } from './model'

export const orderTimeUpdated = new Elysia()
  .model({ OrderTimeUpdated: OrderTimeUpdatedSchema })
  .post('/order-time-updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderTimeUpdated',
    response: { 200: t.Void() },
    detail: {
      tags: ['Restaurant Webhooks', 'publicly-accessible'],
      summary: 'Order time updated',
      description:
        'Callback to notify recipients that there has been a change to the restaurant order times for a given day and service type',
      operationId: 'postOrderTimeUpdated',
    },
  })
