import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .post(
    '/account',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        email: Type.String({ description: 'User email.' }),
        password: Type.String({
          description: 'New user password. Must be between 8 and 256 chars.',
        }),
        name: Type.Optional(Type.String({ description: 'User name. Max length: 128 chars.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/email',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({ description: 'User email.' }),
        password: Type.String({ description: 'User password. Must be at least 8 chars.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/identities',
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/identities/:identityId',
    tbValidator('param', Type.Object({ identityId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/jwts', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/logs',
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/mfa',
    tbValidator(
      'json',
      Type.Object({ mfa: Type.Boolean({ description: 'Enable or disable MFA.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/mfa/authenticators/:type',
    tbValidator('param', Type.Object({ type: Type.Literal('totp') })),
    tbValidator(
      'json',
      Type.Object({ otp: Type.String({ description: 'Valid verification token.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/mfa/authenticators/:type',
    tbValidator('param', Type.Object({ type: Type.Literal('totp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/mfa/authenticators/:type',
    tbValidator('param', Type.Object({ type: Type.Literal('totp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/mfa/challenge',
    tbValidator(
      'json',
      Type.Object({
        challengeId: Type.String({ description: 'ID of the challenge.' }),
        otp: Type.String({ description: 'Valid verification token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/mfa/challenge',
    tbValidator(
      'json',
      Type.Object({
        factor: Type.Union(
          [
            Type.Literal('email'),
            Type.Literal('phone'),
            Type.Literal('totp'),
            Type.Literal('recoverycode'),
          ],
          {
            description:
              'Factor used for verification. Must be one of following: `email`, `phone`, `totp`, `recoveryCode`.',
          },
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
    tbValidator(
      'json',
      Type.Object({ name: Type.String({ description: 'User name. Max length: 128 chars.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/password',
    tbValidator(
      'json',
      Type.Object({
        password: Type.String({ description: 'New user password. Must be at least 8 chars.' }),
        oldPassword: Type.Optional(
          Type.String({ description: 'Current user password. Must be at least 8 chars.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/phone',
    tbValidator(
      'json',
      Type.Object({
        phone: Type.String({
          description:
            "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        }),
        password: Type.String({ description: 'User password. Must be at least 8 chars.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/prefs', (c) => { throw new Error('Not implemented') })
  .patch(
    '/account/prefs',
    tbValidator(
      'json',
      Type.Object({ prefs: Type.Object({}, { description: 'Prefs key-value JSON object.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/recovery',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({ description: 'User ID.' }),
        secret: Type.String({ description: 'Valid reset token.' }),
        password: Type.String({
          description: 'New user password. Must be between 8 and 256 chars.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/recovery',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({ description: 'User email.' }),
        url: Type.String({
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
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({ description: 'User email.' }),
        password: Type.String({ description: 'User password. Must be at least 8 chars.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/sessions/magic-url',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        secret: Type.String({ description: 'Valid verification token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/sessions/phone',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        secret: Type.String({ description: 'Valid verification token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/sessions/token',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        secret: Type.String({
          description:
            'Secret of a token generated by login methods. For example, the `createMagicURLToken` or `createPhoneToken` methods.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/sessions/:sessionId',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/sessions/:sessionId',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/sessions/:sessionId',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/account/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/account/tokens/email',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
        }),
        email: Type.String({ description: 'User email.' }),
        phrase: Type.Optional(
          Type.Boolean({
            description:
              'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tokens/magic-url',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
        }),
        email: Type.String({ description: 'User email.' }),
        url: Type.Optional(
          Type.String({
            description:
              'URL to redirect the user back to your app from the magic URL login. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
          }),
        ),
        phrase: Type.Optional(
          Type.Boolean({
            description:
              'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tokens/oauth2/:provider',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([
          Type.Literal('amazon'),
          Type.Literal('apple'),
          Type.Literal('auth0'),
          Type.Literal('authentik'),
          Type.Literal('autodesk'),
          Type.Literal('bitbucket'),
          Type.Literal('bitly'),
          Type.Literal('box'),
          Type.Literal('dailymotion'),
          Type.Literal('discord'),
          Type.Literal('disqus'),
          Type.Literal('dropbox'),
          Type.Literal('etsy'),
          Type.Literal('facebook'),
          Type.Literal('figma'),
          Type.Literal('github'),
          Type.Literal('gitlab'),
          Type.Literal('google'),
          Type.Literal('linkedin'),
          Type.Literal('microsoft'),
          Type.Literal('notion'),
          Type.Literal('oidc'),
          Type.Literal('okta'),
          Type.Literal('paypal'),
          Type.Literal('paypalSandbox'),
          Type.Literal('podio'),
          Type.Literal('salesforce'),
          Type.Literal('slack'),
          Type.Literal('spotify'),
          Type.Literal('stripe'),
          Type.Literal('tradeshift'),
          Type.Literal('tradeshiftBox'),
          Type.Literal('twitch'),
          Type.Literal('wordpress'),
          Type.Literal('yahoo'),
          Type.Literal('yammer'),
          Type.Literal('yandex'),
          Type.Literal('zoho'),
          Type.Literal('zoom'),
          Type.Literal('mock'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        success: Type.Optional(Type.String({ default: '' })),
        failure: Type.Optional(Type.String({ default: '' })),
        scopes: Type.Optional(Type.Array(Type.String(), { default: [] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tokens/phone',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the phone number has never been used, a new account is created using the provided userId. Otherwise, if the phone number is already attached to an account, the user ID is ignored.",
        }),
        phone: Type.String({
          description:
            "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/verification',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({ description: 'User ID.' }),
        secret: Type.String({ description: 'Valid verification token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/verification',
    tbValidator(
      'json',
      Type.Object({
        url: Type.String({
          description:
            'URL to redirect the user back to your app from the verification email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/verification/phone',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({ description: 'User ID.' }),
        secret: Type.String({ description: 'Valid verification token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/verification/phone', (c) => { throw new Error('Not implemented') })
