import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CouponCreateInputSchema, CouponUpdateInputSchema } from '../components'

export const couponsHandler = new Hono()
  .get(
    '/coupons',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/coupons', sValidator('json', CouponCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/coupons/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/coupons/:code',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', CouponUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/coupons/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
