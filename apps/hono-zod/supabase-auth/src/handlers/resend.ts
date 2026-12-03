import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GoTrueSecuritySchema } from '../components'

export const resendHandler = new Hono().post(
  '/resend',
  sValidator(
    'json',
    z.object({
      email: z
        .email()
        .meta({ description: 'Applicable only if `type` is with regards to an email address.\n' })
        .exactOptional(),
      phone: z
        .string()
        .meta({ description: 'Applicable only if `type` is with regards to an phone number.\n' })
        .exactOptional(),
      type: z.enum(['signup', 'email_change', 'sms', 'phone_change']).exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
