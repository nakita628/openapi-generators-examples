import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OrderAcceptedSchema } from '../components'

export const orderAcceptedHandler = new Hono().post(
  '/order-accepted',
  describeRoute({
    description: 'This webhook will be invoked whenever the order was accepted.',
    responses: {
      '200': {
        description:
          'Respond with a 200 status code to indicate that you have received the notification.',
      },
    },
    summary: 'Order accepted',
    tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(OrderAcceptedSchema)),
  (c) => { throw new Error('Not implemented') },
)
