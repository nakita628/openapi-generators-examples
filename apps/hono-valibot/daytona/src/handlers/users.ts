import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateLinkedAccountSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users/me', (c) => { throw new Error('Not implemented') })
  .get('/users/account-providers', (c) => { throw new Error('Not implemented') })
  .post('/users/linked-accounts', sValidator('json', CreateLinkedAccountSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/linked-accounts/:provider/:providerUserId',
    sValidator('param', v.object({ provider: v.string(), providerUserId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/mfa/sms/enroll', (c) => { throw new Error('Not implemented') })
