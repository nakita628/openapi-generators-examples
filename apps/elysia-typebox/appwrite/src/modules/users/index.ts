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
  MembershipSchema,
  MembershipListSchema,
  MfaFactorsSchema,
  MfaRecoveryCodesSchema,
  PreferencesSchema,
  SessionSchema,
  SessionListSchema,
  TargetSchema,
  TargetListSchema,
  TokenSchema,
  UserSchema,
  UserListSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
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
    Membership: MembershipSchema,
    MembershipList: MembershipListSchema,
    MfaFactors: MfaFactorsSchema,
    MfaRecoveryCodes: MfaRecoveryCodesSchema,
    Preferences: PreferencesSchema,
    Session: SessionSchema,
    SessionList: SessionListSchema,
    Target: TargetSchema,
    TargetList: TargetListSchema,
    Token: TokenSchema,
    User: UserSchema,
    UserList: UserListSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.usersListQuery,
    response: { 200: 'UserList' },
    detail: {
      tags: ['users'],
      summary: 'List users',
      description:
        "Get a list of all the project's users. You can use the query params to filter your results.",
      operationId: 'usersList',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.usersCreateBody,
    response: { 201: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Create user',
      description: 'Create a new user.',
      operationId: 'usersCreate',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/users/argon2', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.usersCreateArgon2UserBody,
    response: { 201: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Create user with Argon2 password',
      description:
        'Create a new user. Password provided must be hashed with the [Argon2](https://en.wikipedia.org/wiki/Argon2) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      operationId: 'usersCreateArgon2User',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/users/bcrypt', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.usersCreateBcryptUserBody,
    response: { 201: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Create user with bcrypt password',
      description:
        'Create a new user. Password provided must be hashed with the [Bcrypt](https://en.wikipedia.org/wiki/Bcrypt) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      operationId: 'usersCreateBcryptUser',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/users/identities', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.usersListIdentitiesQuery,
    response: { 200: 'IdentityList' },
    detail: {
      tags: ['users'],
      summary: 'List identities',
      description: 'Get identities for all users.',
      operationId: 'usersListIdentities',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/users/identities/:identityId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersDeleteIdentityParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Delete identity',
      description: 'Delete an identity by its unique ID.',
      operationId: 'usersDeleteIdentity',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/users/md5', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.usersCreateMD5UserBody,
    response: { 201: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Create user with MD5 password',
      description:
        'Create a new user. Password provided must be hashed with the [MD5](https://en.wikipedia.org/wiki/MD5) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      operationId: 'usersCreateMD5User',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/users/phpass', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.usersCreatePHPassUserBody,
    response: { 201: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Create user with PHPass password',
      description:
        'Create a new user. Password provided must be hashed with the [PHPass](https://www.openwall.com/phpass/) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      operationId: 'usersCreatePHPassUser',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/users/scrypt', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.usersCreateScryptUserBody,
    response: { 201: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Create user with Scrypt password',
      description:
        'Create a new user. Password provided must be hashed with the [Scrypt](https://github.com/Tarsnap/scrypt) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      operationId: 'usersCreateScryptUser',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/users/scrypt-modified', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.usersCreateScryptModifiedUserBody,
    response: { 201: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Create user with Scrypt modified password',
      description:
        'Create a new user. Password provided must be hashed with the [Scrypt Modified](https://gist.github.com/Meldiron/eecf84a0225eccb5a378d45bb27462cc) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      operationId: 'usersCreateScryptModifiedUser',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/users/sha', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.usersCreateSHAUserBody,
    response: { 201: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Create user with SHA password',
      description:
        'Create a new user. Password provided must be hashed with the [SHA](https://en.wikipedia.org/wiki/Secure_Hash_Algorithm) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      operationId: 'usersCreateSHAUser',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersGetParams,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Get user',
      description: 'Get a user by its unique ID.',
      operationId: 'usersGet',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersDeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Delete user',
      description:
        "Delete a user by its unique ID, thereby releasing it's ID. Since ID is released and can be reused, all user-related resources like documents or storage files should be deleted before user deletion. If you want to keep ID reserved, use the [updateStatus](https://appwrite.io/docs/server/users#usersUpdateStatus) endpoint instead.",
      operationId: 'usersDelete',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/users/:userId/email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdateEmailParams,
    body: UsersModel.usersUpdateEmailBody,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Update email',
      description: 'Update the user email by its unique ID.',
      operationId: 'usersUpdateEmail',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/users/:userId/jwts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersCreateJWTParams,
    body: UsersModel.usersCreateJWTBody,
    response: { 201: 'Jwt' },
    detail: {
      tags: ['users'],
      summary: 'Create user JWT',
      description:
        'Use this endpoint to create a JSON Web Token for user by its unique ID. You can use the resulting JWT to authenticate on behalf of the user. The JWT secret will become invalid if the session it uses gets deleted.',
      operationId: 'usersCreateJWT',
      security: [{ Project: [], Key: [] }],
    },
  })
  .put('/users/:userId/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdateLabelsParams,
    body: UsersModel.usersUpdateLabelsBody,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Update user labels',
      description:
        "Update the user labels by its unique ID. \n\nLabels can be used to grant access to resources. While teams are a way for user's to share access to a resource, labels can be defined by the developer to grant access without an invitation. See the [Permissions docs](https://appwrite.io/docs/permissions) for more info.",
      operationId: 'usersUpdateLabels',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/users/:userId/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersListLogsParams,
    query: UsersModel.usersListLogsQuery,
    response: { 200: 'LogList' },
    detail: {
      tags: ['users'],
      summary: 'List user logs',
      description: 'Get the user activity logs list by its unique ID.',
      operationId: 'usersListLogs',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/users/:userId/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersListMembershipsParams,
    query: UsersModel.usersListMembershipsQuery,
    response: { 200: 'MembershipList' },
    detail: {
      tags: ['users'],
      summary: 'List user memberships',
      description: 'Get the user membership list by its unique ID.',
      operationId: 'usersListMemberships',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/users/:userId/mfa', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdateMfaParams,
    body: UsersModel.usersUpdateMfaBody,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Update MFA',
      description: 'Enable or disable MFA on a user account.',
      operationId: 'usersUpdateMfa',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/users/:userId/mfa/authenticators/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersDeleteMfaAuthenticatorParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Delete authenticator',
      description: 'Delete an authenticator app.',
      operationId: 'usersDeleteMfaAuthenticator',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/users/:userId/mfa/factors', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersListMfaFactorsParams,
    response: { 200: 'MfaFactors' },
    detail: {
      tags: ['users'],
      summary: 'List factors',
      description: 'List the factors available on the account to be used as a MFA challange.',
      operationId: 'usersListMfaFactors',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/users/:userId/mfa/recovery-codes', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersGetMfaRecoveryCodesParams,
    response: { 200: 'MfaRecoveryCodes' },
    detail: {
      tags: ['users'],
      summary: 'Get MFA recovery codes',
      description:
        'Get recovery codes that can be used as backup for MFA flow by User ID. Before getting codes, they must be generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method.',
      operationId: 'usersGetMfaRecoveryCodes',
      security: [{ Project: [], Key: [] }],
    },
  })
  .put('/users/:userId/mfa/recovery-codes', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdateMfaRecoveryCodesParams,
    response: { 200: 'MfaRecoveryCodes' },
    detail: {
      tags: ['users'],
      summary: 'Update MFA recovery codes (regenerate)',
      description:
        'Regenerate recovery codes that can be used as backup for MFA flow by User ID. Before regenerating codes, they must be first generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method.',
      operationId: 'usersUpdateMfaRecoveryCodes',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/users/:userId/mfa/recovery-codes', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersCreateMfaRecoveryCodesParams,
    response: { 201: 'MfaRecoveryCodes' },
    detail: {
      tags: ['users'],
      summary: 'Create MFA recovery codes',
      description:
        'Generate recovery codes used as backup for MFA flow for User ID. Recovery codes can be used as a MFA verification type in [createMfaChallenge](/docs/references/cloud/client-web/account#createMfaChallenge) method by client SDK.',
      operationId: 'usersCreateMfaRecoveryCodes',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/users/:userId/name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdateNameParams,
    body: UsersModel.usersUpdateNameBody,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Update name',
      description: 'Update the user name by its unique ID.',
      operationId: 'usersUpdateName',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/users/:userId/password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdatePasswordParams,
    body: UsersModel.usersUpdatePasswordBody,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Update password',
      description: 'Update the user password by its unique ID.',
      operationId: 'usersUpdatePassword',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/users/:userId/phone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdatePhoneParams,
    body: UsersModel.usersUpdatePhoneBody,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Update phone',
      description: 'Update the user phone by its unique ID.',
      operationId: 'usersUpdatePhone',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/users/:userId/prefs', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersGetPrefsParams,
    response: { 200: 'Preferences' },
    detail: {
      tags: ['users'],
      summary: 'Get user preferences',
      description: 'Get the user preferences by its unique ID.',
      operationId: 'usersGetPrefs',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/users/:userId/prefs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdatePrefsParams,
    body: UsersModel.usersUpdatePrefsBody,
    response: { 200: 'Preferences' },
    detail: {
      tags: ['users'],
      summary: 'Update user preferences',
      description:
        'Update the user preferences by its unique ID. The object you pass is stored as is, and replaces any previous value. The maximum allowed prefs size is 64kB and throws error if exceeded.',
      operationId: 'usersUpdatePrefs',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/users/:userId/sessions', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersListSessionsParams,
    response: { 200: 'SessionList' },
    detail: {
      tags: ['users'],
      summary: 'List user sessions',
      description: 'Get the user sessions list by its unique ID.',
      operationId: 'usersListSessions',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/users/:userId/sessions', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersCreateSessionParams,
    response: { 201: 'Session' },
    detail: {
      tags: ['users'],
      summary: 'Create session',
      description:
        'Creates a session for a user. Returns an immediately usable session object.\n\nIf you want to generate a token for a custom authentication flow, use the [POST /users/{userId}/tokens](https://appwrite.io/docs/server/users#createToken) endpoint.',
      operationId: 'usersCreateSession',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/users/:userId/sessions', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersDeleteSessionsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Delete user sessions',
      description: "Delete all user's sessions by using the user's unique ID.",
      operationId: 'usersDeleteSessions',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/users/:userId/sessions/:sessionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersDeleteSessionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Delete user session',
      description: 'Delete a user sessions by its unique ID.',
      operationId: 'usersDeleteSession',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/users/:userId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdateStatusParams,
    body: UsersModel.usersUpdateStatusBody,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Update user status',
      description:
        "Update the user status by its unique ID. Use this endpoint as an alternative to deleting a user if you want to keep user's ID reserved.",
      operationId: 'usersUpdateStatus',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/users/:userId/targets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersListTargetsParams,
    query: UsersModel.usersListTargetsQuery,
    response: { 200: 'TargetList' },
    detail: {
      tags: ['users'],
      summary: 'List user targets',
      description: 'List the messaging targets that are associated with a user.',
      operationId: 'usersListTargets',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/users/:userId/targets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersCreateTargetParams,
    body: UsersModel.usersCreateTargetBody,
    response: { 201: 'Target' },
    detail: {
      tags: ['users'],
      summary: 'Create user target',
      description: 'Create a messaging target.',
      operationId: 'usersCreateTarget',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/users/:userId/targets/:targetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersGetTargetParams,
    response: { 200: 'Target' },
    detail: {
      tags: ['users'],
      summary: 'Get user target',
      description: "Get a user's push notification target by ID.",
      operationId: 'usersGetTarget',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/users/:userId/targets/:targetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersDeleteTargetParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Delete user target',
      description: 'Delete a messaging target.',
      operationId: 'usersDeleteTarget',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/users/:userId/targets/:targetId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdateTargetParams,
    body: UsersModel.usersUpdateTargetBody,
    response: { 200: 'Target' },
    detail: {
      tags: ['users'],
      summary: 'Update user target',
      description: 'Update a messaging target.',
      operationId: 'usersUpdateTarget',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/users/:userId/tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersCreateTokenParams,
    body: UsersModel.usersCreateTokenBody,
    response: { 201: 'Token' },
    detail: {
      tags: ['users'],
      summary: 'Create token',
      description:
        'Returns a token with a secret key for creating a session. Use the user ID and secret and submit a request to the [PUT /account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process.\n',
      operationId: 'usersCreateToken',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/users/:userId/verification', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdateEmailVerificationParams,
    body: UsersModel.usersUpdateEmailVerificationBody,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Update email verification',
      description: 'Update the user email verification status by its unique ID.',
      operationId: 'usersUpdateEmailVerification',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/users/:userId/verification/phone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdatePhoneVerificationParams,
    body: UsersModel.usersUpdatePhoneVerificationBody,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Update phone verification',
      description: 'Update the user phone verification status by its unique ID.',
      operationId: 'usersUpdatePhoneVerification',
      security: [{ Project: [], Key: [] }],
    },
  })
