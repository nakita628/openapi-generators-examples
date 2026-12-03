import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(CheckPasswordStrengthExistingUserRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/2fa',
    sValidator('json', Schema.toStandardSchemaV1(TwoFactorAuthConfigureRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/2fa/otp',
    sValidator('json', Schema.toStandardSchemaV1(TwoFactorAuthConfigureOTPRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/me/account/invites/accept', (c) => { throw new Error('Not implemented') })
  .get('/me/account/invites', (c) => { throw new Error('Not implemented') })
  .post('/me/account/invites/reject', (c) => { throw new Error('Not implemented') })
  .delete(
    '/me/authentication_methods/:user_authentication_method_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_authentication_method_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/me/authentication_methods', (c) => { throw new Error('Not implemented') })
  .post('/me/expire_tokens', (c) => { throw new Error('Not implemented') })
  .get('/me', (c) => { throw new Error('Not implemented') })
  .patch(
    '/me',
    sValidator('json', Schema.toStandardSchemaV1(UserUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/me/logout', (c) => { throw new Error('Not implemented') })
  .put(
    '/me/password',
    sValidator('json', Schema.toStandardSchemaV1(UserPasswordChangeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/referral/validation/:referral_code',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ referral_code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
