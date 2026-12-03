import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateLinkedAccountSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users/me', (c) => { throw new Error('Not implemented') })
  .get('/users/account-providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/linked-accounts',
    sValidator('json', Schema.toStandardSchemaV1(CreateLinkedAccountSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/linked-accounts/:provider/:providerUserId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ provider: Schema.String, providerUserId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/mfa/sms/enroll', (c) => { throw new Error('Not implemented') })
