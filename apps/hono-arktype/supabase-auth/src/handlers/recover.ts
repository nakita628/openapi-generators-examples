import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

export const recoverHandler = new Hono().post(
  '/recover',
  sValidator(
    'json',
    type({
      email: 'string.email',
      'code_challenge?': 'string',
      'code_challenge_method?': "'plain' | 's256'",
      'gotrue_meta_security?': GoTrueSecuritySchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
