import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CheckPasswordStrengthExistingUserRequestBodySchema,
  TwoFactorAuthConfigureRequestBodySchema,
  TwoFactorAuthConfigureOTPRequestBodySchema,
  UserPasswordChangeRequestBodySchema,
  UserUpdateRequestBodySchema,
} from '../components'

export const meHandler = new Hono()
  .post(
    '/me/password_strength',
    tbValidator('json', CheckPasswordStrengthExistingUserRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/me/2fa', tbValidator('json', TwoFactorAuthConfigureRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .put('/me/2fa/otp', tbValidator('json', TwoFactorAuthConfigureOTPRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/me/account/invites/accept', (c) => { throw new Error('Not implemented') })
  .get('/me/account/invites', (c) => { throw new Error('Not implemented') })
  .post('/me/account/invites/reject', (c) => { throw new Error('Not implemented') })
  .delete(
    '/me/authentication_methods/:user_authentication_method_id',
    tbValidator('param', Type.Object({ user_authentication_method_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/me/authentication_methods', (c) => { throw new Error('Not implemented') })
  .post('/me/expire_tokens', (c) => { throw new Error('Not implemented') })
  .get('/me', (c) => { throw new Error('Not implemented') })
  .patch('/me', tbValidator('json', UserUpdateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/me/logout', (c) => { throw new Error('Not implemented') })
  .put('/me/password', tbValidator('json', UserPasswordChangeRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/me/referral/validation/:referral_code',
    tbValidator('param', Type.Object({ referral_code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
