import { Elysia, t } from 'elysia'
import {
  AlgoArgon2Schema,
  AlgoBcryptSchema,
  AlgoMd5Schema,
  AlgoPhpassSchema,
  AlgoScryptSchema,
  AlgoScryptModifiedSchema,
  AlgoShaSchema,
  IdentitySchema,
  IdentityListSchema,
  JwtSchema,
  LogSchema,
  LogListSchema,
  MfaChallengeSchema,
  MfaFactorsSchema,
  MfaRecoveryCodesSchema,
  MfaTypeSchema,
  PreferencesSchema,
  SessionSchema,
  SessionListSchema,
  TargetSchema,
  TokenSchema,
  UserSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    AlgoArgon2: AlgoArgon2Schema,
    AlgoBcrypt: AlgoBcryptSchema,
    AlgoMd5: AlgoMd5Schema,
    AlgoPhpass: AlgoPhpassSchema,
    AlgoScrypt: AlgoScryptSchema,
    AlgoScryptModified: AlgoScryptModifiedSchema,
    AlgoSha: AlgoShaSchema,
    Identity: IdentitySchema,
    IdentityList: IdentityListSchema,
    Jwt: JwtSchema,
    Log: LogSchema,
    LogList: LogListSchema,
    MfaChallenge: MfaChallengeSchema,
    MfaFactors: MfaFactorsSchema,
    MfaRecoveryCodes: MfaRecoveryCodesSchema,
    MfaType: MfaTypeSchema,
    Preferences: PreferencesSchema,
    Session: SessionSchema,
    SessionList: SessionListSchema,
    Target: TargetSchema,
    Token: TokenSchema,
    User: UserSchema,
  })
  .get('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User' },
    detail: {
      tags: ['account'],
      summary: 'Get account',
      description: 'Get the currently logged in user.',
      operationId: 'accountGet',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .post('/account', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountCreateBody,
    response: { 201: 'User' },
    detail: {
      tags: ['account'],
      summary: 'Create account',
      description:
        'Use this endpoint to allow a new user to register a new account in your project. After the user registration completes successfully, you can use the [/account/verfication](https://appwrite.io/docs/references/cloud/client-web/account#createVerification) route to start verifying the user email address. To allow the new user to login to their new account, you need to create a new [account session](https://appwrite.io/docs/references/cloud/client-web/account#createEmailSession).',
      operationId: 'accountCreate',
      security: [{ Project: [] }],
    },
  })
  .patch('/account/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountUpdateEmailBody,
    response: { 200: 'User' },
    detail: {
      tags: ['account'],
      summary: 'Update email',
      description:
        'Update currently logged in user account email address. After changing user address, the user confirmation status will get reset. A new confirmation email is not sent automatically however you can use the send confirmation email endpoint again to send the confirmation email. For security measures, user password is required to complete this request.\nThis endpoint can also be used to convert an anonymous account to a normal one, by passing an email address and a new password.\n',
      operationId: 'accountUpdateEmail',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .get('/account/identities', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.accountListIdentitiesQuery,
    response: { 200: 'IdentityList' },
    detail: {
      tags: ['account'],
      summary: 'List identities',
      description: 'Get the list of identities for the currently logged in user.',
      operationId: 'accountListIdentities',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .delete('/account/identities/:identityId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.accountDeleteIdentityParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['account'],
      summary: 'Delete identity',
      description: 'Delete an identity by its unique ID.',
      operationId: 'accountDeleteIdentity',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .post('/account/jwts', () => { throw new Error('Not implemented') }, {
    response: { 201: 'Jwt' },
    detail: {
      tags: ['account'],
      summary: 'Create JWT',
      description:
        'Use this endpoint to create a JSON Web Token. You can use the resulting JWT to authenticate on behalf of the current user when working with the Appwrite server-side API and SDKs. The JWT secret is valid for 15 minutes from its creation and will be invalid if the user will logout in that time frame.',
      operationId: 'accountCreateJWT',
      security: [{ Project: [] }],
    },
  })
  .get('/account/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.accountListLogsQuery,
    response: { 200: 'LogList' },
    detail: {
      tags: ['account'],
      summary: 'List logs',
      description:
        'Get the list of latest security activity logs for the currently logged in user. Each log returns user IP address, location and date and time of log.',
      operationId: 'accountListLogs',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .patch('/account/mfa', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountUpdateMFABody,
    response: { 200: 'User' },
    detail: {
      tags: ['account'],
      summary: 'Update MFA',
      description: 'Enable or disable MFA on an account.',
      operationId: 'accountUpdateMFA',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .put('/account/mfa/authenticators/:type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.accountUpdateMfaAuthenticatorParams,
    body: AccountModel.accountUpdateMfaAuthenticatorBody,
    response: { 200: 'User' },
    detail: {
      tags: ['account'],
      summary: 'Update authenticator (confirmation)',
      description:
        'Verify an authenticator app after adding it using the [add authenticator](/docs/references/cloud/client-web/account#createMfaAuthenticator) method.',
      operationId: 'accountUpdateMfaAuthenticator',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .post('/account/mfa/authenticators/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.accountCreateMfaAuthenticatorParams,
    response: { 200: 'MfaType' },
    detail: {
      tags: ['account'],
      summary: 'Create authenticator',
      description:
        'Add an authenticator app to be used as an MFA factor. Verify the authenticator using the [verify authenticator](/docs/references/cloud/client-web/account#updateMfaAuthenticator) method.',
      operationId: 'accountCreateMfaAuthenticator',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .delete('/account/mfa/authenticators/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.accountDeleteMfaAuthenticatorParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['account'],
      summary: 'Delete authenticator',
      description: 'Delete an authenticator for a user by ID.',
      operationId: 'accountDeleteMfaAuthenticator',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .put('/account/mfa/challenge', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountUpdateMfaChallengeBody,
    response: { 200: 'Session' },
    detail: {
      tags: ['account'],
      summary: 'Update MFA challenge (confirmation)',
      description:
        'Complete the MFA challenge by providing the one-time password. Finish the process of MFA verification by providing the one-time password. To begin the flow, use [createMfaChallenge](/docs/references/cloud/client-web/account#createMfaChallenge) method.',
      operationId: 'accountUpdateMfaChallenge',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .post('/account/mfa/challenge', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountCreateMfaChallengeBody,
    response: { 201: 'MfaChallenge' },
    detail: {
      tags: ['account'],
      summary: 'Create MFA challenge',
      description:
        'Begin the process of MFA verification after sign-in. Finish the flow with [updateMfaChallenge](/docs/references/cloud/client-web/account#updateMfaChallenge) method.',
      operationId: 'accountCreateMfaChallenge',
      security: [{ Project: [] }],
    },
  })
  .get('/account/mfa/factors', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MfaFactors' },
    detail: {
      tags: ['account'],
      summary: 'List factors',
      description: 'List the factors available on the account to be used as a MFA challange.',
      operationId: 'accountListMfaFactors',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .get('/account/mfa/recovery-codes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MfaRecoveryCodes' },
    detail: {
      tags: ['account'],
      summary: 'List MFA recovery codes',
      description:
        'Get recovery codes that can be used as backup for MFA flow. Before getting codes, they must be generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method. An OTP challenge is required to read recovery codes.',
      operationId: 'accountGetMfaRecoveryCodes',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .post('/account/mfa/recovery-codes', () => { throw new Error('Not implemented') }, {
    response: { 201: 'MfaRecoveryCodes' },
    detail: {
      tags: ['account'],
      summary: 'Create MFA recovery codes',
      description:
        "Generate recovery codes as backup for MFA flow. It's recommended to generate and show then immediately after user successfully adds their authehticator. Recovery codes can be used as a MFA verification type in [createMfaChallenge](/docs/references/cloud/client-web/account#createMfaChallenge) method.",
      operationId: 'accountCreateMfaRecoveryCodes',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .patch('/account/mfa/recovery-codes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MfaRecoveryCodes' },
    detail: {
      tags: ['account'],
      summary: 'Update MFA recovery codes (regenerate)',
      description:
        'Regenerate recovery codes that can be used as backup for MFA flow. Before regenerating codes, they must be first generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method. An OTP challenge is required to regenreate recovery codes.',
      operationId: 'accountUpdateMfaRecoveryCodes',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .patch('/account/name', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountUpdateNameBody,
    response: { 200: 'User' },
    detail: {
      tags: ['account'],
      summary: 'Update name',
      description: 'Update currently logged in user account name.',
      operationId: 'accountUpdateName',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .patch('/account/password', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountUpdatePasswordBody,
    response: { 200: 'User' },
    detail: {
      tags: ['account'],
      summary: 'Update password',
      description:
        'Update currently logged in user password. For validation, user is required to pass in the new password, and the old password. For users created with OAuth, Team Invites and Magic URL, oldPassword is optional.',
      operationId: 'accountUpdatePassword',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .patch('/account/phone', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountUpdatePhoneBody,
    response: { 200: 'User' },
    detail: {
      tags: ['account'],
      summary: 'Update phone',
      description:
        "Update the currently logged in user's phone number. After updating the phone number, the phone verification status will be reset. A confirmation SMS is not sent automatically, however you can use the [POST /account/verification/phone](https://appwrite.io/docs/references/cloud/client-web/account#createPhoneVerification) endpoint to send a confirmation SMS.",
      operationId: 'accountUpdatePhone',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .get('/account/prefs', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Preferences' },
    detail: {
      tags: ['account'],
      summary: 'Get account preferences',
      description: 'Get the preferences as a key-value object for the currently logged in user.',
      operationId: 'accountGetPrefs',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .patch('/account/prefs', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountUpdatePrefsBody,
    response: { 200: 'User' },
    detail: {
      tags: ['account'],
      summary: 'Update preferences',
      description:
        'Update currently logged in user account preferences. The object you pass is stored as is, and replaces any previous value. The maximum allowed prefs size is 64kB and throws error if exceeded.',
      operationId: 'accountUpdatePrefs',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .put('/account/recovery', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountUpdateRecoveryBody,
    response: { 200: 'Token' },
    detail: {
      tags: ['account'],
      summary: 'Update password recovery (confirmation)',
      description:
        'Use this endpoint to complete the user account password reset. Both the **userId** and **secret** arguments will be passed as query parameters to the redirect URL you have provided when sending your request to the [POST /account/recovery](https://appwrite.io/docs/references/cloud/client-web/account#createRecovery) endpoint.\n\nPlease note that in order to avoid a [Redirect Attack](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.md) the only valid redirect URLs are the ones from domains you have set when adding your platforms in the console interface.',
      operationId: 'accountUpdateRecovery',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .post('/account/recovery', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountCreateRecoveryBody,
    response: { 201: 'Token' },
    detail: {
      tags: ['account'],
      summary: 'Create password recovery',
      description:
        "Sends the user an email with a temporary secret key for password reset. When the user clicks the confirmation link he is redirected back to your app password reset URL with the secret key and email address values attached to the URL query string. Use the query string params to submit a request to the [PUT /account/recovery](https://appwrite.io/docs/references/cloud/client-web/account#updateRecovery) endpoint to complete the process. The verification link sent to the user's email address is valid for 1 hour.",
      operationId: 'accountCreateRecovery',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .get('/account/sessions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SessionList' },
    detail: {
      tags: ['account'],
      summary: 'List sessions',
      description:
        'Get the list of active sessions across different devices for the currently logged in user.',
      operationId: 'accountListSessions',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .delete('/account/sessions', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['account'],
      summary: 'Delete sessions',
      description:
        'Delete all sessions from the user account and remove any sessions cookies from the end client.',
      operationId: 'accountDeleteSessions',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .post('/account/sessions/anonymous', () => { throw new Error('Not implemented') }, {
    response: { 201: 'Session' },
    detail: {
      tags: ['account'],
      summary: 'Create anonymous session',
      description:
        'Use this endpoint to allow a new user to register an anonymous account in your project. This route will also create a new session for the user. To allow the new user to convert an anonymous account to a normal account, you need to update its [email and password](https://appwrite.io/docs/references/cloud/client-web/account#updateEmail) or create an [OAuth2 session](https://appwrite.io/docs/references/cloud/client-web/account#CreateOAuth2Session).',
      operationId: 'accountCreateAnonymousSession',
      security: [{ Project: [] }],
    },
  })
  .post('/account/sessions/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountCreateEmailPasswordSessionBody,
    response: { 201: 'Session' },
    detail: {
      tags: ['account'],
      summary: 'Create email password session',
      description:
        'Allow the user to login into their account by providing a valid email and password combination. This route will create a new session for the user.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).',
      operationId: 'accountCreateEmailPasswordSession',
      security: [{ Project: [] }],
    },
  })
  .put('/account/sessions/magic-url', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountUpdateMagicURLSessionBody,
    response: { 201: 'Session' },
    detail: {
      tags: ['account'],
      summary: 'Update magic URL session',
      description:
        'Use this endpoint to create a session from token. Provide the **userId** and **secret** parameters from the successful response of authentication flows initiated by token creation. For example, magic URL and phone login.',
      operationId: 'accountUpdateMagicURLSession',
      security: [{ Project: [] }],
    },
  })
  .put('/account/sessions/phone', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountUpdatePhoneSessionBody,
    response: { 201: 'Session' },
    detail: {
      tags: ['account'],
      summary: 'Update phone session',
      description:
        'Use this endpoint to create a session from token. Provide the **userId** and **secret** parameters from the successful response of authentication flows initiated by token creation. For example, magic URL and phone login.',
      operationId: 'accountUpdatePhoneSession',
      security: [{ Project: [] }],
    },
  })
  .post('/account/sessions/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountCreateSessionBody,
    response: { 201: 'Session' },
    detail: {
      tags: ['account'],
      summary: 'Create session',
      description:
        'Use this endpoint to create a session from token. Provide the **userId** and **secret** parameters from the successful response of authentication flows initiated by token creation. For example, magic URL and phone login.',
      operationId: 'accountCreateSession',
      security: [{ Project: [] }],
    },
  })
  .get('/account/sessions/:sessionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.accountGetSessionParams,
    response: { 200: 'Session' },
    detail: {
      tags: ['account'],
      summary: 'Get session',
      description:
        "Use this endpoint to get a logged in user's session using a Session ID. Inputting 'current' will return the current session being used.",
      operationId: 'accountGetSession',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .delete('/account/sessions/:sessionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.accountDeleteSessionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['account'],
      summary: 'Delete session',
      description:
        "Logout the user. Use 'current' as the session ID to logout on this device, use a session ID to logout on another device. If you're looking to logout the user on all devices, use [Delete Sessions](https://appwrite.io/docs/references/cloud/client-web/account#deleteSessions) instead.",
      operationId: 'accountDeleteSession',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .patch('/account/sessions/:sessionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.accountUpdateSessionParams,
    response: { 200: 'Session' },
    detail: {
      tags: ['account'],
      summary: 'Update session',
      description:
        "Use this endpoint to extend a session's length. Extending a session is useful when session expiry is short. If the session was created using an OAuth provider, this endpoint refreshes the access token from the provider.",
      operationId: 'accountUpdateSession',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .patch('/account/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User' },
    detail: {
      tags: ['account'],
      summary: 'Update status',
      description:
        'Block the currently logged in user account. Behind the scene, the user record is not deleted but permanently blocked from any access. To completely delete a user, use the Users API instead.',
      operationId: 'accountUpdateStatus',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .post('/account/tokens/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountCreateEmailTokenBody,
    response: { 201: 'Token' },
    detail: {
      tags: ['account'],
      summary: 'Create email token (OTP)',
      description:
        "Sends the user an email with a secret key for creating a session. If the email address has never been used, a **new account is created** using the provided `userId`. Otherwise, if the email address is already attached to an account, the **user ID is ignored**. Then, the user will receive an email with the one-time password. Use the returned user ID and secret and submit a request to the [POST /v1/account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process. The secret sent to the user's email is valid for 15 minutes.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).\n",
      operationId: 'accountCreateEmailToken',
      security: [{ Project: [] }],
    },
  })
  .post('/account/tokens/magic-url', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountCreateMagicURLTokenBody,
    response: { 201: 'Token' },
    detail: {
      tags: ['account'],
      summary: 'Create magic URL token',
      description:
        "Sends the user an email with a secret key for creating a session. If the provided user ID has not been registered, a new user will be created. When the user clicks the link in the email, the user is redirected back to the URL you provided with the secret key and userId values attached to the URL query string. Use the query string parameters to submit a request to the [POST /v1/account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process. The link sent to the user's email address is valid for 1 hour.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).\n",
      operationId: 'accountCreateMagicURLToken',
      security: [{ Project: [] }],
    },
  })
  .get('/account/tokens/oauth2/:provider', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.accountCreateOAuth2TokenParams,
    query: AccountModel.accountCreateOAuth2TokenQuery,
    response: { 301: t.Void() },
    detail: {
      tags: ['account'],
      summary: 'Create OAuth2 token',
      description:
        "Allow the user to login to their account using the OAuth2 provider of their choice. Each OAuth2 provider should be enabled from the Appwrite console first. Use the success and failure arguments to provide a redirect URL's back to your app when login is completed. \n\nIf authentication succeeds, `userId` and `secret` of a token will be appended to the success URL as query parameters. These can be used to create a new session using the [Create session](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).",
      operationId: 'accountCreateOAuth2Token',
      security: [{ Project: [] }],
    },
  })
  .post('/account/tokens/phone', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountCreatePhoneTokenBody,
    response: { 201: 'Token' },
    detail: {
      tags: ['account'],
      summary: 'Create phone token',
      description:
        "Sends the user an SMS with a secret key for creating a session. If the provided user ID has not be registered, a new user will be created. Use the returned user ID and secret and submit a request to the [POST /v1/account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process. The secret sent to the user's phone is valid for 15 minutes.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).",
      operationId: 'accountCreatePhoneToken',
      security: [{ Project: [] }],
    },
  })
  .put('/account/verification', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountUpdateVerificationBody,
    response: { 200: 'Token' },
    detail: {
      tags: ['account'],
      summary: 'Update email verification (confirmation)',
      description:
        'Use this endpoint to complete the user email verification process. Use both the **userId** and **secret** parameters that were attached to your app URL to verify the user email ownership. If confirmed this route will return a 200 status code.',
      operationId: 'accountUpdateVerification',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .post('/account/verification', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountCreateVerificationBody,
    response: { 201: 'Token' },
    detail: {
      tags: ['account'],
      summary: 'Create email verification',
      description:
        "Use this endpoint to send a verification message to your user email address to confirm they are the valid owners of that address. Both the **userId** and **secret** arguments will be passed as query parameters to the URL you have provided to be attached to the verification email. The provided URL should redirect the user back to your app and allow you to complete the verification process by verifying both the **userId** and **secret** parameters. Learn more about how to [complete the verification process](https://appwrite.io/docs/references/cloud/client-web/account#updateVerification). The verification link sent to the user's email address is valid for 7 days.\n\nPlease note that in order to avoid a [Redirect Attack](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.md), the only valid redirect URLs are the ones from domains you have set when adding your platforms in the console interface.\n",
      operationId: 'accountCreateVerification',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .put('/account/verification/phone', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.accountUpdatePhoneVerificationBody,
    response: { 200: 'Token' },
    detail: {
      tags: ['account'],
      summary: 'Update phone verification (confirmation)',
      description:
        "Use this endpoint to complete the user phone verification process. Use the **userId** and **secret** that were sent to your user's phone number to verify the user email ownership. If confirmed this route will return a 200 status code.",
      operationId: 'accountUpdatePhoneVerification',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
  .post('/account/verification/phone', () => { throw new Error('Not implemented') }, {
    response: { 201: 'Token' },
    detail: {
      tags: ['account'],
      summary: 'Create phone verification',
      description:
        "Use this endpoint to send a verification SMS to the currently logged in user. This endpoint is meant for use after updating a user's phone number using the [accountUpdatePhone](https://appwrite.io/docs/references/cloud/client-web/account#updatePhone) endpoint. Learn more about how to [complete the verification process](https://appwrite.io/docs/references/cloud/client-web/account#updatePhoneVerification). The verification code sent to the user's phone number is valid for 15 minutes.",
      operationId: 'accountCreatePhoneVerification',
      security: [{ Project: [], Session: [], JWT: [] }],
    },
  })
