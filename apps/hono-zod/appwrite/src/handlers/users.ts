import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .get(
    '/users',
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
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        email: z.string().meta({ description: 'User email.' }).exactOptional(),
        phone: z
          .string()
          .meta({
            description:
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Plain text user password. Must be at least 8 chars.' })
          .exactOptional(),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/argon2',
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
        password: z.string().meta({ description: 'User password hashed using Argon2.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/bcrypt',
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
        password: z.string().meta({ description: 'User password hashed using Bcrypt.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/identities',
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
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/identities/:identityId',
    sValidator('param', z.object({ identityId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/md5',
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
        password: z.string().meta({ description: 'User password hashed using MD5.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/phpass',
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        email: z.string().meta({ description: 'User email.' }),
        password: z.string().meta({ description: 'User password hashed using PHPass.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/scrypt',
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
        password: z.string().meta({ description: 'User password hashed using Scrypt.' }),
        passwordSalt: z.string().meta({ description: 'Optional salt used to hash password.' }),
        passwordCpu: z.int().meta({ description: 'Optional CPU cost used to hash password.' }),
        passwordMemory: z
          .int()
          .meta({ description: 'Optional memory cost used to hash password.' }),
        passwordParallel: z
          .int()
          .meta({ description: 'Optional parallelization cost used to hash password.' }),
        passwordLength: z
          .int()
          .meta({ description: 'Optional hash length used to hash password.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/scrypt-modified',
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
        password: z.string().meta({ description: 'User password hashed using Scrypt Modified.' }),
        passwordSalt: z.string().meta({ description: 'Salt used to hash password.' }),
        passwordSaltSeparator: z
          .string()
          .meta({ description: 'Salt separator used to hash password.' }),
        passwordSignerKey: z.string().meta({ description: 'Signer key used to hash password.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/sha',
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
        password: z.string().meta({ description: 'User password hashed using SHA.' }),
        passwordVersion: z
          .enum([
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
          ])
          .meta({
            description:
              "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
          })
          .exactOptional(),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:userId/email',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('json', z.object({ email: z.string().meta({ description: 'User email.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/jwts',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        sessionId: z
          .string()
          .meta({
            description:
              "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
          })
          .exactOptional(),
        duration: z
          .int()
          .meta({
            description:
              'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/labels',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        labels: z
          .array(z.string())
          .meta({
            description:
              'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/logs',
    sValidator('param', z.object({ userId: z.string() })),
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
  .get(
    '/users/:userId/memberships',
    sValidator('param', z.object({ userId: z.string() })),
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
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/mfa',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({ mfa: z.boolean().meta({ description: 'Enable or disable MFA.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/mfa/authenticators/:type',
    sValidator('param', z.object({ userId: z.string(), type: z.literal('totp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/mfa/factors',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/mfa/recovery-codes',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/mfa/recovery-codes',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/mfa/recovery-codes',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/name',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({ name: z.string().meta({ description: 'User name. Max length: 128 chars.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/password',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        password: z.string().meta({ description: 'New user password. Must be at least 8 chars.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/phone',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({ number: z.string().meta({ description: 'User phone number.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId/prefs', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:userId/prefs',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({ prefs: z.object({}).meta({ description: 'Prefs key-value JSON object.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId/sessions', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/:userId/sessions', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:userId/sessions',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/sessions/:sessionId',
    sValidator('param', z.object({ userId: z.string(), sessionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/status',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        status: z
          .boolean()
          .meta({
            description:
              'User Status. To activate the user pass `true` and to block the user pass `false`.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/targets',
    sValidator('param', z.object({ userId: z.string() })),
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
  .post(
    '/users/:userId/targets',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        targetId: z
          .string()
          .meta({
            description:
              "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        providerType: z
          .enum(['email', 'sms', 'push'])
          .meta({
            description:
              'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
          }),
        identifier: z
          .string()
          .meta({ description: 'The target identifier (token, email, phone etc.)' }),
        providerId: z
          .string()
          .meta({
            description:
              'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/targets/:targetId',
    sValidator('param', z.object({ userId: z.string(), targetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/targets/:targetId',
    sValidator('param', z.object({ userId: z.string(), targetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/targets/:targetId',
    sValidator('param', z.object({ userId: z.string(), targetId: z.string() })),
    sValidator(
      'json',
      z.object({
        identifier: z
          .string()
          .meta({ description: 'The target identifier (token, email, phone etc.)' })
          .exactOptional(),
        providerId: z
          .string()
          .meta({
            description:
              'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/tokens',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        length: z
          .int()
          .meta({ description: 'Token length in characters. The default length is 6 characters' })
          .exactOptional(),
        expire: z
          .int()
          .meta({
            description:
              'Token expiration period in seconds. The default expiration is 15 minutes.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/verification',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        emailVerification: z.boolean().meta({ description: 'User email verification status.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/verification/phone',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        phoneVerification: z.boolean().meta({ description: 'User phone verification status.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
