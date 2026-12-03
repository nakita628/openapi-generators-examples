import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      order_ids: 'string',
      'store_id?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'page_cursor?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
