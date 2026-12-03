import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.partial(v.object({ account_id: v.string(), email_address: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account', sValidator('json', AccountUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/settings',
    sValidator('query', v.partial(v.object({ account_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/settings',
    sValidator('query', v.partial(v.object({ account_id: v.string() }))),
    sValidator('json', AccountSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/verify', sValidator('json', AccountVerifyRequestSchema), (c) => { throw new Error('Not implemented') })
