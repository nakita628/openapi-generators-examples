import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GoTrueSecuritySchema } from '../components'

export const otpHandler = new Hono().post(
  '/otp',
  sValidator(
    'json',
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.email()),
        phone: v.string(),
        channel: v.picklist(['sms', 'whatsapp']),
        create_user: v.boolean(),
        data: v.object({}),
        code_challenge_method: v.picklist(['s256', 'plain']),
        code_challenge: v.string(),
        gotrue_meta_security: GoTrueSecuritySchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
