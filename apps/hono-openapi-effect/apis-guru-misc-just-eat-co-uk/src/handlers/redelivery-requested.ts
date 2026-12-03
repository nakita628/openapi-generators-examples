import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AttemptedDeliveryResponseReceivedSchema } from '../components'

export const redeliveryRequestedHandler = new Hono().put(
  '/redelivery-requested',
  describeRoute({
    description:
      'This webhook will be invoked whenever the customer responds to the attempted delivery notification.',
    responses: {
      '200': {
        description:
          'Respond with a 200 status code to indicate that you have received the notification.',
      },
    },
    summary: 'Customer Requested Redelivery',
    tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(AttemptedDeliveryResponseReceivedSchema)),
  (c) => { throw new Error('Not implemented') },
)
