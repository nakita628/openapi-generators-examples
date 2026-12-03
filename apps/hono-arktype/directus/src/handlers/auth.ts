import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    sValidator(
      'json',
      type({
        email: type('string').describe(
          "Email address of the user you're retrieving the access token for.",
        ),
        password: type('string').describe('Password of the user.'),
        'mode?': type("'json' | 'cookie' | 'session'").describe(
          'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        ),
        'otp?': type('string').describe("The user's one-time-password (if MFA is enabled)."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/refresh',
    sValidator(
      'json',
      type({
        'refresh_token?': type('string').describe(
          "JWT access token you want to refresh. This token can't be expired.",
        ),
        'mode?': type("'json' | 'cookie' | 'session'").describe(
          'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/logout',
    sValidator(
      'json',
      type({
        'refresh_token?': type('string').describe(
          "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
        ),
        'mode?': type("'json' | 'cookie' | 'session'").describe(
          'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password/request',
    sValidator(
      'json',
      type({
        email: type('string').describe("Email address of the user you're requesting a reset for."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password/reset',
    sValidator(
      'json',
      type({
        token: type('string').describe('One-time use JWT token that is used to verify the user.'),
        password: type('string').describe('New password for the user.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/oauth', (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/oauth/:provider',
    sValidator('param', type({ provider: 'string' })),
    sValidator('query', type({ 'redirect?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
