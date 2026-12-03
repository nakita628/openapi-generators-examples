import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const forgotPasswordHandler = new Hono()
  .put(
    '/forgot-password',
    sValidator('json', type({ username: type('string').describe('Your username.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/forgot-password/verify',
    sValidator(
      'json',
      type({
        activation_token: type('string').describe('Your email activation token.'),
        password: type('string').describe('Your new password.'),
        subaccount_id: type('number').describe('Your subaccount id.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
