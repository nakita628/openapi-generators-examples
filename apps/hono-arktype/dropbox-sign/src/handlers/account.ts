import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ 'account_id?': 'string', 'email_address?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account', sValidator('json', AccountUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/account/settings', sValidator('query', type({ 'account_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/account/settings',
    sValidator('query', type({ 'account_id?': 'string' })),
    sValidator('json', AccountSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/verify', sValidator('json', AccountVerifyRequestSchema), (c) => { throw new Error('Not implemented') })
