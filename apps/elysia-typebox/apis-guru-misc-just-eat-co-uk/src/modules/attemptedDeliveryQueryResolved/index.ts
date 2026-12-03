import { Elysia, t } from 'elysia'
import { AttemptedDeliveryResolvedSchema } from '../../components/schemas'
import { AttemptedDeliveryQueryResolvedModel } from './model'

export const attemptedDeliveryQueryResolved = new Elysia()
  .model({ AttemptedDeliveryResolved: AttemptedDeliveryResolvedSchema })
  .put('/attempted-delivery-query-resolved', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AttemptedDeliveryResolved',
    response: { 200: t.Void() },
    detail: {
      tags: ['Attempted Delivery Webhooks', 'publicly-accessible'],
      summary: 'Attempted delivery query resolved',
      description:
        'This webhook will be invoked whenever an attempted delivery query has been resolved.',
      operationId: 'putAttemptedDeliveryQueryResolved',
    },
  })
