import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GoTrueSecuritySchema } from '../components'

export const resendHandler = new Hono().post(
  '/resend',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description: 'Applicable only if `type` is with regards to an email address.\n',
          }),
        ),
        phone: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Applicable only if `type` is with regards to an phone number.\n',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['signup', 'email_change', 'sms', 'phone_change']),
        ),
        gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
