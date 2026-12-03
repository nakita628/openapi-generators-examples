import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateLinkedAccountSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users/me', (c) => { throw new Error('Not implemented') })
  .get('/users/account-providers', (c) => { throw new Error('Not implemented') })
  .post('/users/linked-accounts', tbValidator('json', CreateLinkedAccountSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/linked-accounts/:provider/:providerUserId',
    tbValidator('param', Type.Object({ provider: Type.String(), providerUserId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/mfa/sms/enroll', (c) => { throw new Error('Not implemented') })
