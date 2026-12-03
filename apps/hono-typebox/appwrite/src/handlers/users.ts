import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersHandler = new Hono()
  .get(
    '/users',
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        email: Type.Optional(Type.String({ description: 'User email.' })),
        phone: Type.Optional(
          Type.String({
            description:
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          }),
        ),
        password: Type.Optional(
          Type.String({ description: 'Plain text user password. Must be at least 8 chars.' }),
        ),
        name: Type.Optional(Type.String({ description: 'User name. Max length: 128 chars.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/argon2',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        email: Type.String({ description: 'User email.' }),
        password: Type.String({ description: 'User password hashed using Argon2.' }),
        name: Type.Optional(Type.String({ description: 'User name. Max length: 128 chars.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/bcrypt',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        email: Type.String({ description: 'User email.' }),
        password: Type.String({ description: 'User password hashed using Bcrypt.' }),
        name: Type.Optional(Type.String({ description: 'User name. Max length: 128 chars.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/identities',
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/identities/:identityId',
    tbValidator('param', Type.Object({ identityId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/md5',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        email: Type.String({ description: 'User email.' }),
        password: Type.String({ description: 'User password hashed using MD5.' }),
        name: Type.Optional(Type.String({ description: 'User name. Max length: 128 chars.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/phpass',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        email: Type.String({ description: 'User email.' }),
        password: Type.String({ description: 'User password hashed using PHPass.' }),
        name: Type.Optional(Type.String({ description: 'User name. Max length: 128 chars.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/scrypt',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        email: Type.String({ description: 'User email.' }),
        password: Type.String({ description: 'User password hashed using Scrypt.' }),
        passwordSalt: Type.String({ description: 'Optional salt used to hash password.' }),
        passwordCpu: Type.Integer({ description: 'Optional CPU cost used to hash password.' }),
        passwordMemory: Type.Integer({
          description: 'Optional memory cost used to hash password.',
        }),
        passwordParallel: Type.Integer({
          description: 'Optional parallelization cost used to hash password.',
        }),
        passwordLength: Type.Integer({
          description: 'Optional hash length used to hash password.',
        }),
        name: Type.Optional(Type.String({ description: 'User name. Max length: 128 chars.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/scrypt-modified',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        email: Type.String({ description: 'User email.' }),
        password: Type.String({ description: 'User password hashed using Scrypt Modified.' }),
        passwordSalt: Type.String({ description: 'Salt used to hash password.' }),
        passwordSaltSeparator: Type.String({
          description: 'Salt separator used to hash password.',
        }),
        passwordSignerKey: Type.String({ description: 'Signer key used to hash password.' }),
        name: Type.Optional(Type.String({ description: 'User name. Max length: 128 chars.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/sha',
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        email: Type.String({ description: 'User email.' }),
        password: Type.String({ description: 'User password hashed using SHA.' }),
        passwordVersion: Type.Optional(
          Type.Union(
            [
              Type.Literal('sha1'),
              Type.Literal('sha224'),
              Type.Literal('sha256'),
              Type.Literal('sha384'),
              Type.Literal('sha512/224'),
              Type.Literal('sha512/256'),
              Type.Literal('sha512'),
              Type.Literal('sha3-224'),
              Type.Literal('sha3-256'),
              Type.Literal('sha3-384'),
              Type.Literal('sha3-512'),
            ],
            {
              description:
                "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
            },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'User name. Max length: 128 chars.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId', tbValidator('param', Type.Object({ userId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:userId', tbValidator('param', Type.Object({ userId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:userId/email',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('json', Type.Object({ email: Type.String({ description: 'User email.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/jwts',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        sessionId: Type.Optional(
          Type.String({
            description:
              "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
          }),
        ),
        duration: Type.Optional(
          Type.Integer({
            description:
              'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/labels',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        labels: Type.Array(Type.String(), {
          description:
            'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/logs',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/memberships',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/mfa',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ mfa: Type.Boolean({ description: 'Enable or disable MFA.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/mfa/authenticators/:type',
    tbValidator('param', Type.Object({ userId: Type.String(), type: Type.Literal('totp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/mfa/factors',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/mfa/recovery-codes',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/mfa/recovery-codes',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/mfa/recovery-codes',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/name',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ name: Type.String({ description: 'User name. Max length: 128 chars.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/password',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        password: Type.String({ description: 'New user password. Must be at least 8 chars.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/phone',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ number: Type.String({ description: 'User phone number.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/prefs',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/prefs',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ prefs: Type.Object({}, { description: 'Prefs key-value JSON object.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/sessions',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/sessions',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/sessions',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/sessions/:sessionId',
    tbValidator('param', Type.Object({ userId: Type.String(), sessionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/status',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        status: Type.Boolean({
          description:
            'User Status. To activate the user pass `true` and to block the user pass `false`.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/targets',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/targets',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        targetId: Type.String({
          description:
            "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        providerType: Type.Union(
          [Type.Literal('email'), Type.Literal('sms'), Type.Literal('push')],
          {
            description:
              'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
          },
        ),
        identifier: Type.String({
          description: 'The target identifier (token, email, phone etc.)',
        }),
        providerId: Type.Optional(
          Type.String({
            description:
              'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/targets/:targetId',
    tbValidator('param', Type.Object({ userId: Type.String(), targetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/targets/:targetId',
    tbValidator('param', Type.Object({ userId: Type.String(), targetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/targets/:targetId',
    tbValidator('param', Type.Object({ userId: Type.String(), targetId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        identifier: Type.Optional(
          Type.String({ description: 'The target identifier (token, email, phone etc.)' }),
        ),
        providerId: Type.Optional(
          Type.String({
            description:
              'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/tokens',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        length: Type.Optional(
          Type.Integer({
            description: 'Token length in characters. The default length is 6 characters',
          }),
        ),
        expire: Type.Optional(
          Type.Integer({
            description:
              'Token expiration period in seconds. The default expiration is 15 minutes.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/verification',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        emailVerification: Type.Boolean({ description: 'User email verification status.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/verification/phone',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        phoneVerification: Type.Boolean({ description: 'User phone verification status.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
