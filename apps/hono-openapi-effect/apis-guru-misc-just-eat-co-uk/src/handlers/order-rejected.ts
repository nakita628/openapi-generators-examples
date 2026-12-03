import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OrderRejectedSchema } from '../components'

export const orderRejectedHandler = new Hono().post(
  '/order-rejected',
  describeRoute({
    description: 'This webhook will be invoked whenever the order was rejected.',
    responses: {
      '200': {
        description:
          'Respond with a 200 status code to indicate that you have received the notification.',
      },
    },
    summary: 'Order rejected',
    tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(OrderRejectedSchema)),
  (c) => { throw new Error('Not implemented') },
)
