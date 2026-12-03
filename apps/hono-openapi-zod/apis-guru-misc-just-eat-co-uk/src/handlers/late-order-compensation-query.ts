import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { LateOrderCompensationQuerySchema } from '../components'

export const lateOrderCompensationQueryHandler = new Hono().post(
  '/late-order-compensation-query',
  describeRoute({
    description:
      'This webhook will be invoked when a late order compensation query has been raised and a restaurant response is required.',
    responses: {
      '200': {
        description:
          'Respond with a 200 status code to indicate that you have received the notification',
      },
    },
    summary: 'late order compensation query, restaurant response required',
    tags: ['Consumer Queries Webhooks', 'publicly-accessible'],
  }),
  validator('json', LateOrderCompensationQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
