import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CouponCreateInputSchema, CouponUpdateInputSchema } from '../components'

export const couponsHandler = new Hono()
  .get(
    '/coupons',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/coupons', sValidator('json', CouponCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/coupons/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup_deal'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/coupons/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup_deal'] }) })),
    sValidator('json', CouponUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/coupons/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup_deal'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
