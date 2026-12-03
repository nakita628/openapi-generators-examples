import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    sValidator(
      'form',
      type({
        'otp?': type('string').describe(
          'If this user has a 2FA device, provide its OTP or code here.',
        ),
        'partial_session_id?': type('string').describe(
          'Identifier for a partially-completed login',
        ),
        'password?': type('string').describe('Password for sign in'),
        'username?': type('string').describe('Username to sign in as'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sessions', (c) => { throw new Error('Not implemented') })
