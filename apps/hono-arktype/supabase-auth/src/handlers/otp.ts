import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

export const otpHandler = new Hono().post(
  '/otp',
  sValidator(
    'json',
    type({
      'email?': 'string.email',
      'phone?': 'string',
      'channel?': "'sms' | 'whatsapp'",
      'create_user?': 'boolean',
      'data?': type({}),
      'code_challenge_method?': "'s256' | 'plain'",
      'code_challenge?': 'string',
      'gotrue_meta_security?': GoTrueSecuritySchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
