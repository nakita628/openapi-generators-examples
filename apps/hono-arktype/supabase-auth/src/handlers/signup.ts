import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

export const signupHandler = new Hono().post(
  '/signup',
  sValidator(
    'json',
    type({
      'email?': 'string.email',
      'phone?': 'string',
      'channel?': "'sms' | 'whatsapp'",
      'password?': 'string',
      'data?': type({}),
      'code_challenge?': 'string',
      'code_challenge_method?': "'plain' | 's256'",
      'gotrue_meta_security?': GoTrueSecuritySchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
