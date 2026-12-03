import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { LateOrderQuerySchema } from '../components'

export const lateOrderQueryHandler = new Hono().post(
  '/late-order-query',
  describeRoute({
    description:
      'This webhook will be invoked when a late order query has been raised and a restaurant response is required.',
    responses: {
      '200': {
        description:
          'Respond with a 200 status code to indicate that you have received the notification.',
      },
    },
    summary: 'late order query, restaurant response required',
    tags: ['Consumer Queries Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(LateOrderQuerySchema)),
  (c) => { throw new Error('Not implemented') },
)
