import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OrderReadyForPreparationSchema } from '../components'

export const orderReadyForPreparationSyncHandler = new Hono().post(
  '/order-ready-for-preparation-sync',
  describeRoute({
    description:
      'This webhook will be invoked when we have determined that an order is ready for preparation. Upon receiving the request, you should perform any preparation-related activities, such as sending the order to the POS system / kitchen screen.\n',
    responses: {
      '200': {
        description:
          'Respond with a 200 status code to indicate that you have received the notification.',
      },
    },
    summary: 'Order ready for preparation (sync)',
    tags: ['Order Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(OrderReadyForPreparationSchema)),
  (c) => { throw new Error('Not implemented') },
)
