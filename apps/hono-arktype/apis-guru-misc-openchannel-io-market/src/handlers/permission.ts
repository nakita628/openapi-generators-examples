import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const permissionHandler = new Hono()
  .get(
    '/permission/apps/:appId',
    sValidator('param', type({ appId: 'string' })),
    sValidator('query', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permission/apps/:appId',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
      'query',
      type({
        userId: 'string',
        'date?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ip?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permission/apps/:appId',
    sValidator('param', type({ appId: 'string' })),
    sValidator('query', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
