import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccountCreateRequestSchema,
  AccountSettingsUpdateRequestSchema,
  AccountUpdateRequestSchema,
  AccountVerifyRequestSchema,
} from '../components'

export const accountHandler = new Hono()
  .post('/account/create', sValidator('json', AccountCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account',
    sValidator(
      'query',
      z.object({
        account_id: z.string().exactOptional(),
        email_address: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account', sValidator('json', AccountUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/settings',
    sValidator('query', z.object({ account_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/settings',
    sValidator('query', z.object({ account_id: z.string().exactOptional() })),
    sValidator('json', AccountSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/verify', sValidator('json', AccountVerifyRequestSchema), (c) => { throw new Error('Not implemented') })
