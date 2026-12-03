import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .post('/auth/account/create', sValidator('json', DataCreateAccountSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/account/reverify', sValidator('json', DataResendVerificationSchema), (c) => { throw new Error('Not implemented') })
  .put('/auth/account/delete', sValidator('json', DataAccountDeletionSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/account/delete', (c) => { throw new Error('Not implemented') })
  .get('/auth/account/', (c) => { throw new Error('Not implemented') })
  .post('/auth/account/disable', (c) => { throw new Error('Not implemented') })
  .patch('/auth/account/change/password', sValidator('json', DataChangePasswordSchema), (c) => { throw new Error('Not implemented') })
  .patch('/auth/account/change/email', sValidator('json', DataChangeEmailSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/account/verify/:code',
    sValidator('param', v.object({ code: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/account/reset_password', sValidator('json', DataSendPasswordResetSchema), (c) => { throw new Error('Not implemented') })
  .patch('/auth/account/reset_password', sValidator('json', DataPasswordResetSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/session/login', sValidator('json', DataLoginSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/session/logout', (c) => { throw new Error('Not implemented') })
  .get('/auth/session/all', (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/session/all',
    sValidator(
      'query',
      v.partial(
        v.object({
          revoke_self: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/session/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/auth/session/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', DataEditSessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/auth/mfa/ticket', sValidator('json', MFAResponseSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/mfa/', (c) => { throw new Error('Not implemented') })
  .post('/auth/mfa/recovery', (c) => { throw new Error('Not implemented') })
  .patch('/auth/mfa/recovery', (c) => { throw new Error('Not implemented') })
  .get('/auth/mfa/methods', (c) => { throw new Error('Not implemented') })
  .put('/auth/mfa/totp', sValidator('json', MFAResponseSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/mfa/totp', (c) => { throw new Error('Not implemented') })
  .delete('/auth/mfa/totp', (c) => { throw new Error('Not implemented') })
