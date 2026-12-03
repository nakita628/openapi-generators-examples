import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  SessionListSchema,
  IdentityListSchema,
  LogListSchema,
  UserSchema,
  PreferencesSchema,
  SessionSchema,
  TokenSchema,
  JwtSchema,
  MfaChallengeSchema,
  MfaRecoveryCodesSchema,
  MfaTypeSchema,
  MfaFactorsSchema,
} from '../components'

export const accountHandler = new Hono()
  .get(
    '/account',
    describeRoute({
      summary: 'Get account',
      operationId: 'accountGet',
      tags: ['account'],
      description: 'Get the currently logged in user.',
      responses: {
        '200': {
          description: 'User',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account',
    describeRoute({
      summary: 'Create account',
      operationId: 'accountCreate',
      tags: ['account'],
      description:
        'Use this endpoint to allow a new user to register a new account in your project. After the user registration completes successfully, you can use the [/account/verfication](https://appwrite.io/docs/references/cloud/client-web/account#createVerification) route to start verifying the user email address. To allow the new user to login to their new account, you need to create a new [account session](https://appwrite.io/docs/references/cloud/client-web/account#createEmailSession).',
      responses: {
        '201': {
          description: 'User',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
      security: [{ Project: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Update email',
      operationId: 'accountUpdateEmail',
      tags: ['account'],
      description:
        'Update currently logged in user account email address. After changing user address, the user confirmation status will get reset. A new confirmation email is not sent automatically however you can use the send confirmation email endpoint again to send the confirmation email. For security measures, user password is required to complete this request.\nThis endpoint can also be used to convert an anonymous account to a normal one, by passing an email address and a new password.\n',
      responses: {
        '200': {
          description: 'User',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'List identities',
      operationId: 'accountListIdentities',
      tags: ['account'],
      description: 'Get the list of identities for the currently logged in user.',
      responses: {
        '200': {
          description: 'Identities List',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IdentityListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Delete identity',
      operationId: 'accountDeleteIdentity',
      tags: ['account'],
      description: 'Delete an identity by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ identityId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/jwts',
    describeRoute({
      summary: 'Create JWT',
      operationId: 'accountCreateJWT',
      tags: ['account'],
      description:
        'Use this endpoint to create a JSON Web Token. You can use the resulting JWT to authenticate on behalf of the current user when working with the Appwrite server-side API and SDKs. The JWT secret is valid for 15 minutes from its creation and will be invalid if the user will logout in that time frame.',
      responses: {
        '201': {
          description: 'JWT',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JwtSchema)) },
          },
        },
      },
      security: [{ Project: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/logs',
    describeRoute({
      summary: 'List logs',
      operationId: 'accountListLogs',
      tags: ['account'],
      description:
        'Get the list of latest security activity logs for the currently logged in user. Each log returns user IP address, location and date and time of log.',
      responses: {
        '200': {
          description: 'Logs List',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Update MFA',
      operationId: 'accountUpdateMFA',
      tags: ['account'],
      description: 'Enable or disable MFA on an account.',
      responses: {
        '200': {
          description: 'User',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mfa: Schema.Boolean.annotate({ description: 'Enable or disable MFA.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/mfa/authenticators/:type',
    describeRoute({
      summary: 'Update authenticator (confirmation)',
      operationId: 'accountUpdateMfaAuthenticator',
      tags: ['account'],
      description:
        'Verify an authenticator app after adding it using the [add authenticator](/docs/references/cloud/client-web/account#createMfaAuthenticator) method.',
      responses: {
        '200': {
          description: 'User',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literal('totp') }))),
    validator(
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
    describeRoute({
      summary: 'Create authenticator',
      operationId: 'accountCreateMfaAuthenticator',
      tags: ['account'],
      description:
        'Add an authenticator app to be used as an MFA factor. Verify the authenticator using the [verify authenticator](/docs/references/cloud/client-web/account#updateMfaAuthenticator) method.',
      responses: {
        '200': {
          description: 'MFAType',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MfaTypeSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literal('totp') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/mfa/authenticators/:type',
    describeRoute({
      summary: 'Delete authenticator',
      operationId: 'accountDeleteMfaAuthenticator',
      tags: ['account'],
      description: 'Delete an authenticator for a user by ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literal('totp') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/mfa/challenge',
    describeRoute({
      summary: 'Update MFA challenge (confirmation)',
      operationId: 'accountUpdateMfaChallenge',
      tags: ['account'],
      description:
        'Complete the MFA challenge by providing the one-time password. Finish the process of MFA verification by providing the one-time password. To begin the flow, use [createMfaChallenge](/docs/references/cloud/client-web/account#createMfaChallenge) method.',
      responses: {
        '200': {
          description: 'Session',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Create MFA challenge',
      operationId: 'accountCreateMfaChallenge',
      tags: ['account'],
      description:
        'Begin the process of MFA verification after sign-in. Finish the flow with [updateMfaChallenge](/docs/references/cloud/client-web/account#updateMfaChallenge) method.',
      responses: {
        '201': {
          description: 'MFA Challenge',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MfaChallengeSchema)) },
          },
        },
      },
      security: [{ Project: [] }],
    }),
    validator(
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
  .get(
    '/account/mfa/factors',
    describeRoute({
      summary: 'List factors',
      operationId: 'accountListMfaFactors',
      tags: ['account'],
      description: 'List the factors available on the account to be used as a MFA challange.',
      responses: {
        '200': {
          description: 'MFAFactors',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MfaFactorsSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/mfa/recovery-codes',
    describeRoute({
      summary: 'List MFA recovery codes',
      operationId: 'accountGetMfaRecoveryCodes',
      tags: ['account'],
      description:
        'Get recovery codes that can be used as backup for MFA flow. Before getting codes, they must be generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method. An OTP challenge is required to read recovery codes.',
      responses: {
        '200': {
          description: 'MFA Recovery Codes',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MfaRecoveryCodesSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/mfa/recovery-codes',
    describeRoute({
      summary: 'Create MFA recovery codes',
      operationId: 'accountCreateMfaRecoveryCodes',
      tags: ['account'],
      description:
        "Generate recovery codes as backup for MFA flow. It's recommended to generate and show then immediately after user successfully adds their authehticator. Recovery codes can be used as a MFA verification type in [createMfaChallenge](/docs/references/cloud/client-web/account#createMfaChallenge) method.",
      responses: {
        '201': {
          description: 'MFA Recovery Codes',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MfaRecoveryCodesSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/mfa/recovery-codes',
    describeRoute({
      summary: 'Update MFA recovery codes (regenerate)',
      operationId: 'accountUpdateMfaRecoveryCodes',
      tags: ['account'],
      description:
        'Regenerate recovery codes that can be used as backup for MFA flow. Before regenerating codes, they must be first generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method. An OTP challenge is required to regenreate recovery codes.',
      responses: {
        '200': {
          description: 'MFA Recovery Codes',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MfaRecoveryCodesSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/name',
    describeRoute({
      summary: 'Update name',
      operationId: 'accountUpdateName',
      tags: ['account'],
      description: 'Update currently logged in user account name.',
      responses: {
        '200': {
          description: 'User',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Update password',
      operationId: 'accountUpdatePassword',
      tags: ['account'],
      description:
        'Update currently logged in user password. For validation, user is required to pass in the new password, and the old password. For users created with OAuth, Team Invites and Magic URL, oldPassword is optional.',
      responses: {
        '200': {
          description: 'User',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Update phone',
      operationId: 'accountUpdatePhone',
      tags: ['account'],
      description:
        "Update the currently logged in user's phone number. After updating the phone number, the phone verification status will be reset. A confirmation SMS is not sent automatically, however you can use the [POST /account/verification/phone](https://appwrite.io/docs/references/cloud/client-web/account#createPhoneVerification) endpoint to send a confirmation SMS.",
      responses: {
        '200': {
          description: 'User',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
  .get(
    '/account/prefs',
    describeRoute({
      summary: 'Get account preferences',
      operationId: 'accountGetPrefs',
      tags: ['account'],
      description: 'Get the preferences as a key-value object for the currently logged in user.',
      responses: {
        '200': {
          description: 'Preferences',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PreferencesSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/prefs',
    describeRoute({
      summary: 'Update preferences',
      operationId: 'accountUpdatePrefs',
      tags: ['account'],
      description:
        'Update currently logged in user account preferences. The object you pass is stored as is, and replaces any previous value. The maximum allowed prefs size is 64kB and throws error if exceeded.',
      responses: {
        '200': {
          description: 'User',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Update password recovery (confirmation)',
      operationId: 'accountUpdateRecovery',
      tags: ['account'],
      description:
        'Use this endpoint to complete the user account password reset. Both the **userId** and **secret** arguments will be passed as query parameters to the redirect URL you have provided when sending your request to the [POST /account/recovery](https://appwrite.io/docs/references/cloud/client-web/account#createRecovery) endpoint.\n\nPlease note that in order to avoid a [Redirect Attack](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.md) the only valid redirect URLs are the ones from domains you have set when adding your platforms in the console interface.',
      responses: {
        '200': {
          description: 'Token',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Create password recovery',
      operationId: 'accountCreateRecovery',
      tags: ['account'],
      description:
        "Sends the user an email with a temporary secret key for password reset. When the user clicks the confirmation link he is redirected back to your app password reset URL with the secret key and email address values attached to the URL query string. Use the query string params to submit a request to the [PUT /account/recovery](https://appwrite.io/docs/references/cloud/client-web/account#updateRecovery) endpoint to complete the process. The verification link sent to the user's email address is valid for 1 hour.",
      responses: {
        '201': {
          description: 'Token',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
  .get(
    '/account/sessions',
    describeRoute({
      summary: 'List sessions',
      operationId: 'accountListSessions',
      tags: ['account'],
      description:
        'Get the list of active sessions across different devices for the currently logged in user.',
      responses: {
        '200': {
          description: 'Sessions List',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/sessions',
    describeRoute({
      summary: 'Delete sessions',
      operationId: 'accountDeleteSessions',
      tags: ['account'],
      description:
        'Delete all sessions from the user account and remove any sessions cookies from the end client.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/sessions/anonymous',
    describeRoute({
      summary: 'Create anonymous session',
      operationId: 'accountCreateAnonymousSession',
      tags: ['account'],
      description:
        'Use this endpoint to allow a new user to register an anonymous account in your project. This route will also create a new session for the user. To allow the new user to convert an anonymous account to a normal account, you need to update its [email and password](https://appwrite.io/docs/references/cloud/client-web/account#updateEmail) or create an [OAuth2 session](https://appwrite.io/docs/references/cloud/client-web/account#CreateOAuth2Session).',
      responses: {
        '201': {
          description: 'Session',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) },
          },
        },
      },
      security: [{ Project: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/sessions/email',
    describeRoute({
      summary: 'Create email password session',
      operationId: 'accountCreateEmailPasswordSession',
      tags: ['account'],
      description:
        'Allow the user to login into their account by providing a valid email and password combination. This route will create a new session for the user.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).',
      responses: {
        '201': {
          description: 'Session',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) },
          },
        },
      },
      security: [{ Project: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Update magic URL session',
      operationId: 'accountUpdateMagicURLSession',
      tags: ['account'],
      description:
        'Use this endpoint to create a session from token. Provide the **userId** and **secret** parameters from the successful response of authentication flows initiated by token creation. For example, magic URL and phone login.',
      responses: {
        '201': {
          description: 'Session',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) },
          },
        },
      },
      security: [{ Project: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Update phone session',
      operationId: 'accountUpdatePhoneSession',
      tags: ['account'],
      description:
        'Use this endpoint to create a session from token. Provide the **userId** and **secret** parameters from the successful response of authentication flows initiated by token creation. For example, magic URL and phone login.',
      responses: {
        '201': {
          description: 'Session',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) },
          },
        },
      },
      security: [{ Project: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Create session',
      operationId: 'accountCreateSession',
      tags: ['account'],
      description:
        'Use this endpoint to create a session from token. Provide the **userId** and **secret** parameters from the successful response of authentication flows initiated by token creation. For example, magic URL and phone login.',
      responses: {
        '201': {
          description: 'Session',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) },
          },
        },
      },
      security: [{ Project: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Get session',
      operationId: 'accountGetSession',
      tags: ['account'],
      description:
        "Use this endpoint to get a logged in user's session using a Session ID. Inputting 'current' will return the current session being used.",
      responses: {
        '200': {
          description: 'Session',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/sessions/:sessionId',
    describeRoute({
      summary: 'Delete session',
      operationId: 'accountDeleteSession',
      tags: ['account'],
      description:
        "Logout the user. Use 'current' as the session ID to logout on this device, use a session ID to logout on another device. If you're looking to logout the user on all devices, use [Delete Sessions](https://appwrite.io/docs/references/cloud/client-web/account#deleteSessions) instead.",
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/sessions/:sessionId',
    describeRoute({
      summary: 'Update session',
      operationId: 'accountUpdateSession',
      tags: ['account'],
      description:
        "Use this endpoint to extend a session's length. Extending a session is useful when session expiry is short. If the session was created using an OAuth provider, this endpoint refreshes the access token from the provider.",
      responses: {
        '200': {
          description: 'Session',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/status',
    describeRoute({
      summary: 'Update status',
      operationId: 'accountUpdateStatus',
      tags: ['account'],
      description:
        'Block the currently logged in user account. Behind the scene, the user record is not deleted but permanently blocked from any access. To completely delete a user, use the Users API instead.',
      responses: {
        '200': {
          description: 'User',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tokens/email',
    describeRoute({
      summary: 'Create email token (OTP)',
      operationId: 'accountCreateEmailToken',
      tags: ['account'],
      description:
        "Sends the user an email with a secret key for creating a session. If the email address has never been used, a **new account is created** using the provided `userId`. Otherwise, if the email address is already attached to an account, the **user ID is ignored**. Then, the user will receive an email with the one-time password. Use the returned user ID and secret and submit a request to the [POST /v1/account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process. The secret sent to the user's email is valid for 15 minutes.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).\n",
      responses: {
        '201': {
          description: 'Token',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
        },
      },
      security: [{ Project: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Create magic URL token',
      operationId: 'accountCreateMagicURLToken',
      tags: ['account'],
      description:
        "Sends the user an email with a secret key for creating a session. If the provided user ID has not been registered, a new user will be created. When the user clicks the link in the email, the user is redirected back to the URL you provided with the secret key and userId values attached to the URL query string. Use the query string parameters to submit a request to the [POST /v1/account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process. The link sent to the user's email address is valid for 1 hour.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).\n",
      responses: {
        '201': {
          description: 'Token',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
        },
      },
      security: [{ Project: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Create OAuth2 token',
      operationId: 'accountCreateOAuth2Token',
      tags: ['account'],
      description:
        "Allow the user to login to their account using the OAuth2 provider of their choice. Each OAuth2 provider should be enabled from the Appwrite console first. Use the success and failure arguments to provide a redirect URL's back to your app when login is completed. \n\nIf authentication succeeds, `userId` and `secret` of a token will be appended to the success URL as query parameters. These can be used to create a new session using the [Create session](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).",
      responses: { '301': { description: 'File' } },
      security: [{ Project: [] }],
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Create phone token',
      operationId: 'accountCreatePhoneToken',
      tags: ['account'],
      description:
        "Sends the user an SMS with a secret key for creating a session. If the provided user ID has not be registered, a new user will be created. Use the returned user ID and secret and submit a request to the [POST /v1/account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process. The secret sent to the user's phone is valid for 15 minutes.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).",
      responses: {
        '201': {
          description: 'Token',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
        },
      },
      security: [{ Project: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Update email verification (confirmation)',
      operationId: 'accountUpdateVerification',
      tags: ['account'],
      description:
        'Use this endpoint to complete the user email verification process. Use both the **userId** and **secret** parameters that were attached to your app URL to verify the user email ownership. If confirmed this route will return a 200 status code.',
      responses: {
        '200': {
          description: 'Token',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Create email verification',
      operationId: 'accountCreateVerification',
      tags: ['account'],
      description:
        "Use this endpoint to send a verification message to your user email address to confirm they are the valid owners of that address. Both the **userId** and **secret** arguments will be passed as query parameters to the URL you have provided to be attached to the verification email. The provided URL should redirect the user back to your app and allow you to complete the verification process by verifying both the **userId** and **secret** parameters. Learn more about how to [complete the verification process](https://appwrite.io/docs/references/cloud/client-web/account#updateVerification). The verification link sent to the user's email address is valid for 7 days.\n\nPlease note that in order to avoid a [Redirect Attack](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.md), the only valid redirect URLs are the ones from domains you have set when adding your platforms in the console interface.\n",
      responses: {
        '201': {
          description: 'Token',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Update phone verification (confirmation)',
      operationId: 'accountUpdatePhoneVerification',
      tags: ['account'],
      description:
        "Use this endpoint to complete the user phone verification process. Use the **userId** and **secret** that were sent to your user's phone number to verify the user email ownership. If confirmed this route will return a 200 status code.",
      responses: {
        '200': {
          description: 'Token',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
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
    '/account/verification/phone',
    describeRoute({
      summary: 'Create phone verification',
      operationId: 'accountCreatePhoneVerification',
      tags: ['account'],
      description:
        "Use this endpoint to send a verification SMS to the currently logged in user. This endpoint is meant for use after updating a user's phone number using the [accountUpdatePhone](https://appwrite.io/docs/references/cloud/client-web/account#updatePhone) endpoint. Learn more about how to [complete the verification process](https://appwrite.io/docs/references/cloud/client-web/account#updatePhoneVerification). The verification code sent to the user's phone number is valid for 15 minutes.",
      responses: {
        '201': {
          description: 'Token',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
