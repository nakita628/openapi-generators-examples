import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CouponCreateInputSchema, CouponUpdateInputSchema } from '../components'

export const couponsHandler = new Hono()
  .get(
    '/coupons',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/coupons', tbValidator('json', CouponCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/coupons/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup_deal'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/coupons/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup_deal'] }) })),
    tbValidator('json', CouponUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/coupons/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['startup_deal'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
