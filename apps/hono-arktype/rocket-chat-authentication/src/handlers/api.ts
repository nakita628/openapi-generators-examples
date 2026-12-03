import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .post(
    '/api/v1/login',
    sValidator(
      'json',
      type({
        'user?': type('string').describe('Your user name or email.'),
        'password?': type('string').describe('Your pasword.'),
        'resume?': type('string').describe('Your previously issued `authToken`.'),
        'code?': type('string').describe(
          'The 2FA code. It is required if your account has two-factor authentication enabled .',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/logout',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/loginCode.redeem',
    sValidator(
      'json',
      type({
        code: type('string')
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))
          .describe('The one-time login code issued by the server-side OAuth flow.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.enableEmail',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.sendEmailCode',
    sValidator('header', type({ 'x-auth-token?': 'string', 'x-user-id?': 'string' })),
    sValidator(
      'json',
      type({ emailOrUsername: type('string').describe('Enter the email or username.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.disableEmail',
    sValidator(
      'header',
      type({
        'x-auth-token': 'string',
        'x-user-id': 'string',
        'x-2fa-code': 'string',
        'x-2fa-method': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.enableTotp',
    sValidator(
      'header',
      type({
        'x-auth-token': 'string',
        'x-user-id': 'string',
        'x-2fa-code': 'string',
        'x-2fa-method': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.validateTotp',
    sValidator(
      'header',
      type({
        'x-auth-token': 'string',
        'x-user-id': 'string',
        'x-2fa-code': 'string',
        'x-2fa-method': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        code: type('string').describe('The code shown by the authenticator app for the account.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.disableTotp',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        code: type('string').describe('The code shown by the authenticator app for the account.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.regenerateTotpCodes',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        code: type('string').describe('The code shown by the authenticator app for the account.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.totpCodesRemaining',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/twoFactorChallenges.sendEmailCode',
    sValidator(
      'json',
      type({
        challengeId: type('string').describe(
          'The ID of the pending two-factor challenge returned by the login flow.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/twoFactorChallenges.verifyChallenge',
    sValidator(
      'json',
      type({
        challengeId: type('string').describe(
          'The ID of the pending two-factor challenge returned by the login flow.',
        ),
        code: type('string').describe(
          'The two-factor code provided by the user for the challenge.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
