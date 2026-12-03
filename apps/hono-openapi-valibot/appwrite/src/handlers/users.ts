import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UserListSchema,
  SessionListSchema,
  IdentityListSchema,
  LogListSchema,
  MembershipListSchema,
  TargetListSchema,
  UserSchema,
  PreferencesSchema,
  SessionSchema,
  TokenSchema,
  JwtSchema,
  MfaRecoveryCodesSchema,
  MfaFactorsSchema,
  TargetSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      summary: 'List users',
      operationId: 'usersList',
      tags: ['users'],
      description:
        "Get a list of all the project's users. You can use the query params to filter your results.",
      responses: {
        '200': {
          description: 'Users List',
          content: { 'application/json': { schema: resolver(UserListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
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
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      summary: 'Create user',
      operationId: 'usersCreate',
      tags: ['users'],
      description: 'Create a new user.',
      responses: {
        '201': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        email: v.optional(v.pipe(v.string(), v.description('User email.'))),
        phone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description('Plain text user password. Must be at least 8 chars.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/argon2',
    describeRoute({
      summary: 'Create user with Argon2 password',
      operationId: 'usersCreateArgon2User',
      tags: ['users'],
      description:
        'Create a new user. Password provided must be hashed with the [Argon2](https://en.wikipedia.org/wiki/Argon2) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      responses: {
        '201': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(v.string(), v.description('User password hashed using Argon2.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/bcrypt',
    describeRoute({
      summary: 'Create user with bcrypt password',
      operationId: 'usersCreateBcryptUser',
      tags: ['users'],
      description:
        'Create a new user. Password provided must be hashed with the [Bcrypt](https://en.wikipedia.org/wiki/Bcrypt) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      responses: {
        '201': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(v.string(), v.description('User password hashed using Bcrypt.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/identities',
    describeRoute({
      summary: 'List identities',
      operationId: 'usersListIdentities',
      tags: ['users'],
      description: 'Get identities for all users.',
      responses: {
        '200': {
          description: 'Identities List',
          content: { 'application/json': { schema: resolver(IdentityListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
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
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/identities/:identityId',
    describeRoute({
      summary: 'Delete identity',
      operationId: 'usersDeleteIdentity',
      tags: ['users'],
      description: 'Delete an identity by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ identityId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/md5',
    describeRoute({
      summary: 'Create user with MD5 password',
      operationId: 'usersCreateMD5User',
      tags: ['users'],
      description:
        'Create a new user. Password provided must be hashed with the [MD5](https://en.wikipedia.org/wiki/MD5) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      responses: {
        '201': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(v.string(), v.description('User password hashed using MD5.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/phpass',
    describeRoute({
      summary: 'Create user with PHPass password',
      operationId: 'usersCreatePHPassUser',
      tags: ['users'],
      description:
        'Create a new user. Password provided must be hashed with the [PHPass](https://www.openwall.com/phpass/) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      responses: {
        '201': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(v.string(), v.description('User password hashed using PHPass.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/scrypt',
    describeRoute({
      summary: 'Create user with Scrypt password',
      operationId: 'usersCreateScryptUser',
      tags: ['users'],
      description:
        'Create a new user. Password provided must be hashed with the [Scrypt](https://github.com/Tarsnap/scrypt) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      responses: {
        '201': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(v.string(), v.description('User password hashed using Scrypt.')),
        passwordSalt: v.pipe(v.string(), v.description('Optional salt used to hash password.')),
        passwordCpu: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Optional CPU cost used to hash password.'),
        ),
        passwordMemory: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Optional memory cost used to hash password.'),
        ),
        passwordParallel: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Optional parallelization cost used to hash password.'),
        ),
        passwordLength: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Optional hash length used to hash password.'),
        ),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/scrypt-modified',
    describeRoute({
      summary: 'Create user with Scrypt modified password',
      operationId: 'usersCreateScryptModifiedUser',
      tags: ['users'],
      description:
        'Create a new user. Password provided must be hashed with the [Scrypt Modified](https://gist.github.com/Meldiron/eecf84a0225eccb5a378d45bb27462cc) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      responses: {
        '201': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(v.string(), v.description('User password hashed using Scrypt Modified.')),
        passwordSalt: v.pipe(v.string(), v.description('Salt used to hash password.')),
        passwordSaltSeparator: v.pipe(
          v.string(),
          v.description('Salt separator used to hash password.'),
        ),
        passwordSignerKey: v.pipe(v.string(), v.description('Signer key used to hash password.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/sha',
    describeRoute({
      summary: 'Create user with SHA password',
      operationId: 'usersCreateSHAUser',
      tags: ['users'],
      description:
        'Create a new user. Password provided must be hashed with the [SHA](https://en.wikipedia.org/wiki/Secure_Hash_Algorithm) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      responses: {
        '201': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(v.string(), v.description('User password hashed using SHA.')),
        passwordVersion: v.optional(
          v.pipe(
            v.picklist([
              'sha1',
              'sha224',
              'sha256',
              'sha384',
              'sha512/224',
              'sha512/256',
              'sha512',
              'sha3-224',
              'sha3-256',
              'sha3-384',
              'sha3-512',
            ]),
            v.description(
              "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId',
    describeRoute({
      summary: 'Get user',
      operationId: 'usersGet',
      tags: ['users'],
      description: 'Get a user by its unique ID.',
      responses: {
        '200': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId',
    describeRoute({
      summary: 'Delete user',
      operationId: 'usersDelete',
      tags: ['users'],
      description:
        "Delete a user by its unique ID, thereby releasing it's ID. Since ID is released and can be reused, all user-related resources like documents or storage files should be deleted before user deletion. If you want to keep ID reserved, use the [updateStatus](https://appwrite.io/docs/server/users#usersUpdateStatus) endpoint instead.",
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/email',
    describeRoute({
      summary: 'Update email',
      operationId: 'usersUpdateEmail',
      tags: ['users'],
      description: 'Update the user email by its unique ID.',
      responses: {
        '200': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator('json', v.object({ email: v.pipe(v.string(), v.description('User email.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/jwts',
    describeRoute({
      summary: 'Create user JWT',
      operationId: 'usersCreateJWT',
      tags: ['users'],
      description:
        'Use this endpoint to create a JSON Web Token for user by its unique ID. You can use the resulting JWT to authenticate on behalf of the user. The JWT secret will become invalid if the session it uses gets deleted.',
      responses: {
        '201': {
          description: 'JWT',
          content: { 'application/json': { schema: resolver(JwtSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          sessionId: v.pipe(
            v.string(),
            v.description(
              "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
            ),
          ),
          duration: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/labels',
    describeRoute({
      summary: 'Update user labels',
      operationId: 'usersUpdateLabels',
      tags: ['users'],
      description:
        "Update the user labels by its unique ID. \n\nLabels can be used to grant access to resources. While teams are a way for user's to share access to a resource, labels can be defined by the developer to grant access without an invitation. See the [Permissions docs](https://appwrite.io/docs/permissions) for more info.",
      responses: {
        '200': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.object({
        labels: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/logs',
    describeRoute({
      summary: 'List user logs',
      operationId: 'usersListLogs',
      tags: ['users'],
      description: 'Get the user activity logs list by its unique ID.',
      responses: {
        '200': {
          description: 'Logs List',
          content: { 'application/json': { schema: resolver(LogListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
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
  .get(
    '/users/:userId/memberships',
    describeRoute({
      summary: 'List user memberships',
      operationId: 'usersListMemberships',
      tags: ['users'],
      description: 'Get the user membership list by its unique ID.',
      responses: {
        '200': {
          description: 'Memberships List',
          content: { 'application/json': { schema: resolver(MembershipListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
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
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/mfa',
    describeRoute({
      summary: 'Update MFA',
      operationId: 'usersUpdateMfa',
      tags: ['users'],
      description: 'Enable or disable MFA on a user account.',
      responses: {
        '200': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.object({ mfa: v.pipe(v.boolean(), v.description('Enable or disable MFA.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/mfa/authenticators/:type',
    describeRoute({
      summary: 'Delete authenticator',
      operationId: 'usersDeleteMfaAuthenticator',
      tags: ['users'],
      description: 'Delete an authenticator app.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string(), type: v.literal('totp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/mfa/factors',
    describeRoute({
      summary: 'List factors',
      operationId: 'usersListMfaFactors',
      tags: ['users'],
      description: 'List the factors available on the account to be used as a MFA challange.',
      responses: {
        '200': {
          description: 'MFAFactors',
          content: { 'application/json': { schema: resolver(MfaFactorsSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/mfa/recovery-codes',
    describeRoute({
      summary: 'Get MFA recovery codes',
      operationId: 'usersGetMfaRecoveryCodes',
      tags: ['users'],
      description:
        'Get recovery codes that can be used as backup for MFA flow by User ID. Before getting codes, they must be generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method.',
      responses: {
        '200': {
          description: 'MFA Recovery Codes',
          content: { 'application/json': { schema: resolver(MfaRecoveryCodesSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/mfa/recovery-codes',
    describeRoute({
      summary: 'Update MFA recovery codes (regenerate)',
      operationId: 'usersUpdateMfaRecoveryCodes',
      tags: ['users'],
      description:
        'Regenerate recovery codes that can be used as backup for MFA flow by User ID. Before regenerating codes, they must be first generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method.',
      responses: {
        '200': {
          description: 'MFA Recovery Codes',
          content: { 'application/json': { schema: resolver(MfaRecoveryCodesSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/mfa/recovery-codes',
    describeRoute({
      summary: 'Create MFA recovery codes',
      operationId: 'usersCreateMfaRecoveryCodes',
      tags: ['users'],
      description:
        'Generate recovery codes used as backup for MFA flow for User ID. Recovery codes can be used as a MFA verification type in [createMfaChallenge](/docs/references/cloud/client-web/account#createMfaChallenge) method by client SDK.',
      responses: {
        '201': {
          description: 'MFA Recovery Codes',
          content: { 'application/json': { schema: resolver(MfaRecoveryCodesSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/name',
    describeRoute({
      summary: 'Update name',
      operationId: 'usersUpdateName',
      tags: ['users'],
      description: 'Update the user name by its unique ID.',
      responses: {
        '200': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.object({ name: v.pipe(v.string(), v.description('User name. Max length: 128 chars.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/password',
    describeRoute({
      summary: 'Update password',
      operationId: 'usersUpdatePassword',
      tags: ['users'],
      description: 'Update the user password by its unique ID.',
      responses: {
        '200': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.object({
        password: v.pipe(v.string(), v.description('New user password. Must be at least 8 chars.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/phone',
    describeRoute({
      summary: 'Update phone',
      operationId: 'usersUpdatePhone',
      tags: ['users'],
      description: 'Update the user phone by its unique ID.',
      responses: {
        '200': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.object({ number: v.pipe(v.string(), v.description('User phone number.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/prefs',
    describeRoute({
      summary: 'Get user preferences',
      operationId: 'usersGetPrefs',
      tags: ['users'],
      description: 'Get the user preferences by its unique ID.',
      responses: {
        '200': {
          description: 'Preferences',
          content: { 'application/json': { schema: resolver(PreferencesSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/prefs',
    describeRoute({
      summary: 'Update user preferences',
      operationId: 'usersUpdatePrefs',
      tags: ['users'],
      description:
        'Update the user preferences by its unique ID. The object you pass is stored as is, and replaces any previous value. The maximum allowed prefs size is 64kB and throws error if exceeded.',
      responses: {
        '200': {
          description: 'Preferences',
          content: { 'application/json': { schema: resolver(PreferencesSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.object({ prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/sessions',
    describeRoute({
      summary: 'List user sessions',
      operationId: 'usersListSessions',
      tags: ['users'],
      description: 'Get the user sessions list by its unique ID.',
      responses: {
        '200': {
          description: 'Sessions List',
          content: { 'application/json': { schema: resolver(SessionListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/sessions',
    describeRoute({
      summary: 'Create session',
      operationId: 'usersCreateSession',
      tags: ['users'],
      description:
        'Creates a session for a user. Returns an immediately usable session object.\n\nIf you want to generate a token for a custom authentication flow, use the [POST /users/{userId}/tokens](https://appwrite.io/docs/server/users#createToken) endpoint.',
      responses: {
        '201': {
          description: 'Session',
          content: { 'application/json': { schema: resolver(SessionSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/sessions',
    describeRoute({
      summary: 'Delete user sessions',
      operationId: 'usersDeleteSessions',
      tags: ['users'],
      description: "Delete all user's sessions by using the user's unique ID.",
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/sessions/:sessionId',
    describeRoute({
      summary: 'Delete user session',
      operationId: 'usersDeleteSession',
      tags: ['users'],
      description: 'Delete a user sessions by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string(), sessionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/status',
    describeRoute({
      summary: 'Update user status',
      operationId: 'usersUpdateStatus',
      tags: ['users'],
      description:
        "Update the user status by its unique ID. Use this endpoint as an alternative to deleting a user if you want to keep user's ID reserved.",
      responses: {
        '200': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.object({
        status: v.pipe(
          v.boolean(),
          v.description(
            'User Status. To activate the user pass `true` and to block the user pass `false`.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/targets',
    describeRoute({
      summary: 'List user targets',
      operationId: 'usersListTargets',
      tags: ['users'],
      description: 'List the messaging targets that are associated with a user.',
      responses: {
        '200': {
          description: 'Target list',
          content: { 'application/json': { schema: resolver(TargetListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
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
  .post(
    '/users/:userId/targets',
    describeRoute({
      summary: 'Create user target',
      operationId: 'usersCreateTarget',
      tags: ['users'],
      description: 'Create a messaging target.',
      responses: {
        '201': {
          description: 'Target',
          content: { 'application/json': { schema: resolver(TargetSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.object({
        targetId: v.pipe(
          v.string(),
          v.description(
            "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        providerType: v.pipe(
          v.picklist(['email', 'sms', 'push']),
          v.description(
            'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
          ),
        ),
        identifier: v.pipe(
          v.string(),
          v.description('The target identifier (token, email, phone etc.)'),
        ),
        providerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/targets/:targetId',
    describeRoute({
      summary: 'Get user target',
      operationId: 'usersGetTarget',
      tags: ['users'],
      description: "Get a user's push notification target by ID.",
      responses: {
        '200': {
          description: 'Target',
          content: { 'application/json': { schema: resolver(TargetSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string(), targetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/targets/:targetId',
    describeRoute({
      summary: 'Delete user target',
      operationId: 'usersDeleteTarget',
      tags: ['users'],
      description: 'Delete a messaging target.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string(), targetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/targets/:targetId',
    describeRoute({
      summary: 'Update user target',
      operationId: 'usersUpdateTarget',
      tags: ['users'],
      description: 'Update a messaging target.',
      responses: {
        '200': {
          description: 'Target',
          content: { 'application/json': { schema: resolver(TargetSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string(), targetId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          identifier: v.pipe(
            v.string(),
            v.description('The target identifier (token, email, phone etc.)'),
          ),
          providerId: v.pipe(
            v.string(),
            v.description(
              'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/tokens',
    describeRoute({
      summary: 'Create token',
      operationId: 'usersCreateToken',
      tags: ['users'],
      description:
        'Returns a token with a secret key for creating a session. Use the user ID and secret and submit a request to the [PUT /account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process.\n',
      responses: {
        '201': {
          description: 'Token',
          content: { 'application/json': { schema: resolver(TokenSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          length: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Token length in characters. The default length is 6 characters'),
          ),
          expire: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Token expiration period in seconds. The default expiration is 15 minutes.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/verification',
    describeRoute({
      summary: 'Update email verification',
      operationId: 'usersUpdateEmailVerification',
      tags: ['users'],
      description: 'Update the user email verification status by its unique ID.',
      responses: {
        '200': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.object({
        emailVerification: v.pipe(v.boolean(), v.description('User email verification status.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/verification/phone',
    describeRoute({
      summary: 'Update phone verification',
      operationId: 'usersUpdatePhoneVerification',
      tags: ['users'],
      description: 'Update the user phone verification status by its unique ID.',
      responses: {
        '200': {
          description: 'User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.object({
        phoneVerification: v.pipe(v.boolean(), v.description('User phone verification status.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
