import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { InviteuserSchema } from '../components'

export const organizationHandler = new Hono()
  .get(
    '/organization/activities',
    sValidator(
      'query',
      type({
        'startDate?': 'string',
        'endDate?': 'string',
        'email?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organization/invited/users', (c) => { throw new Error('Not implemented') })
  .put(
    '/organization/user/invitation/revoke/:email',
    sValidator('param', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organization/user/invitation/send', sValidator('json', InviteuserSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/organization/user/invitation/:action/:email',
    sValidator('param', type({ action: "'resend' | 'cancel'", email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organization/user/update/permissions', sValidator('json', InviteuserSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/organization/user/:email/permissions',
    sValidator('param', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
