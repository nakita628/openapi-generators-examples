import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .post(
    '/account',
    sValidator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(
          v.string(),
          v.description('New user password. Must be between 8 and 256 chars.'),
        ),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/email',
    sValidator(
      'json',
      v.object({
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(v.string(), v.description('User password. Must be at least 8 chars.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/identities',
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/identities/:identityId',
    sValidator('param', v.object({ identityId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/jwts', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/logs',
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/mfa',
    sValidator(
      'json',
      v.object({ mfa: v.pipe(v.boolean(), v.description('Enable or disable MFA.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/mfa/authenticators/:type',
    sValidator('param', v.object({ type: v.literal('totp') })),
    sValidator(
      'json',
      v.object({ otp: v.pipe(v.string(), v.description('Valid verification token.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/mfa/authenticators/:type',
    sValidator('param', v.object({ type: v.literal('totp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/mfa/authenticators/:type',
    sValidator('param', v.object({ type: v.literal('totp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/mfa/challenge',
    sValidator(
      'json',
      v.object({
        challengeId: v.pipe(v.string(), v.description('ID of the challenge.')),
        otp: v.pipe(v.string(), v.description('Valid verification token.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/mfa/challenge',
    sValidator(
      'json',
      v.object({
        factor: v.pipe(
          v.picklist(['email', 'phone', 'totp', 'recoverycode']),
          v.description(
            'Factor used for verification. Must be one of following: `email`, `phone`, `totp`, `recoveryCode`.',
          ),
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
      v.object({ name: v.pipe(v.string(), v.description('User name. Max length: 128 chars.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/password',
    sValidator(
      'json',
      v.object({
        password: v.pipe(v.string(), v.description('New user password. Must be at least 8 chars.')),
        oldPassword: v.optional(
          v.pipe(v.string(), v.description('Current user password. Must be at least 8 chars.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/phone',
    sValidator(
      'json',
      v.object({
        phone: v.pipe(
          v.string(),
          v.description(
            "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          ),
        ),
        password: v.pipe(v.string(), v.description('User password. Must be at least 8 chars.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/prefs', (c) => { throw new Error('Not implemented') })
  .patch(
    '/account/prefs',
    sValidator(
      'json',
      v.object({ prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/recovery',
    sValidator(
      'json',
      v.object({
        userId: v.pipe(v.string(), v.description('User ID.')),
        secret: v.pipe(v.string(), v.description('Valid reset token.')),
        password: v.pipe(
          v.string(),
          v.description('New user password. Must be between 8 and 256 chars.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/recovery',
    sValidator(
      'json',
      v.object({
        email: v.pipe(v.string(), v.description('User email.')),
        url: v.pipe(
          v.string(),
          v.description(
            'URL to redirect the user back to your app from the recovery email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
          ),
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
      v.object({
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(v.string(), v.description('User password. Must be at least 8 chars.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/sessions/magic-url',
    sValidator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        secret: v.pipe(v.string(), v.description('Valid verification token.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/sessions/phone',
    sValidator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        secret: v.pipe(v.string(), v.description('Valid verification token.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/sessions/token',
    sValidator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        secret: v.pipe(
          v.string(),
          v.description(
            'Secret of a token generated by login methods. For example, the `createMagicURLToken` or `createPhoneToken` methods.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/sessions/:sessionId',
    sValidator('param', v.object({ sessionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/sessions/:sessionId',
    sValidator('param', v.object({ sessionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/sessions/:sessionId',
    sValidator('param', v.object({ sessionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/account/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/account/tokens/email',
    sValidator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
          ),
        ),
        email: v.pipe(v.string(), v.description('User email.')),
        phrase: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tokens/magic-url',
    sValidator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
          ),
        ),
        email: v.pipe(v.string(), v.description('User email.')),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL to redirect the user back to your app from the magic URL login. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
            ),
          ),
        ),
        phrase: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tokens/oauth2/:provider',
    sValidator(
      'param',
      v.object({
        provider: v.picklist([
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
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        success: v.optional(v.pipe(v.string(), v.url()), ''),
        failure: v.optional(v.pipe(v.string(), v.url()), ''),
        scopes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tokens/phone',
    sValidator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the phone number has never been used, a new account is created using the provided userId. Otherwise, if the phone number is already attached to an account, the user ID is ignored.",
          ),
        ),
        phone: v.pipe(
          v.string(),
          v.description(
            "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/verification',
    sValidator(
      'json',
      v.object({
        userId: v.pipe(v.string(), v.description('User ID.')),
        secret: v.pipe(v.string(), v.description('Valid verification token.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/verification',
    sValidator(
      'json',
      v.object({
        url: v.pipe(
          v.string(),
          v.description(
            'URL to redirect the user back to your app from the verification email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/verification/phone',
    sValidator(
      'json',
      v.object({
        userId: v.pipe(v.string(), v.description('User ID.')),
        secret: v.pipe(v.string(), v.description('Valid verification token.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/verification/phone', (c) => { throw new Error('Not implemented') })
