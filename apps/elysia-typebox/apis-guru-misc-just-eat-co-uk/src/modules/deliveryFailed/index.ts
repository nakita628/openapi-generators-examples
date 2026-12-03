import { Elysia, t } from 'elysia'
import { AttemptedDeliveryCreatedSchema } from '../../components/schemas'
import { DeliveryFailedModel } from './model'

export const deliveryFailed = new Elysia()
  .model({ AttemptedDeliveryCreated: AttemptedDeliveryCreatedSchema })
  .put('/delivery-failed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AttemptedDeliveryCreated',
    response: { 200: t.Void() },
    detail: {
      tags: ['Attempted Delivery Webhooks', 'publicly-accessible'],
      summary: 'Delivery Attempt Failed',
      description:
        'This webhook will be invoked whenever an attempted delivery event is created from the device.',
      operationId: 'putDeliveryFailed',
    },
  })
