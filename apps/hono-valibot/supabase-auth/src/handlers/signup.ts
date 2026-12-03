import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GoTrueSecuritySchema } from '../components'

export const signupHandler = new Hono().post(
  '/signup',
  sValidator(
    'json',
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.email()),
        phone: v.string(),
        channel: v.picklist(['sms', 'whatsapp']),
        password: v.string(),
        data: v.object({}),
        code_challenge: v.string(),
        code_challenge_method: v.picklist(['plain', 's256']),
        gotrue_meta_security: GoTrueSecuritySchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
