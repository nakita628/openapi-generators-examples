import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  DataCreateAccountSchema,
  DataResendVerificationSchema,
  DataAccountDeletionSchema,
  DataChangePasswordSchema,
  DataChangeEmailSchema,
  DataPasswordResetSchema,
  DataSendPasswordResetSchema,
  DataLoginSchema,
  MFAResponseSchema,
  DataEditSessionSchema,
} from '../components'

export const authHandler = new Hono()
  .post('/auth/account/create', tbValidator('json', DataCreateAccountSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/account/reverify', tbValidator('json', DataResendVerificationSchema), (c) => { throw new Error('Not implemented') })
  .put('/auth/account/delete', tbValidator('json', DataAccountDeletionSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/account/delete', (c) => { throw new Error('Not implemented') })
  .get('/auth/account/', (c) => { throw new Error('Not implemented') })
  .post('/auth/account/disable', (c) => { throw new Error('Not implemented') })
  .patch('/auth/account/change/password', tbValidator('json', DataChangePasswordSchema), (c) => { throw new Error('Not implemented') })
  .patch('/auth/account/change/email', tbValidator('json', DataChangeEmailSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/account/verify/:code',
    tbValidator('param', Type.Object({ code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/account/reset_password', tbValidator('json', DataSendPasswordResetSchema), (c) => { throw new Error('Not implemented') })
  .patch('/auth/account/reset_password', tbValidator('json', DataPasswordResetSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/session/login', tbValidator('json', DataLoginSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/session/logout', (c) => { throw new Error('Not implemented') })
  .get('/auth/session/all', (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/session/all',
    tbValidator(
      'query',
      Type.Object({
        revoke_self: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/session/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/auth/session/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', DataEditSessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/auth/mfa/ticket', tbValidator('json', MFAResponseSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/mfa/', (c) => { throw new Error('Not implemented') })
  .post('/auth/mfa/recovery', (c) => { throw new Error('Not implemented') })
  .patch('/auth/mfa/recovery', (c) => { throw new Error('Not implemented') })
  .get('/auth/mfa/methods', (c) => { throw new Error('Not implemented') })
  .put('/auth/mfa/totp', tbValidator('json', MFAResponseSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/mfa/totp', (c) => { throw new Error('Not implemented') })
  .delete('/auth/mfa/totp', (c) => { throw new Error('Not implemented') })
