import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const usersHandler = new Hono()
  .get(
    '/users',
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
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'User email.' })),
          phone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Plain text user password. Must be at least 8 chars.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/argon2',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          email: Schema.String.annotate({ description: 'User email.' }),
          password: Schema.String.annotate({ description: 'User password hashed using Argon2.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/bcrypt',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          email: Schema.String.annotate({ description: 'User email.' }),
          password: Schema.String.annotate({ description: 'User password hashed using Bcrypt.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/identities',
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
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/identities/:identityId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ identityId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/md5',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          email: Schema.String.annotate({ description: 'User email.' }),
          password: Schema.String.annotate({ description: 'User password hashed using MD5.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/phpass',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          email: Schema.String.annotate({ description: 'User email.' }),
          password: Schema.String.annotate({ description: 'User password hashed using PHPass.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/scrypt',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          email: Schema.String.annotate({ description: 'User email.' }),
          password: Schema.String.annotate({ description: 'User password hashed using Scrypt.' }),
          passwordSalt: Schema.String.annotate({
            description: 'Optional salt used to hash password.',
          }),
          passwordCpu: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Optional CPU cost used to hash password.',
          }),
          passwordMemory: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Optional memory cost used to hash password.',
          }),
          passwordParallel: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Optional parallelization cost used to hash password.',
          }),
          passwordLength: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Optional hash length used to hash password.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/scrypt-modified',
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
            description: 'User password hashed using Scrypt Modified.',
          }),
          passwordSalt: Schema.String.annotate({ description: 'Salt used to hash password.' }),
          passwordSaltSeparator: Schema.String.annotate({
            description: 'Salt separator used to hash password.',
          }),
          passwordSignerKey: Schema.String.annotate({
            description: 'Signer key used to hash password.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/sha',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          email: Schema.String.annotate({ description: 'User email.' }),
          password: Schema.String.annotate({ description: 'User password hashed using SHA.' }),
          passwordVersion: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String.annotate({ description: 'User email.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/jwts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
            }),
          ),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/labels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labels: Schema.Array(Schema.String).annotate({
            description:
              'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/logs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
  .get(
    '/users/:userId/memberships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/mfa',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mfa: Schema.Boolean.annotate({ description: 'Enable or disable MFA.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/mfa/authenticators/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, type: Schema.Literal('totp') }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/mfa/factors',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/mfa/recovery-codes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/mfa/recovery-codes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/mfa/recovery-codes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
    '/users/:userId/password',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.String.annotate({
            description: 'New user password. Must be at least 8 chars.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/phone',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.String.annotate({ description: 'User phone number.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/prefs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/prefs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
  .get(
    '/users/:userId/sessions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/sessions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/sessions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/sessions/:sessionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, sessionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Boolean.annotate({
            description:
              'User Status. To activate the user pass `true` and to block the user pass `false`.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/targets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
  .post(
    '/users/:userId/targets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          targetId: Schema.String.annotate({
            description:
              "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          providerType: Schema.Literals(['email', 'sms', 'push']).annotate({
            description:
              'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
          }),
          identifier: Schema.String.annotate({
            description: 'The target identifier (token, email, phone etc.)',
          }),
          providerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/targets/:targetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, targetId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/targets/:targetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, targetId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/targets/:targetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, targetId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The target identifier (token, email, phone etc.)',
            }),
          ),
          providerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Token length in characters. The default length is 6 characters',
            }),
          ),
          expire: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Token expiration period in seconds. The default expiration is 15 minutes.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/verification',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emailVerification: Schema.Boolean.annotate({
            description: 'User email verification status.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/verification/phone',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phoneVerification: Schema.Boolean.annotate({
            description: 'User phone verification status.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
