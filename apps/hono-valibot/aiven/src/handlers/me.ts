import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('json', CheckPasswordStrengthExistingUserRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/me/2fa', sValidator('json', TwoFactorAuthConfigureRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .put('/me/2fa/otp', sValidator('json', TwoFactorAuthConfigureOTPRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/me/account/invites/accept', (c) => { throw new Error('Not implemented') })
  .get('/me/account/invites', (c) => { throw new Error('Not implemented') })
  .post('/me/account/invites/reject', (c) => { throw new Error('Not implemented') })
  .delete(
    '/me/authentication_methods/:user_authentication_method_id',
    sValidator('param', v.object({ user_authentication_method_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/me/authentication_methods', (c) => { throw new Error('Not implemented') })
  .post('/me/expire_tokens', (c) => { throw new Error('Not implemented') })
  .get('/me', (c) => { throw new Error('Not implemented') })
  .patch('/me', sValidator('json', UserUpdateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/me/logout', (c) => { throw new Error('Not implemented') })
  .put('/me/password', sValidator('json', UserPasswordChangeRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/me/referral/validation/:referral_code',
    sValidator('param', v.object({ referral_code: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
