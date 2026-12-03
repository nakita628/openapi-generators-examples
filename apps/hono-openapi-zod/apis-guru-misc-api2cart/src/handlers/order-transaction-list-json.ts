import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModelResponseOrderTransactionListSchema } from '../components'

export const orderTransactionListJsonHandler = new Hono().get(
  '/order.transaction.list.json',
  describeRoute({
    description: 'Retrieve list of order transaction',
    operationId: 'OrderTransactionList',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ModelResponseOrderTransactionListSchema) },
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
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      order_ids: z.string(),
      store_id: z.string().exactOptional(),
      params: z.string().default('id,order_id,amount,description').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      page_cursor: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
