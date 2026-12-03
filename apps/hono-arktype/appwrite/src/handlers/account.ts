import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .post(
    '/account',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('New user password. Must be between 8 and 256 chars.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/email',
    sValidator(
      'json',
      type({
        email: type('string').describe('User email.'),
        password: type('string').describe('User password. Must be at least 8 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/identities',
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/identities/:identityId',
    sValidator('param', type({ identityId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/jwts', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/logs',
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/mfa',
    sValidator('json', type({ mfa: type('boolean').describe('Enable or disable MFA.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/mfa/authenticators/:type',
    sValidator('param', type({ type: "'totp'" })),
    sValidator('json', type({ otp: type('string').describe('Valid verification token.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/mfa/authenticators/:type',
    sValidator('param', type({ type: "'totp'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/mfa/authenticators/:type',
    sValidator('param', type({ type: "'totp'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/mfa/challenge',
    sValidator(
      'json',
      type({
        challengeId: type('string').describe('ID of the challenge.'),
        otp: type('string').describe('Valid verification token.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/mfa/challenge',
    sValidator(
      'json',
      type({
        factor: type("'email' | 'phone' | 'totp' | 'recoverycode'").describe(
          'Factor used for verification. Must be one of following: `email`, `phone`, `totp`, `recoveryCode`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/mfa/factors', (c) => { throw new Error('Not implemented') })
  .get('/account/mfa/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post('/account/mfa/recovery-codes', (c) => { throw new Error('Not implemented') })
  .patch('/account/mfa/recovery-codes', (c) => { throw new Error('Not implemented') })
  .patch(
    '/account/name',
    sValidator(
      'json',
      type({ name: type('string').describe('User name. Max length: 128 chars.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/password',
    sValidator(
      'json',
      type({
        password: type('string').describe('New user password. Must be at least 8 chars.'),
        'oldPassword?': type('string').describe('Current user password. Must be at least 8 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/phone',
    sValidator(
      'json',
      type({
        phone: type('string').describe(
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        password: type('string').describe('User password. Must be at least 8 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/prefs', (c) => { throw new Error('Not implemented') })
  .patch(
    '/account/prefs',
    sValidator('json', type({ prefs: type({}).describe('Prefs key-value JSON object.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/recovery',
    sValidator(
      'json',
      type({
        userId: type('string').describe('User ID.'),
        secret: type('string').describe('Valid reset token.'),
        password: type('string').describe('New user password. Must be between 8 and 256 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/recovery',
    sValidator(
      'json',
      type({
        email: type('string').describe('User email.'),
        url: type('string').describe(
          'URL to redirect the user back to your app from the recovery email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/sessions', (c) => { throw new Error('Not implemented') })
  .delete('/account/sessions', (c) => { throw new Error('Not implemented') })
  .post('/account/sessions/anonymous', (c) => { throw new Error('Not implemented') })
  .post(
    '/account/sessions/email',
    sValidator(
      'json',
      type({
        email: type('string').describe('User email.'),
        password: type('string').describe('User password. Must be at least 8 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/sessions/magic-url',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        secret: type('string').describe('Valid verification token.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/sessions/phone',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        secret: type('string').describe('Valid verification token.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/sessions/token',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        secret: type('string').describe(
          'Secret of a token generated by login methods. For example, the `createMagicURLToken` or `createPhoneToken` methods.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/sessions/:sessionId',
    sValidator('param', type({ sessionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/sessions/:sessionId',
    sValidator('param', type({ sessionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/sessions/:sessionId',
    sValidator('param', type({ sessionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/account/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/account/tokens/email',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
        ),
        email: type('string').describe('User email.'),
        'phrase?': type('boolean').describe(
          'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tokens/magic-url',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
        ),
        email: type('string').describe('User email.'),
        'url?': type('string').describe(
          'URL to redirect the user back to your app from the magic URL login. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
        ),
        'phrase?': type('boolean').describe(
          'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tokens/oauth2/:provider',
    sValidator(
      'param',
      type({
        provider: type.enumerated(
          'amazon',
          'apple',
          'auth0',
          'authentik',
          'autodesk',
          'bitbucket',
          'bitly',
          'box',
          'dailymotion',
          'discord',
          'disqus',
          'dropbox',
          'etsy',
          'facebook',
          'figma',
          'github',
          'gitlab',
          'google',
          'linkedin',
          'microsoft',
          'notion',
          'oidc',
          'okta',
          'paypal',
          'paypalSandbox',
          'podio',
          'salesforce',
          'slack',
          'spotify',
          'stripe',
          'tradeshift',
          'tradeshiftBox',
          'twitch',
          'wordpress',
          'yahoo',
          'yammer',
          'yandex',
          'zoho',
          'zoom',
          'mock',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'success?': 'string.url',
        'failure?': 'string.url',
        'scopes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tokens/phone',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the phone number has never been used, a new account is created using the provided userId. Otherwise, if the phone number is already attached to an account, the user ID is ignored.",
        ),
        phone: type('string').describe(
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/verification',
    sValidator(
      'json',
      type({
        userId: type('string').describe('User ID.'),
        secret: type('string').describe('Valid verification token.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/verification',
    sValidator(
      'json',
      type({
        url: type('string').describe(
          'URL to redirect the user back to your app from the verification email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/verification/phone',
    sValidator(
      'json',
      type({
        userId: type('string').describe('User ID.'),
        secret: type('string').describe('Valid verification token.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/verification/phone', (c) => { throw new Error('Not implemented') })
