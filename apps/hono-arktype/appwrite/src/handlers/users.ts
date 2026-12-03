import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        'email?': type('string').describe('User email.'),
        'phone?': type('string').describe(
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        'password?': type('string').describe('Plain text user password. Must be at least 8 chars.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/argon2',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using Argon2.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/bcrypt',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using Bcrypt.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/identities',
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/identities/:identityId',
    sValidator('param', type({ identityId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/md5',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using MD5.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/phpass',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using PHPass.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/scrypt',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using Scrypt.'),
        passwordSalt: type('string').describe('Optional salt used to hash password.'),
        passwordCpu: type('number.integer').describe('Optional CPU cost used to hash password.'),
        passwordMemory: type('number.integer').describe(
          'Optional memory cost used to hash password.',
        ),
        passwordParallel: type('number.integer').describe(
          'Optional parallelization cost used to hash password.',
        ),
        passwordLength: type('number.integer').describe(
          'Optional hash length used to hash password.',
        ),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/scrypt-modified',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using Scrypt Modified.'),
        passwordSalt: type('string').describe('Salt used to hash password.'),
        passwordSaltSeparator: type('string').describe('Salt separator used to hash password.'),
        passwordSignerKey: type('string').describe('Signer key used to hash password.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/sha',
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using SHA.'),
        'passwordVersion?': type(
          "'sha1' | 'sha224' | 'sha256' | 'sha384' | 'sha512/224' | 'sha512/256' | 'sha512' | 'sha3-224' | 'sha3-256' | 'sha3-384' | 'sha3-512'",
        ).describe(
          "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
        ),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:userId/email',
    sValidator('param', type({ userId: 'string' })),
    sValidator('json', type({ email: type('string').describe('User email.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/jwts',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        'sessionId?': type('string').describe(
          "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
        ),
        'duration?': type('number.integer').describe(
          'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/labels',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        labels: type('string[]').describe(
          'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/logs',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/memberships',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/mfa',
    sValidator('param', type({ userId: 'string' })),
    sValidator('json', type({ mfa: type('boolean').describe('Enable or disable MFA.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/mfa/authenticators/:type',
    sValidator('param', type({ userId: 'string', type: "'totp'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId/mfa/factors', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:userId/mfa/recovery-codes',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/mfa/recovery-codes',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/mfa/recovery-codes',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/name',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({ name: type('string').describe('User name. Max length: 128 chars.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/password',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({ password: type('string').describe('New user password. Must be at least 8 chars.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/phone',
    sValidator('param', type({ userId: 'string' })),
    sValidator('json', type({ number: type('string').describe('User phone number.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId/prefs', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:userId/prefs',
    sValidator('param', type({ userId: 'string' })),
    sValidator('json', type({ prefs: type({}).describe('Prefs key-value JSON object.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId/sessions', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/users/:userId/sessions', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:userId/sessions', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:userId/sessions/:sessionId',
    sValidator('param', type({ userId: 'string', sessionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/status',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        status: type('boolean').describe(
          'User Status. To activate the user pass `true` and to block the user pass `false`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/targets',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/targets',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        targetId: type('string').describe(
          "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        providerType: type("'email' | 'sms' | 'push'").describe(
          'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
        ),
        identifier: type('string').describe('The target identifier (token, email, phone etc.)'),
        'providerId?': type('string').describe(
          'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
        ),
        'name?': type('string').describe(
          'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/targets/:targetId',
    sValidator('param', type({ userId: 'string', targetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/targets/:targetId',
    sValidator('param', type({ userId: 'string', targetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/targets/:targetId',
    sValidator('param', type({ userId: 'string', targetId: 'string' })),
    sValidator(
      'json',
      type({
        'identifier?': type('string').describe('The target identifier (token, email, phone etc.)'),
        'providerId?': type('string').describe(
          'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
        ),
        'name?': type('string').describe(
          'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/tokens',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        'length?': type('number.integer').describe(
          'Token length in characters. The default length is 6 characters',
        ),
        'expire?': type('number.integer').describe(
          'Token expiration period in seconds. The default expiration is 15 minutes.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/verification',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({ emailVerification: type('boolean').describe('User email verification status.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/verification/phone',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({ phoneVerification: type('boolean').describe('User phone verification status.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
