import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GoTrueSecuritySchema } from '../components'

export const resendHandler = new Hono().post(
  '/resend',
  tbValidator(
    'json',
    Type.Object({
      email: Type.Optional(
        Type.String({
          format: 'email',
          description: 'Applicable only if `type` is with regards to an email address.\n',
        }),
      ),
      phone: Type.Optional(
        Type.String({
          description: 'Applicable only if `type` is with regards to an phone number.\n',
        }),
      ),
      type: Type.Optional(
        Type.Union([
          Type.Literal('signup'),
          Type.Literal('email_change'),
          Type.Literal('sms'),
          Type.Literal('phone_change'),
        ]),
      ),
      gotrue_meta_security: Type.Optional(GoTrueSecuritySchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
