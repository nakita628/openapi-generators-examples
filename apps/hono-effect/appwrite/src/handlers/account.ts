import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .post(
    '/account',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          email: Schema.String.annotate({ description: 'User email.' }),
          password: Schema.String.annotate({
            description: 'New user password. Must be between 8 and 256 chars.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/email',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ description: 'User email.' }),
          password: Schema.String.annotate({
            description: 'User password. Must be at least 8 chars.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/identities',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/identities/:identityId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ identityId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/jwts', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/mfa',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mfa: Schema.Boolean.annotate({ description: 'Enable or disable MFA.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/mfa/authenticators/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literal('totp') }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          otp: Schema.String.annotate({ description: 'Valid verification token.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/mfa/authenticators/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literal('totp') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/mfa/authenticators/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literal('totp') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/mfa/challenge',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challengeId: Schema.String.annotate({ description: 'ID of the challenge.' }),
          otp: Schema.String.annotate({ description: 'Valid verification token.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/mfa/challenge',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          factor: Schema.Literals(['email', 'phone', 'totp', 'recoverycode']).annotate({
            description:
              'Factor used for verification. Must be one of following: `email`, `phone`, `totp`, `recoveryCode`.',
          }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/password',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.String.annotate({
            description: 'New user password. Must be at least 8 chars.',
          }),
          oldPassword: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Current user password. Must be at least 8 chars.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/phone',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone: Schema.String.annotate({
            description:
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          }),
          password: Schema.String.annotate({
            description: 'User password. Must be at least 8 chars.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/prefs', (c) => { throw new Error('Not implemented') })
  .patch(
    '/account/prefs',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefs: Schema.Struct({}).annotate({ description: 'Prefs key-value JSON object.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/recovery',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ description: 'User ID.' }),
          secret: Schema.String.annotate({ description: 'Valid reset token.' }),
          password: Schema.String.annotate({
            description: 'New user password. Must be between 8 and 256 chars.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/recovery',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ description: 'User email.' }),
          url: Schema.String.annotate({
            description:
              'URL to redirect the user back to your app from the recovery email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
          }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ description: 'User email.' }),
          password: Schema.String.annotate({
            description: 'User password. Must be at least 8 chars.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/sessions/magic-url',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          secret: Schema.String.annotate({ description: 'Valid verification token.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/sessions/phone',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          secret: Schema.String.annotate({ description: 'Valid verification token.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/sessions/token',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          secret: Schema.String.annotate({
            description:
              'Secret of a token generated by login methods. For example, the `createMagicURLToken` or `createPhoneToken` methods.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/sessions/:sessionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/sessions/:sessionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/sessions/:sessionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/account/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/account/tokens/email',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
          }),
          email: Schema.String.annotate({ description: 'User email.' }),
          phrase: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tokens/magic-url',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
          }),
          email: Schema.String.annotate({ description: 'User email.' }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL to redirect the user back to your app from the magic URL login. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
            }),
          ),
          phrase: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tokens/oauth2/:provider',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals([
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
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
          failure: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
          scopes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tokens/phone',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the phone number has never been used, a new account is created using the provided userId. Otherwise, if the phone number is already attached to an account, the user ID is ignored.",
          }),
          phone: Schema.String.annotate({
            description:
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/verification',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ description: 'User ID.' }),
          secret: Schema.String.annotate({ description: 'Valid verification token.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/verification',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({
            description:
              'URL to redirect the user back to your app from the verification email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/verification/phone',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ description: 'User ID.' }),
          secret: Schema.String.annotate({ description: 'Valid verification token.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/verification/phone', (c) => { throw new Error('Not implemented') })
