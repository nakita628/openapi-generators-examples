import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { InviteuserSchema } from '../components'

export const organizationHandler = new Hono()
  .get(
    '/organization/activities',
    sValidator(
      'query',
      v.object({
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        email: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          '10',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organization/invited/users', (c) => { throw new Error('Not implemented') })
  .put(
    '/organization/user/invitation/revoke/:email',
    sValidator('param', v.object({ email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organization/user/invitation/send', sValidator('json', InviteuserSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/organization/user/invitation/:action/:email',
    sValidator('param', v.object({ action: v.picklist(['resend', 'cancel']), email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organization/user/update/permissions', sValidator('json', InviteuserSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/organization/user/:email/permissions',
    sValidator('param', v.object({ email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
