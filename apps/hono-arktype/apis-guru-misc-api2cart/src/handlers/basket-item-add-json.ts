import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const basketItemAddJsonHandler = new Hono().post(
  '/basket.item.add.json',
  sValidator(
    'query',
    type({
      customer_id: 'string',
      product_id: 'string',
      'variant_id?': 'string',
      'quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
