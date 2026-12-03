import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OrderCancelledSchema } from '../components'

export const orderCancelledHandler = new Hono().post(
  '/order-cancelled',
  describeRoute({
    description: 'This webhook will be invoked whenever the order was cancelled.',
    responses: {
      '200': {
        description:
          'Respond with a 200 status code to indicate that you have received the notification.',
      },
    },
    summary: 'Order cancelled',
    tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(OrderCancelledSchema)),
  (c) => { throw new Error('Not implemented') },
)
