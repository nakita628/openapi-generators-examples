import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

export const resendHandler = new Hono().post(
  '/resend',
  sValidator(
    'json',
    type({
      'email?': type('string.email').describe(
        'Applicable only if `type` is with regards to an email address.\n',
      ),
      'phone?': type('string').describe(
        'Applicable only if `type` is with regards to an phone number.\n',
      ),
      'type?': "'signup' | 'email_change' | 'sms' | 'phone_change'",
      'gotrue_meta_security?': GoTrueSecuritySchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
