import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .post(
    '/account',
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        email: z.string().meta({ description: 'User email.' }),
        password: z
          .string()
          .meta({ description: 'New user password. Must be between 8 and 256 chars.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/email',
    sValidator(
      'json',
      z.object({
        email: z.string().meta({ description: 'User email.' }),
        password: z.string().meta({ description: 'User password. Must be at least 8 chars.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/identities',
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/identities/:identityId',
    sValidator('param', z.object({ identityId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/jwts', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/logs',
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/mfa',
    sValidator(
      'json',
      z.object({ mfa: z.boolean().meta({ description: 'Enable or disable MFA.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/mfa/authenticators/:type',
    sValidator('param', z.object({ type: z.literal('totp') })),
    sValidator(
      'json',
      z.object({ otp: z.string().meta({ description: 'Valid verification token.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/mfa/authenticators/:type',
    sValidator('param', z.object({ type: z.literal('totp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/mfa/authenticators/:type',
    sValidator('param', z.object({ type: z.literal('totp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/mfa/challenge',
    sValidator(
      'json',
      z.object({
        challengeId: z.string().meta({ description: 'ID of the challenge.' }),
        otp: z.string().meta({ description: 'Valid verification token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/mfa/challenge',
    sValidator(
      'json',
      z.object({
        factor: z
          .enum(['email', 'phone', 'totp', 'recoverycode'])
          .meta({
            description:
              'Factor used for verification. Must be one of following: `email`, `phone`, `totp`, `recoveryCode`.',
          }),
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
      z.object({ name: z.string().meta({ description: 'User name. Max length: 128 chars.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/password',
    sValidator(
      'json',
      z.object({
        password: z.string().meta({ description: 'New user password. Must be at least 8 chars.' }),
        oldPassword: z
          .string()
          .meta({ description: 'Current user password. Must be at least 8 chars.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/phone',
    sValidator(
      'json',
      z.object({
        phone: z
          .string()
          .meta({
            description:
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          }),
        password: z.string().meta({ description: 'User password. Must be at least 8 chars.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/prefs', (c) => { throw new Error('Not implemented') })
  .patch(
    '/account/prefs',
    sValidator(
      'json',
      z.object({ prefs: z.object({}).meta({ description: 'Prefs key-value JSON object.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/recovery',
    sValidator(
      'json',
      z.object({
        userId: z.string().meta({ description: 'User ID.' }),
        secret: z.string().meta({ description: 'Valid reset token.' }),
        password: z
          .string()
          .meta({ description: 'New user password. Must be between 8 and 256 chars.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/recovery',
    sValidator(
      'json',
      z.object({
        email: z.string().meta({ description: 'User email.' }),
        url: z
          .string()
          .meta({
            description:
              'URL to redirect the user back to your app from the recovery email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
          }),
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
      z.object({
        email: z.string().meta({ description: 'User email.' }),
        password: z.string().meta({ description: 'User password. Must be at least 8 chars.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/sessions/magic-url',
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        secret: z.string().meta({ description: 'Valid verification token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/sessions/phone',
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        secret: z.string().meta({ description: 'Valid verification token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/sessions/token',
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        secret: z
          .string()
          .meta({
            description:
              'Secret of a token generated by login methods. For example, the `createMagicURLToken` or `createPhoneToken` methods.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/sessions/:sessionId',
    sValidator('param', z.object({ sessionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/sessions/:sessionId',
    sValidator('param', z.object({ sessionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/sessions/:sessionId',
    sValidator('param', z.object({ sessionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/account/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/account/tokens/email',
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
          }),
        email: z.string().meta({ description: 'User email.' }),
        phrase: z
          .boolean()
          .meta({
            description:
              'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tokens/magic-url',
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
          }),
        email: z.string().meta({ description: 'User email.' }),
        url: z
          .string()
          .meta({
            description:
              'URL to redirect the user back to your app from the magic URL login. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
          })
          .exactOptional(),
        phrase: z
          .boolean()
          .meta({
            description:
              'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tokens/oauth2/:provider',
    sValidator(
      'param',
      z.object({
        provider: z.enum([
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
      z.object({
        success: z.url().default('').exactOptional(),
        failure: z.url().default('').exactOptional(),
        scopes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tokens/phone',
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the phone number has never been used, a new account is created using the provided userId. Otherwise, if the phone number is already attached to an account, the user ID is ignored.",
          }),
        phone: z
          .string()
          .meta({
            description:
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/verification',
    sValidator(
      'json',
      z.object({
        userId: z.string().meta({ description: 'User ID.' }),
        secret: z.string().meta({ description: 'Valid verification token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/verification',
    sValidator(
      'json',
      z.object({
        url: z
          .string()
          .meta({
            description:
              'URL to redirect the user back to your app from the verification email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/verification/phone',
    sValidator(
      'json',
      z.object({
        userId: z.string().meta({ description: 'User ID.' }),
        secret: z.string().meta({ description: 'Valid verification token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/verification/phone', (c) => { throw new Error('Not implemented') })
