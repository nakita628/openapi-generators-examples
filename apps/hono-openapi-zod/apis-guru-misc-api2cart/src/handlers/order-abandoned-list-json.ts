import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModelResponseOrderAbandonedListSchema } from '../components'

export const orderAbandonedListJsonHandler = new Hono().get(
  '/order.abandoned.list.json',
  describeRoute({
    description: 'Get list of orders that were left by customers before completing the order.',
    operationId: 'OrderAbandonedList',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ModelResponseOrderAbandonedListSchema) },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['order'],
  }),
  validator(
    'query',
    z.object({
      customer_id: z.string().exactOptional(),
      customer_email: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      skip_empty_email: z.stringbool().default(false).exactOptional(),
      store_id: z.string().exactOptional(),
      page_cursor: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      params: z.string().default('customer,totals,items').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
