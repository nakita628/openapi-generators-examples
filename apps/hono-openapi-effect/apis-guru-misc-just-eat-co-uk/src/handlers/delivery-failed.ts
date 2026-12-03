import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AttemptedDeliveryCreatedSchema } from '../components'

export const deliveryFailedHandler = new Hono().put(
  '/delivery-failed',
  describeRoute({
    description:
      'This webhook will be invoked whenever an attempted delivery event is created from the device.',
    responses: {
      '200': {
        description:
          'Respond with a 200 status code to indicate that you have received the notification.',
      },
    },
    summary: 'Delivery Attempt Failed',
    tags: ['Attempted Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(AttemptedDeliveryCreatedSchema)),
  (c) => { throw new Error('Not implemented') },
)
