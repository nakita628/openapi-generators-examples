import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CouponCreateInputSchema, CouponUpdateInputSchema } from '../components'

export const couponsHandler = new Hono()
  .get(
    '/coupons',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/coupons', sValidator('json', CouponCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/coupons/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup_deal'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/coupons/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup_deal'] })) }),
    ),
    sValidator('json', CouponUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/coupons/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup_deal'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
