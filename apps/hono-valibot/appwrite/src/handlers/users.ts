import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono()
  .get(
    '/users',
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
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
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
        password: v.pipe(v.string(), v.description('User password hashed using Argon2.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/bcrypt',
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
        password: v.pipe(v.string(), v.description('User password hashed using Bcrypt.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/identities',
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
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/identities/:identityId',
    sValidator('param', v.object({ identityId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/md5',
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
        password: v.pipe(v.string(), v.description('User password hashed using MD5.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/phpass',
    sValidator(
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
  .get('/users/:userId', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:userId', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:userId/email',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('json', v.object({ email: v.pipe(v.string(), v.description('User email.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/jwts',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ userId: v.string() })),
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
  .get(
    '/users/:userId/memberships',
    sValidator('param', v.object({ userId: v.string() })),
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
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/mfa',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.object({ mfa: v.pipe(v.boolean(), v.description('Enable or disable MFA.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/mfa/authenticators/:type',
    sValidator('param', v.object({ userId: v.string(), type: v.literal('totp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/mfa/factors',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/mfa/recovery-codes',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/mfa/recovery-codes',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/mfa/recovery-codes',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/name',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.object({ name: v.pipe(v.string(), v.description('User name. Max length: 128 chars.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/password',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.object({
        password: v.pipe(v.string(), v.description('New user password. Must be at least 8 chars.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/phone',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.object({ number: v.pipe(v.string(), v.description('User phone number.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId/prefs', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:userId/prefs',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.object({ prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId/sessions', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/:userId/sessions', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:userId/sessions',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/sessions/:sessionId',
    sValidator('param', v.object({ userId: v.string(), sessionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/status',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ userId: v.string() })),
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
  .post(
    '/users/:userId/targets',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ userId: v.string(), targetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/targets/:targetId',
    sValidator('param', v.object({ userId: v.string(), targetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/targets/:targetId',
    sValidator('param', v.object({ userId: v.string(), targetId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.object({
        emailVerification: v.pipe(v.boolean(), v.description('User email verification status.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/verification/phone',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.object({
        phoneVerification: v.pipe(v.boolean(), v.description('User phone verification status.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
