import { Elysia, t } from 'elysia'
import { AttemptedDeliveryResponseReceivedSchema } from '../../components/schemas'
import { RedeliveryRequestedModel } from './model'

export const redeliveryRequested = new Elysia()
  .model({ AttemptedDeliveryResponseReceived: AttemptedDeliveryResponseReceivedSchema })
  .put('/redelivery-requested', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AttemptedDeliveryResponseReceived',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
      summary: 'Customer Requested Redelivery',
      description:
        'This webhook will be invoked whenever the customer responds to the attempted delivery notification.',
      operationId: 'putRedeliveryRequested',
    },
  })
