import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productReviewListJsonHandler = new Hono().get(
  '/product.review.list.json',
  sValidator(
    'query',
    type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      product_id: 'string',
      'ids?': 'string',
      'store_id?': 'string',
      'status?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
