import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const fileVersionLegalHoldsHandler = new Hono()
  .get(
    '/file_version_legal_holds',
    sValidator(
      'query',
      type({
        policy_id: 'string',
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_version_legal_holds/:file_version_legal_hold_id',
    sValidator('param', type({ file_version_legal_hold_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
