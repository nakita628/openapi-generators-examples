import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GoTrueSecuritySchema } from '../components'

export const resendHandler = new Hono().post(
  '/resend',
  sValidator(
    'json',
    v.partial(
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Applicable only if `type` is with regards to an email address.\n'),
        ),
        phone: v.pipe(
          v.string(),
          v.description('Applicable only if `type` is with regards to an phone number.\n'),
        ),
        type: v.picklist(['signup', 'email_change', 'sms', 'phone_change']),
        gotrue_meta_security: GoTrueSecuritySchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
