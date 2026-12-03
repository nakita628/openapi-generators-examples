import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const changePasswordHandler = new Hono().post(
  '/changePassword',
  sValidator(
    'json',
    type({
      'old_password?': type('string').describe('The old (current) password'),
      'password?': type('string').describe('The new password'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
