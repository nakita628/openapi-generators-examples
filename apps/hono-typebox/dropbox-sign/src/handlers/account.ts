import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AccountCreateRequestSchema,
  AccountSettingsUpdateRequestSchema,
  AccountUpdateRequestSchema,
  AccountVerifyRequestSchema,
} from '../components'

export const accountHandler = new Hono()
  .post('/account/create', tbValidator('json', AccountCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account',
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.Optional(Type.String()),
        email_address: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account', tbValidator('json', AccountUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/settings',
    tbValidator('query', Type.Object({ account_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/settings',
    tbValidator('query', Type.Object({ account_id: Type.Optional(Type.String()) })),
    tbValidator('json', AccountSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/verify', tbValidator('json', AccountVerifyRequestSchema), (c) => { throw new Error('Not implemented') })
