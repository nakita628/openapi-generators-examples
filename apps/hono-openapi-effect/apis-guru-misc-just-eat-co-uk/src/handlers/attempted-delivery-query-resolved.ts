import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AttemptedDeliveryResolvedSchema } from '../components'

export const attemptedDeliveryQueryResolvedHandler = new Hono().put(
  '/attempted-delivery-query-resolved',
  describeRoute({
    description:
      'This webhook will be invoked whenever an attempted delivery query has been resolved.',
    responses: {
      '200': {
        description:
          'Respond with a 200 status code to indicate that you have received the notification.',
      },
    },
    summary: 'Attempted delivery query resolved',
    tags: ['Attempted Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(AttemptedDeliveryResolvedSchema)),
  (c) => { throw new Error('Not implemented') },
)
