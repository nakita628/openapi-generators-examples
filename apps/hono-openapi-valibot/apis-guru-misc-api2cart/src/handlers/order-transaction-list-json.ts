import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      order_ids: v.string(),
      store_id: v.optional(v.string()),
      params: v.optional(v.string(), 'id,order_id,amount,description'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      page_cursor: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
