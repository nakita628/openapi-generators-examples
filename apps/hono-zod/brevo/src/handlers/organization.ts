import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InviteuserSchema } from '../components'

export const organizationHandler = new Hono()
  .get(
    '/organization/activities',
    sValidator(
      'query',
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        email: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organization/invited/users', (c) => { throw new Error('Not implemented') })
  .put(
    '/organization/user/invitation/revoke/:email',
    sValidator('param', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organization/user/invitation/send', sValidator('json', InviteuserSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/organization/user/invitation/:action/:email',
    sValidator('param', z.object({ action: z.enum(['resend', 'cancel']), email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organization/user/update/permissions', sValidator('json', InviteuserSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/organization/user/:email/permissions',
    sValidator('param', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
