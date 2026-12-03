import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const verifyPasswordChangeHandler = new Hono().post(
  '/verifyPasswordChange',
  sValidator(
    'json',
    type({
      'guid?': type('string').describe('The password reset code'),
      'password?': type('string').describe('The new password'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
