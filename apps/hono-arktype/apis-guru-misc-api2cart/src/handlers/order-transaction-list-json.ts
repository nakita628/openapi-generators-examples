import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const orderTransactionListJsonHandler = new Hono().get(
  '/order.transaction.list.json',
  sValidator(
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
