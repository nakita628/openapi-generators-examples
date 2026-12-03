import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const JWKSEd25519PublicKeySchema = Schema.Struct({
  kid: Schema.String,
  alg: Schema.String,
  use: Schema.String,
  kty: Schema.Literal('OKP'),
  crv: Schema.Literal('Ed25519'),
  x: Schema.String,
  x5c: Schema.optionalKey(Schema.Array(Schema.String)),
  x5t: Schema.optionalKey(Schema.String),
  'x5t#S256': Schema.optionalKey(Schema.String),
  x5u: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JWKS.ed25519.PublicKey' })

export type JWKSEd25519PublicKey = Schema.Schema.Type<typeof JWKSEd25519PublicKeySchema>

export const JWKSEcdsaPublicKeySchema = Schema.Struct({
  kid: Schema.String,
  alg: Schema.String,
  use: Schema.String,
  kty: Schema.Literal('EC'),
  crv: Schema.String,
  x: Schema.String,
  y: Schema.String,
  x5c: Schema.optionalKey(Schema.Array(Schema.String)),
  x5t: Schema.optionalKey(Schema.String),
  'x5t#S256': Schema.optionalKey(Schema.String),
  x5u: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JWKS.ecdsa.PublicKey' })

export type JWKSEcdsaPublicKey = Schema.Schema.Type<typeof JWKSEcdsaPublicKeySchema>

export const JWKSRsaPublicKeySchema = Schema.Struct({
  kid: Schema.String,
  alg: Schema.String,
  use: Schema.String,
  kty: Schema.Literal('RSA'),
  n: Schema.String,
  e: Schema.String,
  x5c: Schema.optionalKey(Schema.Array(Schema.String)),
  x5t: Schema.optionalKey(Schema.String),
  'x5t#S256': Schema.optionalKey(Schema.String),
  x5u: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JWKS.rsa.PublicKey' })

export type JWKSRsaPublicKey = Schema.Schema.Type<typeof JWKSRsaPublicKeySchema>

export const JWKSEd25519PrivateKeySchema = Schema.Struct({
  kid: Schema.String,
  alg: Schema.String,
  use: Schema.String,
  kty: Schema.Literal('OKP'),
  crv: Schema.Literal('Ed25519'),
  x: Schema.String,
  d: Schema.String,
  x5c: Schema.optionalKey(Schema.Array(Schema.String)),
  x5t: Schema.optionalKey(Schema.String),
  'x5t#S256': Schema.optionalKey(Schema.String),
  x5u: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JWKS.ed25519.PrivateKey' })

export type JWKSEd25519PrivateKey = Schema.Schema.Type<typeof JWKSEd25519PrivateKeySchema>

export const JWKSEcdsaPrivateKeySchema = Schema.Struct({
  kid: Schema.String,
  alg: Schema.String,
  use: Schema.String,
  kty: Schema.Literal('EC'),
  crv: Schema.String,
  x: Schema.String,
  y: Schema.String,
  d: Schema.String,
  x5c: Schema.optionalKey(Schema.Array(Schema.String)),
  x5t: Schema.optionalKey(Schema.String),
  'x5t#S256': Schema.optionalKey(Schema.String),
  x5u: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JWKS.ecdsa.PrivateKey' })

export type JWKSEcdsaPrivateKey = Schema.Schema.Type<typeof JWKSEcdsaPrivateKeySchema>

export const JWKSRsaPrivateKeySchema = Schema.StructWithRest(
  Schema.Struct({
    kid: Schema.String,
    alg: Schema.String,
    use: Schema.String,
    kty: Schema.Literal('RSA'),
    n: Schema.String,
    e: Schema.String,
    d: Schema.String,
    p: Schema.String,
    q: Schema.String,
    dp: Schema.optionalKey(Schema.String),
    dq: Schema.optionalKey(Schema.String),
    qi: Schema.optionalKey(Schema.String),
    x5c: Schema.optionalKey(Schema.Array(Schema.String)),
    x5t: Schema.optionalKey(Schema.String),
    'x5t#S256': Schema.optionalKey(Schema.String),
    x5u: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['crv'].every((key) => key in input)))
  .annotate({ identifier: 'JWKS.rsa.PrivateKey' })

export type JWKSRsaPrivateKey = Schema.Schema.Type<typeof JWKSRsaPrivateKeySchema>

export const JWKSSymmetricKeySchema = Schema.Struct({
  kid: Schema.String,
  alg: Schema.String,
  use: Schema.String,
  kty: Schema.Literal('oct'),
  k: Schema.String,
  x5c: Schema.optionalKey(Schema.Array(Schema.String)),
  x5t: Schema.optionalKey(Schema.String),
  'x5t#S256': Schema.optionalKey(Schema.String),
  x5u: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JWKS.symmetric.Key' })

export type JWKSSymmetricKey = Schema.Schema.Type<typeof JWKSSymmetricKeySchema>

export const JWKSSchema = Schema.StructWithRest(
  Schema.Struct({
    keys: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          JWKSEd25519PublicKeySchema,
          JWKSEcdsaPublicKeySchema,
          JWKSRsaPublicKeySchema,
          JWKSEd25519PrivateKeySchema,
          JWKSEcdsaPrivateKeySchema,
          JWKSRsaPrivateKeySchema,
          JWKSSymmetricKeySchema,
        ]),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['keys'].includes(key))))
  .annotate({ identifier: 'JWKS' })

export type JWKS = Schema.Schema.Type<typeof JWKSSchema>

export const SessionActivityResponseSchema = Schema.NullOr(
  Schema.Struct({
    object: Schema.String,
    id: Schema.String,
    device_type: Schema.optionalKey(Schema.String),
    is_mobile: Schema.Boolean,
    browser_name: Schema.optionalKey(Schema.String),
    browser_version: Schema.optionalKey(Schema.String),
    ip_address: Schema.optionalKey(Schema.String),
    city: Schema.optionalKey(Schema.String),
    country: Schema.optionalKey(Schema.String),
  }),
).annotate({ identifier: 'SessionActivityResponse' })

export type SessionActivityResponse = Schema.Schema.Type<typeof SessionActivityResponseSchema>

export const SessionTaskSchema = Schema.Struct({ key: Schema.String }).annotate({
  identifier: 'SessionTask',
})

export type SessionTask = Schema.Schema.Type<typeof SessionTaskSchema>

export const SessionSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('session').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: Schema.String,
    user_id: Schema.String,
    client_id: Schema.String,
    actor: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    status: Schema.Literals([
      'active',
      'revoked',
      'ended',
      'expired',
      'removed',
      'abandoned',
      'replaced',
      'pending',
    ]),
    last_active_organization_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_active_at: Schema.Number.check(Schema.isInt()),
    latest_activity: Schema.optionalKey(SessionActivityResponseSchema),
    expire_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp in milliseconds of expiration.\n' }),
    abandon_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp in milliseconds of abandonment.\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
    tasks: Schema.optionalKey(Schema.NullOr(Schema.Array(SessionTaskSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'user_id',
          'client_id',
          'actor',
          'status',
          'last_active_organization_id',
          'last_active_at',
          'latest_activity',
          'expire_at',
          'abandon_at',
          'updated_at',
          'created_at',
          'tasks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Session' })

export type Session = Schema.Schema.Type<typeof SessionSchema>

export const ClientSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('client').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: Schema.String.annotate({
      description: 'String representing the identifier of the session.\n',
    }),
    revoked_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp in milliseconds when this client was revoked.' }),
    ),
    session_ids: Schema.Array(Schema.String),
    sessions: Schema.Array(SessionSchema),
    sign_in_id: Schema.NullOr(Schema.String),
    sign_up_id: Schema.NullOr(Schema.String),
    last_active_session_id: Schema.NullOr(Schema.String).annotate({
      description: 'Last active session_id.\n',
    }),
    last_authentication_strategy: Schema.NullOr(Schema.String).annotate({
      description:
        'The authentication strategy that was last used to authenticate the user on this client.\n',
    }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'revoked_at',
          'session_ids',
          'sessions',
          'sign_in_id',
          'sign_up_id',
          'last_active_session_id',
          'last_authentication_strategy',
          'updated_at',
          'created_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Client' })

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const ClerkErrorSchema = Schema.Struct({
  message: Schema.String,
  long_message: Schema.String,
  code: Schema.String,
  meta: Schema.optionalKey(Schema.Unknown),
}).annotate({ identifier: 'ClerkError' })

export type ClerkError = Schema.Schema.Type<typeof ClerkErrorSchema>

export const ClerkErrorsSchema = Schema.Struct({
  errors: Schema.Array(ClerkErrorSchema),
  meta: Schema.optionalKey(Schema.Unknown),
  clerk_trace_id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ClerkErrors' })

export type ClerkErrors = Schema.Schema.Type<typeof ClerkErrorsSchema>

export const Session2Schema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('session').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: Schema.String,
    user_id: Schema.String,
    client_id: Schema.String,
    actor: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    status: Schema.Literals([
      'active',
      'revoked',
      'ended',
      'expired',
      'removed',
      'abandoned',
      'replaced',
    ]),
    last_active_organization_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_active_at: Schema.Number.check(Schema.isInt()),
    latest_activity: Schema.optionalKey(SessionActivityResponseSchema),
    expire_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp in milliseconds of expiration.\n' }),
    abandon_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp in milliseconds of abandonment.\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'user_id',
          'client_id',
          'actor',
          'status',
          'last_active_organization_id',
          'last_active_at',
          'latest_activity',
          'expire_at',
          'abandon_at',
          'updated_at',
          'created_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Session-2' })

export type Session2 = Schema.Schema.Type<typeof Session2Schema>

export const Client2Schema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('client').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: Schema.String.annotate({
      description: 'String representing the identifier of the session.\n',
    }),
    revoked_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp in milliseconds when this client was revoked.' }),
    ),
    session_ids: Schema.Array(Schema.String),
    sessions: Schema.Array(Session2Schema),
    sign_in_id: Schema.NullOr(Schema.String),
    sign_up_id: Schema.NullOr(Schema.String),
    last_active_session_id: Schema.NullOr(Schema.String).annotate({
      description: 'Last active session_id.\n',
    }),
    last_authentication_strategy: Schema.NullOr(Schema.String).annotate({
      description:
        'The authentication strategy that was last used to authenticate the user on this client.\n',
    }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'revoked_at',
          'session_ids',
          'sessions',
          'sign_in_id',
          'sign_up_id',
          'last_active_session_id',
          'last_authentication_strategy',
          'updated_at',
          'created_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Client-2' })

export type Client2 = Schema.Schema.Type<typeof Client2Schema>

export const VerificationOtpSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.Literal('verification_otp')),
    status: Schema.Literals(['unverified', 'verified', 'failed', 'expired']),
    strategy: Schema.Literals(['phone_code', 'email_code', 'reset_password_email_code']),
    attempts: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    expire_at: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    channel: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The delivery channel of the code (phone codes only).',
      }),
    ),
    verified_at_client: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'status',
          'strategy',
          'attempts',
          'expire_at',
          'channel',
          'verified_at_client',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'verification_otp' })

export type VerificationOtp = Schema.Schema.Type<typeof VerificationOtpSchema>

export const VerificationAdminSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.Literal('verification_admin')),
    status: Schema.Literal('verified'),
    strategy: Schema.Literal('admin'),
    attempts: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    expire_at: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    verified_at_client: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['object', 'status', 'strategy', 'attempts', 'expire_at', 'verified_at_client'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'verification_admin' })

export type VerificationAdmin = Schema.Schema.Type<typeof VerificationAdminSchema>

export const VerificationFromOauthSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.Literal('verification_from_oauth')),
    status: Schema.Literals(['unverified', 'verified']),
    strategy: Schema.String.check(
      Schema.isPattern(/^from_oauth_(?:(?:token_)|(?:custom_))?[a-z]+$/),
    ),
    error: Schema.optionalKey(Schema.NullOr(Schema.Union([ClerkErrorSchema]))),
    expire_at: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    attempts: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    verified_at_client: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'status',
          'strategy',
          'error',
          'expire_at',
          'attempts',
          'verified_at_client',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'verification_from_oauth' })

export type VerificationFromOauth = Schema.Schema.Type<typeof VerificationFromOauthSchema>

export const VerificationTicketSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.Literal('verification_ticket')),
    status: Schema.Literals(['unverified', 'verified', 'expired']),
    strategy: Schema.Literal('ticket'),
    attempts: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    expire_at: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    verified_at_client: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['object', 'status', 'strategy', 'attempts', 'expire_at', 'verified_at_client'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'verification_ticket' })

export type VerificationTicket = Schema.Schema.Type<typeof VerificationTicketSchema>

export const VerificationSamlSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.Literal('verification_saml')),
    status: Schema.Literals(['unverified', 'verified', 'failed', 'expired', 'transferable']),
    strategy: Schema.Literal('saml'),
    external_verification_redirect_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    error: Schema.optionalKey(Schema.NullOr(Schema.Union([ClerkErrorSchema]))),
    expire_at: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    attempts: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    verified_at_client: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'status',
          'strategy',
          'external_verification_redirect_url',
          'error',
          'expire_at',
          'attempts',
          'verified_at_client',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'verification_saml' })

export type VerificationSaml = Schema.Schema.Type<typeof VerificationSamlSchema>

export const VerificationEmailLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.Literal('verification_email_link')),
    status: Schema.Literals(['unverified', 'verified', 'failed', 'expired']),
    strategy: Schema.Literal('email_link'),
    attempts: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    expire_at: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    verified_at_client: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['object', 'status', 'strategy', 'attempts', 'expire_at', 'verified_at_client'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'verification_email_link' })

export type VerificationEmailLink = Schema.Schema.Type<typeof VerificationEmailLinkSchema>

export const VerificationScimSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.Literal('verification_scim')),
    status: Schema.Literal('verified'),
    strategy: Schema.Literal('scim'),
    attempts: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    expire_at: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['object', 'status', 'strategy', 'attempts', 'expire_at'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'verification_scim' })

export type VerificationScim = Schema.Schema.Type<typeof VerificationScimSchema>

export const IdentificationLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.check(Schema.isPattern(/^oauth_[a-z]+$/)),
    id: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'id'].includes(key))),
  )
  .annotate({ identifier: 'IdentificationLink' })

export type IdentificationLink = Schema.Schema.Type<typeof IdentificationLinkSchema>

export const EmailAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    object: Schema.Literal('email_address').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    email_address: Schema.String,
    reserved: Schema.Boolean,
    verification: Schema.NullOr(
      Schema.Union([
        (() => {
          const M0 = VerificationOtpSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_otp') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = VerificationAdminSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_admin') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = VerificationFromOauthSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_from_oauth') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = VerificationTicketSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_ticket') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = VerificationSamlSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_saml') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = VerificationEmailLinkSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_email_link') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = VerificationScimSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_scim') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]),
    ),
    linked_to: Schema.Array(IdentificationLinkSchema),
    matches_sso_connection: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether this email address domain matches an active enterprise connection.\n',
      }),
    ),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'object',
          'email_address',
          'reserved',
          'verification',
          'linked_to',
          'matches_sso_connection',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EmailAddress' })

export type EmailAddress = Schema.Schema.Type<typeof EmailAddressSchema>

export const DeletedObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.String,
    id: Schema.optionalKey(Schema.String),
    slug: Schema.optionalKey(Schema.String),
    deleted: Schema.Boolean,
    external_id: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['object', 'id', 'slug', 'deleted', 'external_id'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DeletedObject' })

export type DeletedObject = Schema.Schema.Type<typeof DeletedObjectSchema>

export const PhoneNumberSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    object: Schema.Literal('phone_number').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    phone_number: Schema.String,
    reserved_for_second_factor: Schema.optionalKey(Schema.Boolean),
    default_second_factor: Schema.optionalKey(Schema.Boolean),
    reserved: Schema.Boolean,
    verification: Schema.NullOr(
      Schema.Union([
        (() => {
          const M0 = VerificationOtpSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_otp') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = VerificationAdminSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_admin') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]),
    ),
    linked_to: Schema.Array(IdentificationLinkSchema),
    backup_codes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'object',
          'phone_number',
          'reserved_for_second_factor',
          'default_second_factor',
          'reserved',
          'verification',
          'linked_to',
          'backup_codes',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PhoneNumber' })

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const TokenSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('token').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    jwt: Schema.String.annotate({
      description: 'String representing the encoded JSON Web Token (JWT) value.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['object', 'jwt'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Token' })

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const CookiesSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('cookies').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    cookies: Schema.Array(Schema.String).annotate({ description: 'Array of cookie directives.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['object', 'cookies'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Cookies' })

export type Cookies = Schema.Schema.Type<typeof CookiesSchema>

export const SessionRefreshSchema = Schema.Union([TokenSchema, CookiesSchema]).annotate({
  identifier: 'SessionRefresh',
})

export type SessionRefresh = Schema.Schema.Type<typeof SessionRefreshSchema>

export const ReverificationSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('reverification').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: Schema.String,
    session_id: Schema.String,
    user_id: Schema.String,
    level: Schema.Literals(['first_factor', 'second_factor', 'multi_factor']).annotate({
      description: 'The level used for the reverification',
    }),
    status: Schema.Literals(['needs_first_factor', 'needs_second_factor', 'complete']),
    first_factor_verified_at: Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'Unix timestamp (ms) of the first factor verification, or null if not verified.\n',
    }),
    second_factor_verified_at: Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'Unix timestamp (ms) of the second factor verification, or null if not verified.\n',
    }),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'session_id',
          'user_id',
          'level',
          'status',
          'first_factor_verified_at',
          'second_factor_verified_at',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A reverification scoped to a session. Returned so a resource server can validate a reverification id received from its client.\n',
  })
  .annotate({ identifier: 'Reverification' })

export type Reverification = Schema.Schema.Type<typeof ReverificationSchema>

export const TemplateSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    object: Schema.optionalKey(
      Schema.Literal('template').annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    ),
    instance_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The ID of the instance to which the template belongs',
      }),
    ),
    resource_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'whether this is a system (default) or user overridden) template',
      }),
    ),
    template_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'whether this is an email or SMS template' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'user-friendly name of the template' }),
    ),
    slug: Schema.optionalKey(
      Schema.String.annotate({ description: 'machine-friendly name of the template' }),
    ),
    position: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'position with the listing of templates',
      }),
    ),
    can_revert: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'whether this template can be reverted to the corresponding system default',
      }),
    ),
    can_delete: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'whether this template can be deleted' }),
    ),
    can_edit_body: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'whether the body of this template can be edited' }),
    ),
    can_toggle: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'whether this template can be enabled or disabled, true only for notification SMS templates',
      }),
    ),
    subject: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'email subject' }),
    ),
    markup: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the editor markup used to generate the body of the template',
      }),
    ),
    body: Schema.optionalKey(
      Schema.String.annotate({ description: 'the template body before variable interpolation' }),
    ),
    available_variables: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'list of variables that are available for use in the template body',
      }),
    ),
    required_variables: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'list of variables that must be contained in the template body',
      }),
    ),
    from_email_name: Schema.optionalKey(Schema.String),
    reply_to_email_name: Schema.optionalKey(Schema.String),
    delivered_by_clerk: Schema.optionalKey(Schema.Boolean),
    enabled: Schema.optionalKey(Schema.Boolean),
    flagged_as_suspicious: Schema.optionalKey(Schema.Boolean),
    updated_at: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Unix timestamp of last update.\n' }),
    ),
    created_at: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Unix timestamp of creation.\n' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'object',
          'instance_id',
          'resource_type',
          'template_type',
          'name',
          'slug',
          'position',
          'can_revert',
          'can_delete',
          'can_edit_body',
          'can_toggle',
          'subject',
          'markup',
          'body',
          'available_variables',
          'required_variables',
          'from_email_name',
          'reply_to_email_name',
          'delivered_by_clerk',
          'enabled',
          'flagged_as_suspicious',
          'updated_at',
          'created_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Template' })

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const VerificationWeb3Schema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.Literal('verification_web3')),
    status: Schema.Literals(['unverified', 'verified', 'failed', 'expired']),
    strategy: Schema.Literals([
      'web3_metamask_signature',
      'web3_base_signature',
      'web3_coinbase_wallet_signature',
      'web3_okx_wallet_signature',
      'web3_solana_signature',
    ]),
    nonce: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    attempts: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    expire_at: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    verified_at_client: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'status',
          'strategy',
          'nonce',
          'message',
          'attempts',
          'expire_at',
          'verified_at_client',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'verification_web3' })

export type VerificationWeb3 = Schema.Schema.Type<typeof VerificationWeb3Schema>

export const Web3WalletSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    object: Schema.Literal('web3_wallet').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    web3_wallet: Schema.String,
    verification: Schema.NullOr(
      Schema.Union([
        (() => {
          const M0 = VerificationWeb3Schema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_web3') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = VerificationAdminSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_admin') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]),
    ),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'object', 'web3_wallet', 'verification', 'created_at', 'updated_at'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Web3Wallet' })

export type Web3Wallet = Schema.Schema.Type<typeof Web3WalletSchema>

export const VerificationPasskeySchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.Literal('verification_passkey')),
    status: Schema.Literal('verified'),
    strategy: Schema.Literal('passkey'),
    nonce: Schema.optionalKey(Schema.Literal('nonce')),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    attempts: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    expire_at: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    verified_at_client: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'status',
          'strategy',
          'nonce',
          'message',
          'attempts',
          'expire_at',
          'verified_at_client',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'verification_passkey' })

export type VerificationPasskey = Schema.Schema.Type<typeof VerificationPasskeySchema>

export const PasskeySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    object: Schema.Literal('passkey').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    name: Schema.String,
    last_used_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of when the passkey was last used.\n' }),
    verification: Schema.NullOr(
      Schema.Union([
        (() => {
          const M0 = VerificationPasskeySchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_passkey') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'object', 'name', 'last_used_at', 'verification'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Passkey' })

export type Passkey = Schema.Schema.Type<typeof PasskeySchema>

export const VerificationOauthSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.Literal('verification_oauth')),
    status: Schema.Literals(['unverified', 'verified', 'failed', 'expired', 'transferable']),
    strategy: Schema.String.check(Schema.isPattern(/^oauth_(?:(?:token_)|(?:custom_))?[a-z]+$/)),
    external_verification_redirect_url: Schema.optionalKey(Schema.String),
    error: Schema.optionalKey(Schema.NullOr(Schema.Union([ClerkErrorSchema]))),
    expire_at: Schema.Number.check(Schema.isInt()),
    attempts: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    verified_at_client: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'status',
          'strategy',
          'external_verification_redirect_url',
          'error',
          'expire_at',
          'attempts',
          'verified_at_client',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'verification_oauth' })

export type VerificationOauth = Schema.Schema.Type<typeof VerificationOauthSchema>

export const VerificationGoogleOneTapSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.Literal('verification_google_one_tap')),
    status: Schema.Literals(['unverified', 'verified']),
    strategy: Schema.Literal('google_one_tap'),
    expire_at: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    attempts: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    verified_at_client: Schema.optionalKey(Schema.NullOr(Schema.String)),
    error: Schema.optionalKey(Schema.NullOr(Schema.Union([ClerkErrorSchema]))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'status',
          'strategy',
          'expire_at',
          'attempts',
          'verified_at_client',
          'error',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'verification_google_one_tap' })

export type VerificationGoogleOneTap = Schema.Schema.Type<typeof VerificationGoogleOneTapSchema>

export const ExternalAccountWithVerificationSchema = Schema.Struct({
  object: Schema.Literals(['external_account', 'facebook_account', 'google_account']).annotate({
    description:
      "String representing the object's type. Objects of the same type share the same value.",
  }),
  id: Schema.String,
  provider: Schema.String,
  identification_id: Schema.String,
  provider_user_id: Schema.String.annotate({
    description: "The unique ID of the user in the external provider's system",
  }),
  approved_scopes: Schema.String,
  email_address: Schema.String,
  email_address_verified: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether the email was verified by the OAuth provider at creation time. null = unknown (pre-migration data or custom OAuth providers), true = provider confirmed email was verified, false = provider confirmed email was NOT verified\n',
    }),
  ),
  first_name: Schema.String,
  last_name: Schema.String,
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Please use `image_url` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  username: Schema.optionalKey(Schema.NullOr(Schema.String)),
  phone_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  public_metadata: Schema.Unknown,
  label: Schema.optionalKey(Schema.NullOr(Schema.String)),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of creation\n' }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of creation\n' }),
  verification: Schema.NullOr(
    Schema.Union([
      (() => {
        const M0 = VerificationOauthSchema
        const M1 = Schema.Struct({ object: Schema.Literal('verification_oauth') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = VerificationGoogleOneTapSchema
        const M1 = Schema.Struct({ object: Schema.Literal('verification_google_one_tap') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]),
  ),
}).annotate({ identifier: 'ExternalAccountWithVerification' })

export type ExternalAccountWithVerification = Schema.Schema.Type<
  typeof ExternalAccountWithVerificationSchema
>

export const SAMLAccountConnectionSchema = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
  identifier: 'SAMLAccountConnection',
})

export type SAMLAccountConnection = Schema.Schema.Type<typeof SAMLAccountConnectionSchema>

export const SAMLAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    object: Schema.Literal('saml_account').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    provider: Schema.String,
    active: Schema.Boolean,
    email_address: Schema.String,
    first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    provider_user_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_authenticated_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp of last authentication.\n' }),
    ),
    public_metadata: Schema.optionalKey(Schema.Unknown),
    verification: Schema.NullOr(
      Schema.Union([
        (() => {
          const M0 = VerificationSamlSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_saml') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = VerificationTicketSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_ticket') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]),
    ),
    saml_connection: Schema.optionalKey(Schema.NullOr(Schema.Union([SAMLAccountConnectionSchema]))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'object',
          'provider',
          'active',
          'email_address',
          'first_name',
          'last_name',
          'provider_user_id',
          'last_authenticated_at',
          'public_metadata',
          'verification',
          'saml_connection',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SAMLAccount' })

export type SAMLAccount = Schema.Schema.Type<typeof SAMLAccountSchema>

export const EnterpriseAccountConnectionSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
]).annotate({ identifier: 'EnterpriseAccountConnection' })

export type EnterpriseAccountConnection = Schema.Schema.Type<
  typeof EnterpriseAccountConnectionSchema
>

export const EnterpriseAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    object: Schema.Literal('enterprise_account').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    protocol: Schema.optionalKey(
      Schema.Literals(['oauth', 'saml']).annotate({
        description: 'The authentication protocol used to sign in.\n',
      }),
    ),
    provider: Schema.String,
    active: Schema.Boolean,
    email_address: Schema.String,
    first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    provider_user_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The unique ID of the user in the external provider's system",
      }),
    ),
    enterprise_connection_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    public_metadata: Schema.optionalKey(Schema.Unknown),
    verification: Schema.NullOr(
      Schema.Union([
        (() => {
          const M0 = VerificationTicketSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_ticket') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = VerificationSamlSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_saml') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = VerificationOauthSchema
          const M1 = Schema.Struct({ object: Schema.Literal('verification_oauth') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]),
    ),
    enterprise_connection: Schema.optionalKey(
      Schema.NullOr(Schema.Union([EnterpriseAccountConnectionSchema])),
    ),
    last_authenticated_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp of last authentication.\n' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'object',
          'protocol',
          'provider',
          'active',
          'email_address',
          'first_name',
          'last_name',
          'provider_user_id',
          'enterprise_connection_id',
          'public_metadata',
          'verification',
          'enterprise_connection',
          'last_authenticated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EnterpriseAccount' })

export type EnterpriseAccount = Schema.Schema.Type<typeof EnterpriseAccountSchema>

export const OrganizationSchema = Schema.Struct({
  object: Schema.Literal('organization'),
  id: Schema.String,
  name: Schema.String,
  slug: Schema.String,
  image_url: Schema.optionalKey(Schema.String),
  has_image: Schema.Boolean,
  members_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  missing_member_with_elevated_permissions: Schema.optionalKey(Schema.Boolean),
  pending_invitations_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  max_allowed_memberships: Schema.Number.check(Schema.isInt()),
  admin_delete_enabled: Schema.Boolean,
  self_serve_sso_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this organization can configure self-serve enterprise SSO.\n',
    }),
  ),
  self_serve_directory_sync_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this organization can configure self-serve Directory Sync (SCIM).\n',
    }),
  ),
  public_metadata: Schema.Unknown,
  private_metadata: Schema.optionalKey(Schema.Unknown),
  created_by: Schema.optionalKey(Schema.String),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of creation.\n' }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of last update.\n' }),
  last_active_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last activity.\n' }),
  ),
  role_set_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) assigned to this organization.\n',
    }),
  ),
}).annotate({ identifier: 'Organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const OrganizationMembershipPublicUserDataSchema = Schema.StructWithRest(
  Schema.Struct({
    user_id: Schema.String,
    first_name: Schema.NullOr(Schema.String),
    last_name: Schema.NullOr(Schema.String),
    profile_image_url: Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    image_url: Schema.String,
    has_image: Schema.Boolean,
    identifier: Schema.optionalKey(Schema.NullOr(Schema.String)),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    banned: Schema.optionalKey(Schema.Boolean),
    deprovisioned: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'user_id',
          'first_name',
          'last_name',
          'profile_image_url',
          'image_url',
          'has_image',
          'identifier',
          'username',
          'banned',
          'deprovisioned',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An organization membership with public user data populated' })
  .annotate({ identifier: 'OrganizationMembershipPublicUserData' })

export type OrganizationMembershipPublicUserData = Schema.Schema.Type<
  typeof OrganizationMembershipPublicUserDataSchema
>

export const OrganizationMembershipSchema = Schema.Struct({
  id: Schema.String,
  object: Schema.Literal('organization_membership').annotate({
    description:
      "String representing the object's type. Objects of the same type share the same value.\n",
  }),
  role: Schema.String,
  role_name: Schema.optionalKey(Schema.String),
  permissions: Schema.Array(Schema.String),
  public_metadata: Schema.Unknown.annotate({
    description:
      'Metadata saved on the organization membership, accessible from both Frontend and Backend APIs',
  }),
  private_metadata: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Metadata saved on the organization membership, accessible only from the Backend API',
    }),
  ),
  organization: OrganizationSchema,
  public_user_data: Schema.optionalKey(OrganizationMembershipPublicUserDataSchema),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of creation.' }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of last update.' }),
})
  .annotate({ description: "A user's membership in an organization" })
  .annotate({ identifier: 'OrganizationMembership' })

export type OrganizationMembership = Schema.Schema.Type<typeof OrganizationMembershipSchema>

export const SCIMUserMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: "The user's resource ID in this directory." }),
    directory_name: Schema.String,
    provider: Schema.String,
    enterprise_connection_id: Schema.NullOr(Schema.String),
    groups: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(Schema.Struct({ id: Schema.String, display_name: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'display_name'].includes(key)),
          ),
        ),
      ).annotate({
        description:
          'Omitted when groups were not loaded; an empty array means no group memberships.',
      }),
    ),
    directory_id: Schema.String.annotate({
      description: 'The ID of the directory the user is provisioned from.\n',
    }),
    directory_enabled: Schema.Boolean.annotate({
      description: 'Whether the directory is currently enabled.\n',
    }),
    external_id: Schema.NullOr(Schema.String).annotate({
      description: "The user's external ID as reported by the directory, if any.\n",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'directory_name',
          'provider',
          'enterprise_connection_id',
          'groups',
          'directory_id',
          'directory_enabled',
          'external_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "Metadata describing a user's linkage to a directory. Included in user responses when directory data is requested, and in directory-triggered user webhooks. Its absence does not necessarily mean the user is not managed by a directory.\n",
  })
  .annotate({ identifier: 'SCIMUserMetadata' })

export type SCIMUserMetadata = Schema.Schema.Type<typeof SCIMUserMetadataSchema>

export const UserSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    object: Schema.Literal('user').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    external_id: Schema.NullOr(Schema.String),
    primary_email_address_id: Schema.NullOr(Schema.String),
    primary_phone_number_id: Schema.NullOr(Schema.String),
    primary_web3_wallet_id: Schema.NullOr(Schema.String),
    username: Schema.NullOr(Schema.String),
    first_name: Schema.NullOr(Schema.String),
    last_name: Schema.NullOr(Schema.String),
    locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timezone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    profile_image_url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
    image_url: Schema.optionalKey(Schema.String),
    has_image: Schema.Boolean,
    public_metadata: Schema.Unknown,
    private_metadata: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    unsafe_metadata: Schema.optionalKey(Schema.Unknown),
    email_addresses: Schema.Array(EmailAddressSchema),
    phone_numbers: Schema.Array(PhoneNumberSchema),
    web3_wallets: Schema.Array(Web3WalletSchema),
    passkeys: Schema.Array(PasskeySchema),
    password_enabled: Schema.Boolean,
    two_factor_enabled: Schema.Boolean,
    totp_enabled: Schema.Boolean,
    backup_code_enabled: Schema.Boolean,
    mfa_enabled_at: Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'Unix timestamp of when MFA was last enabled for this user. It should be noted that this field is not nullified if MFA is disabled.\n',
    }),
    mfa_disabled_at: Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'Unix timestamp of when MFA was last disabled for this user. It should be noted that this field is not nullified if MFA is enabled again.\n',
    }),
    password_last_updated_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: "Unix timestamp of when the user's password was last updated.\n" }),
    ),
    external_accounts: Schema.Array(ExternalAccountWithVerificationSchema),
    saml_accounts: Schema.Array(SAMLAccountSchema),
    enterprise_accounts: Schema.Array(EnterpriseAccountSchema),
    organization_memberships: Schema.optionalKey(Schema.Array(OrganizationMembershipSchema)),
    last_sign_in_at: Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Unix timestamp of last sign-in.\n' }),
    banned: Schema.Boolean.annotate({
      description: 'Flag to denote whether user is banned or not.\n',
    }),
    locked: Schema.Boolean.annotate({
      description:
        'Flag to denote whether user is currently locked, i.e. restricted from signing in or not.\n',
    }),
    deprovisioned: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Flag to denote whether user has been deprovisioned and is restricted from signing in.\n',
      }),
    ),
    lockout_expires_in_seconds: Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'The number of seconds remaining until the lockout period expires for a locked user. A null value for a locked user indicates that lockout never expires.\n',
    }),
    verification_attempts_remaining: Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'The number of verification attempts remaining until the user is locked. Null if account lockout is not enabled. Note: if a user is locked explicitly via the Backend API, they may still have verification attempts remaining.\n',
    }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
    delete_self_enabled: Schema.Boolean.annotate({
      description: 'If enabled, user can delete themselves via FAPI.\n',
    }),
    create_organization_enabled: Schema.Boolean.annotate({
      description: 'If enabled, user can create organizations via FAPI.\n',
    }),
    create_organizations_limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The maximum number of organizations the user can create. 0 means unlimited.\n',
      }),
    ),
    last_active_at: Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description: 'Unix timestamp of the latest session activity, with day precision.\n',
      jsonSchemaExamples: [1700690400000],
    }),
    legal_accepted_at: Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description: 'Unix timestamp of when the user accepted the legal requirements.\n',
      jsonSchemaExamples: [1700690400000],
    }),
    bypass_client_trust: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description: 'When set to `true`, the user will bypass Device Trust checks during sign-in.',
    }),
    directories: Schema.optionalKey(
      Schema.Array(SCIMUserMetadataSchema).annotate({
        description:
          'All loaded directory links. Omitted when links were not loaded; an empty array means the user has no directory links.\n',
      }),
    ),
    directory: Schema.optionalKey(
      SCIMUserMetadataSchema.annotate({
        description: 'The most recently updated directory link. Use directories for all links.',
        jsonSchemaDeprecated: true,
      }),
    ),
    scim: Schema.optionalKey(
      Schema.NullOr(SCIMUserMetadataSchema).annotate({
        description: 'Alias of directory. Use directories for all links.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'object',
          'external_id',
          'primary_email_address_id',
          'primary_phone_number_id',
          'primary_web3_wallet_id',
          'username',
          'first_name',
          'last_name',
          'locale',
          'timezone',
          'profile_image_url',
          'image_url',
          'has_image',
          'public_metadata',
          'private_metadata',
          'unsafe_metadata',
          'email_addresses',
          'phone_numbers',
          'web3_wallets',
          'passkeys',
          'password_enabled',
          'two_factor_enabled',
          'totp_enabled',
          'backup_code_enabled',
          'mfa_enabled_at',
          'mfa_disabled_at',
          'password_last_updated_at',
          'external_accounts',
          'saml_accounts',
          'enterprise_accounts',
          'organization_memberships',
          'last_sign_in_at',
          'banned',
          'locked',
          'deprovisioned',
          'lockout_expires_in_seconds',
          'verification_attempts_remaining',
          'updated_at',
          'created_at',
          'delete_self_enabled',
          'create_organization_enabled',
          'create_organizations_limit',
          'last_active_at',
          'legal_accepted_at',
          'bypass_client_trust',
          'directories',
          'directory',
          'scim',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserCursorPageSchema = Schema.Struct({
  data: Schema.Array(UserSchema),
  cursor: Schema.Struct({
    starting_after: Schema.NullOr(Schema.String).annotate({
      description:
        'Cursor to fetch the next page of results. Pass it back as `starting_after` on the next request. Null on the last page.',
    }),
    ending_before: Schema.NullOr(Schema.String).annotate({
      description:
        'Cursor to fetch the previous page of results. Pass it back as `ending_before` on the next request. Null on the first page.',
    }),
    has_next_page: Schema.Boolean.annotate({
      description: 'Whether more results can be fetched using the `starting_after` cursor.',
    }),
    remaining_count_exact: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of users from the start of this page onward, this page included. Present when `remaining_count` was `exact`, or was a number and there are fewer users than it.',
      }),
    ),
    remaining_count_at_least: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'A lower bound on the number of users from the start of this page onward, this page included. Present when `remaining_count` was a number and the count stopped at it.',
      }),
    ),
  }).annotate({ description: 'Cursor information for pagination.' }),
})
  .annotate({ description: 'A page of users from `GET /v1/users` with `pagination=cursor`.' })
  .annotate({ identifier: 'UserCursorPage' })

export type UserCursorPage = Schema.Schema.Type<typeof UserCursorPageSchema>

export const PasswordHasherSchema = Schema.String.annotate({
  description:
    'The hashing algorithm that was used to generate the password digest.\n\nThe algorithms we support at the moment are [`bcrypt`](https://en.wikipedia.org/wiki/Bcrypt), [`bcrypt_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/), [`md5`](https://en.wikipedia.org/wiki/MD5), `pbkdf2_sha1`, `pbkdf2_sha256`, [`pbkdf2_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/),\n`pbkdf2_sha512`, [`phpass`](https://www.openwall.com/phpass/), `md5_phpass`, [`scrypt_firebase`](https://firebaseopensource.com/projects/firebase/scrypt/),\n[`scrypt_werkzeug`](https://werkzeug.palletsprojects.com/en/3.0.x/utils/#werkzeug.security.generate_password_hash), [`sha256`](https://en.wikipedia.org/wiki/SHA-2),\n[`ldap_ssha`](https://www.openldap.org/faq/data/cache/347.html), the [`argon2`](https://argon2.online/) variants: `argon2i` and `argon2id`, `sha512_symfony`, the SHA-512 variant of the [Symfony](https://symfony.com/doc/current/security/passwords.html) legacy hasher,\nand `pbkdf2_sha512_hex`, a variant of `pbkdf2_sha512` that accepts hex-encoded salt and hash.\n\nEach of the supported hashers expects the incoming digest to be in a particular format. See the [Clerk docs](https://clerk.com/docs/references/backend/user/create-user) for more information.',
}).annotate({ identifier: 'PasswordHasher' })

export type PasswordHasher = Schema.Schema.Type<typeof PasswordHasherSchema>

export const TotalCountSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('total_count').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['object', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TotalCount' })

export type TotalCount = Schema.Schema.Type<typeof TotalCountSchema>

export const CommerceMoneyResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The amount in cents.' }),
    amount_formatted: Schema.String.annotate({
      description: 'The formatted amount as a string (e.g., "$49.99").',
    }),
    currency: Schema.String.annotate({ description: 'The currency code (e.g., "USD").' }),
    currency_symbol: Schema.String.annotate({ description: 'The currency symbol (e.g., "$").' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['amount', 'amount_formatted', 'currency', 'currency_symbol'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommerceMoneyResponse' })

export type CommerceMoneyResponse = Schema.Schema.Type<typeof CommerceMoneyResponseSchema>

export const CommerceSubscriptionCreditResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.NullOr(CommerceMoneyResponseSchema).annotate({ description: 'Credit amount.' }),
    ),
    cycle_remaining_percent: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'Percentage of the billing cycle remaining.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['amount', 'cycle_remaining_percent'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CommerceSubscriptionCreditResponse' })

export type CommerceSubscriptionCreditResponse = Schema.Schema.Type<
  typeof CommerceSubscriptionCreditResponseSchema
>

export const FeatureResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('feature').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Schema.String.annotate({ description: 'Unique identifier for the feature.' }),
    name: Schema.String.annotate({ description: 'The name of the feature.' }),
    description: Schema.String.annotate({ description: 'The description of the feature.' }),
    slug: Schema.String.annotate({ description: 'The URL-friendly slug for the feature.' }),
    avatar_url: Schema.String.annotate({ description: "The URL of the feature's avatar image." }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['object', 'id', 'name', 'description', 'slug', 'avatar_url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FeatureResponse' })

export type FeatureResponse = Schema.Schema.Type<typeof FeatureResponseSchema>

export const CommercePlanSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('commerce_plan').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Schema.String.annotate({ description: 'Unique identifier for the commerce plan.' }),
    name: Schema.String.annotate({ description: 'The name of the commerce plan.' }),
    fee: Schema.NullOr(CommerceMoneyResponseSchema),
    annual_monthly_fee: Schema.NullOr(CommerceMoneyResponseSchema),
    annual_fee: Schema.NullOr(CommerceMoneyResponseSchema),
    amount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The amount in cents for the plan.' }),
    amount_formatted: Schema.String.annotate({
      description: 'The formatted amount as a string (e.g., "$49.99").',
    }),
    annual_monthly_amount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The monthly amount in cents when billed annually.' }),
    annual_monthly_amount_formatted: Schema.String.annotate({
      description: 'The formatted annual monthly amount as a string.',
    }),
    annual_amount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The total annual amount in cents.' }),
    annual_amount_formatted: Schema.String.annotate({
      description: 'The formatted annual amount as a string.',
    }),
    currency_symbol: Schema.String.annotate({ description: 'The currency symbol (e.g., "$").' }),
    currency: Schema.String.annotate({ description: 'The currency code (e.g., "USD").' }),
    description: Schema.String.annotate({ description: 'The description of the commerce plan.' }),
    product_id: Schema.String.annotate({
      description: 'The ID of the product this plan belongs to.',
    }),
    is_default: Schema.Boolean.annotate({ description: 'Whether this is the default plan.' }),
    is_recurring: Schema.Boolean.annotate({ description: 'Whether this is a recurring plan.' }),
    publicly_visible: Schema.Boolean.annotate({
      description: 'Whether this plan is publicly visible.',
    }),
    has_base_fee: Schema.Boolean.annotate({ description: 'Whether this plan has a base fee.' }),
    payer_type: Schema.Array(Schema.String).annotate({
      description: 'The types of payers that can use this plan.',
    }),
    for_payer_type: Schema.String.annotate({
      description: 'The payer type this plan is designed for.',
    }),
    slug: Schema.String.annotate({ description: 'The URL-friendly slug for the plan.' }),
    avatar_url: Schema.String.annotate({ description: "The URL of the plan's avatar image." }),
    period: Schema.optionalKey(
      Schema.String.annotate({ description: 'The billing period for the plan.' }),
    ),
    interval: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The billing interval.' }),
    ),
    features: Schema.Array(FeatureResponseSchema).annotate({
      description: 'The features included in this plan.',
    }),
    free_trial_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether free trial is enabled for this plan.' }),
    ),
    free_trial_days: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Number of free trial days for this plan.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'name',
          'fee',
          'annual_monthly_fee',
          'annual_fee',
          'amount',
          'amount_formatted',
          'annual_monthly_amount',
          'annual_monthly_amount_formatted',
          'annual_amount',
          'annual_amount_formatted',
          'currency_symbol',
          'currency',
          'description',
          'product_id',
          'is_default',
          'is_recurring',
          'publicly_visible',
          'has_base_fee',
          'payer_type',
          'for_payer_type',
          'slug',
          'avatar_url',
          'period',
          'interval',
          'features',
          'free_trial_enabled',
          'free_trial_days',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommercePlan' })

export type CommercePlan = Schema.Schema.Type<typeof CommercePlanSchema>

export const CommercePaymentSourceResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('commerce_source').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Schema.String.annotate({ description: 'Unique identifier for the payment source.' }),
    payer_id: Schema.String.annotate({ description: 'Unique identifier for the payer.' }),
    payment_method: Schema.Literals(['card', 'apple_pay', 'google_pay']).annotate({
      description: 'The payment method type.',
    }),
    is_default: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Whether this is the default payment source for the payer.',
      }),
    ),
    gateway: Schema.String.annotate({ description: 'The payment gateway.' }),
    gateway_external_id: Schema.String.annotate({
      description: 'External ID in the payment gateway.',
    }),
    gateway_external_account_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'External account ID in the payment gateway.',
      }),
    ),
    last4: Schema.String.annotate({
      description: 'Last 4 digits of the card (for card payment sources).',
    }),
    status: Schema.Literals(['active', 'disconnected']).annotate({
      description: 'Status of the payment source.',
    }),
    wallet_type: Schema.String.annotate({ description: 'Type of wallet (if applicable).' }),
    card_type: Schema.String.annotate({ description: 'Type of card (if applicable).' }),
    expiry_year: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Card expiration year (for card payment sources).',
      }),
    ),
    expiry_month: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Card expiration month (for card payment sources).',
      }),
    ),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp (in milliseconds) when the payment source was created.',
      }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp (in milliseconds) when the payment source was last updated.',
      }),
    is_removable: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Whether this payment source can be removed.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'payer_id',
          'payment_method',
          'is_default',
          'gateway',
          'gateway_external_id',
          'gateway_external_account_id',
          'last4',
          'status',
          'wallet_type',
          'card_type',
          'expiry_year',
          'expiry_month',
          'created_at',
          'updated_at',
          'is_removable',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommercePaymentSourceResponse' })

export type CommercePaymentSourceResponse = Schema.Schema.Type<
  typeof CommercePaymentSourceResponseSchema
>

export const CommercePerUnitTotalTierSchema = Schema.StructWithRest(
  Schema.Struct({
    quantity: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Units billed in this tier; null means unlimited.' }),
    ),
    fee_per_block: CommerceMoneyResponseSchema.annotate({
      description: 'Price charged per block in this tier.',
    }),
    total: CommerceMoneyResponseSchema.annotate({ description: 'Total charge for this tier.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['quantity', 'fee_per_block', 'total'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CommercePerUnitTotalTier' })

export type CommercePerUnitTotalTier = Schema.Schema.Type<typeof CommercePerUnitTotalTierSchema>

export const CommercePerUnitTotalSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'Name of the billable unit (for example, `seats`).',
    }),
    block_size: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of units included in each pricing block.' }),
    tiers: Schema.Array(CommercePerUnitTotalTierSchema).annotate({
      description: 'Computed totals for each pricing tier.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'block_size', 'tiers'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CommercePerUnitTotal' })

export type CommercePerUnitTotal = Schema.Schema.Type<typeof CommercePerUnitTotalSchema>

export const CommerceProrationCreditDetailResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: CommerceMoneyResponseSchema,
    cycle_days_remaining: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    cycle_days_total: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    cycle_remaining_percent: Schema.Number,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['amount', 'cycle_days_remaining', 'cycle_days_total', 'cycle_remaining_percent'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'CommerceProrationCreditDetailResponse' })

export type CommerceProrationCreditDetailResponse = Schema.Schema.Type<
  typeof CommerceProrationCreditDetailResponseSchema
>

export const CommercePayerCreditResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    remaining_balance: CommerceMoneyResponseSchema,
    applied_amount: CommerceMoneyResponseSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['remaining_balance', 'applied_amount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CommercePayerCreditResponse' })

export type CommercePayerCreditResponse = Schema.Schema.Type<
  typeof CommercePayerCreditResponseSchema
>

export const CommerceCreditsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    proration: Schema.NullOr(CommerceProrationCreditDetailResponseSchema),
    payer: Schema.NullOr(CommercePayerCreditResponseSchema),
    total: CommerceMoneyResponseSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['proration', 'payer', 'total'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CommerceCreditsResponse' })

export type CommerceCreditsResponse = Schema.Schema.Type<typeof CommerceCreditsResponseSchema>

export const CommerceProrationDiscountResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: CommerceMoneyResponseSchema,
    cycle_days_passed: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    cycle_days_total: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    cycle_passed_percent: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['amount', 'cycle_days_passed', 'cycle_days_total', 'cycle_passed_percent'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommerceProrationDiscountResponse' })

export type CommerceProrationDiscountResponse = Schema.Schema.Type<
  typeof CommerceProrationDiscountResponseSchema
>

export const CommerceDiscountsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    proration: Schema.NullOr(CommerceProrationDiscountResponseSchema),
    total: CommerceMoneyResponseSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['proration', 'total'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CommerceDiscountsResponse' })

export type CommerceDiscountsResponse = Schema.Schema.Type<typeof CommerceDiscountsResponseSchema>

export const CommerceTotalsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    subtotal: CommerceMoneyResponseSchema,
    base_fee: CommerceMoneyResponseSchema,
    tax_total: CommerceMoneyResponseSchema,
    grand_total: CommerceMoneyResponseSchema,
    per_unit_totals: Schema.optionalKey(Schema.Array(CommercePerUnitTotalSchema)),
    credits: Schema.optionalKey(Schema.NullOr(CommerceCreditsResponseSchema)),
    discounts: Schema.optionalKey(Schema.NullOr(CommerceDiscountsResponseSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'subtotal',
          'base_fee',
          'tax_total',
          'grand_total',
          'per_unit_totals',
          'credits',
          'discounts',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommerceTotalsResponse' })

export type CommerceTotalsResponse = Schema.Schema.Type<typeof CommerceTotalsResponseSchema>

export const CommerceSubscriptionItemNextPaymentResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.NullOr(CommerceMoneyResponseSchema).annotate({
        description:
          'Base plan fee for the next payment. Does not include per-unit (e.g. seat) charges; see `totals.grand_total` for the full amount.',
      }),
    ),
    date: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp (in milliseconds) for the next payment date.' }),
    ),
    per_unit_totals: Schema.optionalKey(
      Schema.Array(CommercePerUnitTotalSchema).annotate({
        description: 'Per-unit total breakdown (for example, seats) for the next payment.',
      }),
    ),
    totals: Schema.optionalKey(
      Schema.NullOr(CommerceTotalsResponseSchema).annotate({
        description:
          'Breakdown of the recurring amount that will be billed at renewal (base fee + per-unit charges). Tax and credits are not previewed.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['amount', 'date', 'per_unit_totals', 'totals'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommerceSubscriptionItemNextPaymentResponse' })

export type CommerceSubscriptionItemNextPaymentResponse = Schema.Schema.Type<
  typeof CommerceSubscriptionItemNextPaymentResponseSchema
>

export const CommercePayerResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('commerce_payer').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Schema.String.annotate({ description: 'Unique identifier for the payer.' }),
    instance_id: Schema.String.annotate({
      description: 'Unique identifier for the Clerk instance.',
    }),
    user_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'User ID for user-type payers.' }),
    ),
    first_name: Schema.String.annotate({ description: 'First name of the payer.' }),
    last_name: Schema.String.annotate({ description: 'Last name of the payer.' }),
    email: Schema.String.annotate({ description: 'Email address of the payer.' }),
    organization_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Organization ID for org-type payers.' }),
    ),
    organization_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Organization name for org-type payers.' }),
    ),
    image_url: Schema.String.annotate({ description: "URL of the payer's image/avatar." }),
    credits_balance: Schema.optionalKey(
      CommerceMoneyResponseSchema.annotate({
        description: 'Current credits balance for the payer.',
      }),
    ),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp (in milliseconds) when the payer was created.' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp (in milliseconds) when the payer was last updated.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'instance_id',
          'user_id',
          'first_name',
          'last_name',
          'email',
          'organization_id',
          'organization_name',
          'image_url',
          'credits_balance',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommercePayerResponse' })

export type CommercePayerResponse = Schema.Schema.Type<typeof CommercePayerResponseSchema>

export const CommerceSubscriptionItemSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('commerce_subscription_item').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Schema.String.annotate({ description: 'Unique identifier for the subscription item.' }),
    instance_id: Schema.String.annotate({
      description: 'Unique identifier for the Clerk instance.',
    }),
    status: Schema.Literals([
      'active',
      'ended',
      'past_due',
      'upcoming',
      'incomplete',
      'abandoned',
    ]).annotate({ description: 'Current status of the subscription item.' }),
    credit: Schema.optionalKey(
      Schema.NullOr(CommerceSubscriptionCreditResponseSchema).annotate({
        description: 'Credit information (only available in PaymentAttempt events).',
      }),
    ),
    plan_id: Schema.String.annotate({ description: 'Unique identifier for the associated plan.' }),
    price_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the associated price' }),
    ),
    plan: Schema.NullOr(CommercePlanSchema).annotate({
      description: 'The associated commerce plan.',
    }),
    plan_period: Schema.Literals(['month', 'annual']).annotate({
      description: 'The billing period for this subscription.',
    }),
    payment_source_id: Schema.String.annotate({
      description: 'Unique identifier for the payment source.',
    }),
    payment_source: Schema.optionalKey(
      Schema.NullOr(CommercePaymentSourceResponseSchema).annotate({
        description: 'The payment source associated with this subscription.',
      }),
    ),
    lifetime_paid: Schema.optionalKey(
      Schema.NullOr(CommerceMoneyResponseSchema).annotate({
        description: 'Total amount paid over the lifetime of this subscription.',
      }),
    ),
    amount: Schema.optionalKey(
      Schema.NullOr(CommerceMoneyResponseSchema).annotate({
        description: 'Current amount for this subscription.',
      }),
    ),
    next_invoice: Schema.optionalKey(
      Schema.NullOr(CommerceSubscriptionItemNextPaymentResponseSchema).annotate({
        description: 'Information about the next invoice.',
      }),
    ),
    next_payment: Schema.optionalKey(
      Schema.NullOr(CommerceSubscriptionItemNextPaymentResponseSchema).annotate({
        description: 'Information about the next payment.',
      }),
    ),
    payer_id: Schema.String.annotate({ description: 'Unique identifier for the payer.' }),
    payer: Schema.optionalKey(
      Schema.NullOr(CommercePayerResponseSchema).annotate({
        description: 'The payer associated with this subscription.',
      }),
    ),
    is_free_trial: Schema.Boolean.annotate({
      description: 'Whether this subscription is currently on a free trial.',
    }),
    period_start: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description: 'Unix timestamp (in milliseconds) when the current period started.',
      }),
    ),
    period_end: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp (in milliseconds) when the current period ends.' }),
    ),
    proration_date: Schema.String.annotate({
      description: 'Date used for proration calculations.',
    }),
    canceled_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description: 'Unix timestamp (in milliseconds) when the subscription was canceled.',
      }),
    ),
    past_due_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description: 'Unix timestamp (in milliseconds) when the subscription became past due.',
      }),
    ),
    ended_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp (in milliseconds) when the subscription ended.' }),
    ),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp (in milliseconds) when the subscription was created.',
      }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp (in milliseconds) when the subscription was last updated.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'instance_id',
          'status',
          'credit',
          'plan_id',
          'price_id',
          'plan',
          'plan_period',
          'payment_source_id',
          'payment_source',
          'lifetime_paid',
          'amount',
          'next_invoice',
          'next_payment',
          'payer_id',
          'payer',
          'is_free_trial',
          'period_start',
          'period_end',
          'proration_date',
          'canceled_at',
          'past_due_at',
          'ended_at',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommerceSubscriptionItem' })

export type CommerceSubscriptionItem = Schema.Schema.Type<typeof CommerceSubscriptionItemSchema>

export const CommerceSubscriptionNextPaymentSchema = Schema.StructWithRest(
  Schema.Struct({
    time: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp (milliseconds) of the next payment.' }),
    date: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp (milliseconds) of the next payment date.' }),
    amount: CommerceMoneyResponseSchema.annotate({
      description:
        'Base plan fee for the next payment. Does not include per-unit (e.g. seat) charges; see `totals.grand_total` for the full amount.',
    }),
    per_unit_totals: Schema.optionalKey(
      Schema.Array(CommercePerUnitTotalSchema).annotate({
        description: 'Per-unit total breakdown (for example, seats) for the next payment.',
      }),
    ),
    totals: Schema.optionalKey(
      Schema.NullOr(CommerceTotalsResponseSchema).annotate({
        description:
          'Breakdown of the recurring amount that will be billed at renewal for the earliest upcoming item (base fee + per-unit charges). Tax and credits are not previewed.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['time', 'date', 'amount', 'per_unit_totals', 'totals'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommerceSubscriptionNextPayment' })

export type CommerceSubscriptionNextPayment = Schema.Schema.Type<
  typeof CommerceSubscriptionNextPaymentSchema
>

export const CommerceSubscriptionSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('commerce_subscription').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Schema.String.annotate({ description: 'Unique identifier for the commerce subscription.' }),
    instance_id: Schema.String.annotate({
      description: 'The ID of the instance this subscription belongs to.',
    }),
    status: Schema.Literals([
      'active',
      'past_due',
      'canceled',
      'ended',
      'abandoned',
      'incomplete',
    ]).annotate({ description: 'The current status of the subscription.' }),
    payer_id: Schema.String.annotate({ description: 'The ID of the payer for this subscription.' }),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp (milliseconds) of creation.' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp (milliseconds) of last update.' }),
    active_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description: 'Unix timestamp (milliseconds) when the subscription became active.',
      }),
    ),
    past_due_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description: 'Unix timestamp (milliseconds) when the subscription became past due.',
      }),
    ),
    subscription_items: Schema.Array(CommerceSubscriptionItemSchema).annotate({
      description: 'Array of subscription items in this subscription.',
    }),
    next_payment: Schema.optionalKey(
      Schema.NullOr(CommerceSubscriptionNextPaymentSchema).annotate({
        description: 'Information about the next scheduled payment.',
      }),
    ),
    eligible_for_free_trial: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Whether the payer is eligible for a free trial.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'instance_id',
          'status',
          'payer_id',
          'created_at',
          'updated_at',
          'active_at',
          'past_due_at',
          'subscription_items',
          'next_payment',
          'eligible_for_free_trial',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommerceSubscription' })

export type CommerceSubscription = Schema.Schema.Type<typeof CommerceSubscriptionSchema>

export const CommerceCreditBalanceResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.String.annotate({
      description: 'String representing the object\'s type. Always "commerce_credit_balance".',
    }),
    balance: Schema.NullOr(CommerceMoneyResponseSchema).annotate({
      description: 'The current credit balance. Null when the payer has never had credits.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['object', 'balance'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CommerceCreditBalanceResponse' })

export type CommerceCreditBalanceResponse = Schema.Schema.Type<
  typeof CommerceCreditBalanceResponseSchema
>

export const AdjustCreditBalanceRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The credit amount in cents. Must be greater than zero.' }),
    action: Schema.Literals(['increase', 'decrease']).annotate({
      description: 'Whether to increase or decrease the credit balance.',
    }),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The currency code (e.g. "USD"). Defaults to USD if not provided.',
      }),
    ),
    idempotency_key: Schema.String.annotate({
      description:
        'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
    }),
    note: Schema.optionalKey(
      Schema.String.annotate({ description: 'An optional note to attach to the ledger entry.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['amount', 'action', 'currency', 'idempotency_key', 'note'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdjustCreditBalanceRequest' })

export type AdjustCreditBalanceRequest = Schema.Schema.Type<typeof AdjustCreditBalanceRequestSchema>

export const CommerceCreditLedgerResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.String.annotate({
      description: 'String representing the object\'s type. Always "commerce_credit_ledger".',
    }),
    id: Schema.String.annotate({ description: 'Unique identifier for the ledger entry.' }),
    payer_id: Schema.String.annotate({
      description: 'The ID of the payer whose balance was adjusted.',
    }),
    amount: CommerceMoneyResponseSchema.annotate({
      description:
        'The credit amount with formatting. Positive for increases, negative for decreases.',
    }),
    source_type: Schema.String.annotate({
      description: 'The type of source that originated the adjustment (e.g. "grant").',
    }),
    source_id: Schema.String.annotate({
      description: 'The ID of the source that originated the adjustment.',
    }),
    note: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'An optional note attached to the ledger entry.',
      }),
    ),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the ledger entry was created.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'payer_id',
          'amount',
          'source_type',
          'source_id',
          'note',
          'created_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommerceCreditLedgerResponse' })

export type CommerceCreditLedgerResponse = Schema.Schema.Type<
  typeof CommerceCreditLedgerResponseSchema
>

export const OAuthAccessTokenSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      object: Schema.Literal('oauth_access_token'),
      external_account_id: Schema.String.annotate({ description: 'External account ID' }),
      provider_user_id: Schema.String.annotate({
        description: "The unique ID of the user in the external provider's system",
      }),
      token: Schema.String.annotate({ description: 'The access token' }),
      expires_at: Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp of the access token expiration.' }),
      provider: Schema.String.annotate({ description: 'The ID of the provider' }),
      public_metadata: Schema.Unknown,
      label: Schema.NullOr(Schema.String),
      scopes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'The list of scopes that the token is valid for. Only present for OAuth 2.0 tokens.',
        }),
      ),
      id_token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID token retrieved from the OIDC provider. Only present for OIDC-compliant OAuth 2.0 providers when available.',
        }),
      ),
      token_secret: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token secret. Only present for OAuth 1.0 tokens.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'external_account_id',
          'provider_user_id',
          'token',
          'expires_at',
          'provider',
          'public_metadata',
          'label',
          'scopes',
          'id_token',
          'token_secret',
        ].includes(key),
      ),
    ),
  ),
).annotate({ identifier: 'OAuthAccessToken' })

export type OAuthAccessToken = Schema.Schema.Type<typeof OAuthAccessTokenSchema>

export const OrganizationMembershipsSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(OrganizationMembershipSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of organization memberships\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OrganizationMemberships' })

export type OrganizationMemberships = Schema.Schema.Type<typeof OrganizationMembershipsSchema>

export const OrganizationInvitationPublicUserDataSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      user_id: Schema.String,
      first_name: Schema.NullOr(Schema.String),
      last_name: Schema.NullOr(Schema.String),
      image_url: Schema.String,
      has_image: Schema.Boolean,
      identifier: Schema.String,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['user_id', 'first_name', 'last_name', 'image_url', 'has_image', 'identifier'].includes(
          key,
        ),
      ),
    ),
  ),
)
  .annotate({ description: "An organization inviter's public user data" })
  .annotate({ identifier: 'OrganizationInvitationPublicUserData' })

export type OrganizationInvitationPublicUserData = Schema.Schema.Type<
  typeof OrganizationInvitationPublicUserDataSchema
>

export const OrganizationInvitationPublicOrganizationDataSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    name: Schema.String,
    slug: Schema.String,
    image_url: Schema.optionalKey(Schema.String),
    has_image: Schema.Boolean,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'slug', 'image_url', 'has_image'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OrganizationInvitationPublicOrganizationData' })

export type OrganizationInvitationPublicOrganizationData = Schema.Schema.Type<
  typeof OrganizationInvitationPublicOrganizationDataSchema
>

export const OrganizationInvitationWithPublicOrganizationDataSchema = Schema.Struct({
  ...Schema.Struct({
    object: Schema.optionalKey(
      Schema.Literal('organization_invitation').annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    ),
    id: Schema.optionalKey(Schema.String),
    email_address: Schema.optionalKey(Schema.String),
    role: Schema.optionalKey(Schema.String),
    role_name: Schema.optionalKey(Schema.String),
    organization_id: Schema.optionalKey(Schema.String),
    inviter_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    public_inviter_data: Schema.optionalKey(OrganizationInvitationPublicUserDataSchema),
    status: Schema.optionalKey(Schema.String),
    public_metadata: Schema.optionalKey(Schema.Unknown),
    private_metadata: Schema.optionalKey(Schema.Unknown),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    expires_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp of expiration.' }),
    ),
    created_at: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Unix timestamp of creation.' }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Unix timestamp of last update.' }),
    ),
  }).fields,
  ...Schema.Struct({
    public_organization_data: Schema.optionalKey(
      OrganizationInvitationPublicOrganizationDataSchema,
    ),
  }).fields,
})
  .annotate({ description: 'An organization invitation with public organization data populated' })
  .annotate({ identifier: 'OrganizationInvitationWithPublicOrganizationData' })

export type OrganizationInvitationWithPublicOrganizationData = Schema.Schema.Type<
  typeof OrganizationInvitationWithPublicOrganizationDataSchema
>

export const OrganizationInvitationsWithPublicOrganizationDataSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(OrganizationInvitationWithPublicOrganizationDataSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of organization invitations\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OrganizationInvitationsWithPublicOrganizationData' })

export type OrganizationInvitationsWithPublicOrganizationData = Schema.Schema.Type<
  typeof OrganizationInvitationsWithPublicOrganizationDataSchema
>

export const TrustedDeviceSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('trusted_device').annotate({
      description: "String representing the object's type.",
    }),
    id: Schema.String,
    platform: Schema.Literals(['ios', 'android']),
    app_identifier: Schema.String,
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    algorithm: Schema.Literal('ES256'),
    status: Schema.Literals(['active', 'revoked']),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation in milliseconds.' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of the last update in milliseconds.' }),
    last_used_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp of the last use in milliseconds.' }),
    ),
    revoked_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp of revocation in milliseconds.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'platform',
          'app_identifier',
          'name',
          'algorithm',
          'status',
          'created_at',
          'updated_at',
          'last_used_at',
          'revoked_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TrustedDevice' })

export type TrustedDevice = Schema.Schema.Type<typeof TrustedDeviceSchema>

export const InvitationSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('invitation'),
    id: Schema.String,
    email_address: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ),
    public_metadata: Schema.Unknown,
    revoked: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    status: Schema.Literals(['pending', 'accepted', 'revoked', 'expired']).annotate({
      jsonSchemaExamples: ['pending'],
    }),
    url: Schema.optionalKey(Schema.String),
    expires_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp of expiration.\n' }),
    ),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'email_address',
          'public_metadata',
          'revoked',
          'status',
          'url',
          'expires_at',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Invitation' })

export type Invitation = Schema.Schema.Type<typeof InvitationSchema>

export const AllowlistIdentifierSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(
      Schema.Literal('allowlist_identifier').annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    ),
    id: Schema.optionalKey(Schema.String),
    invitation_id: Schema.optionalKey(Schema.String),
    identifier: Schema.optionalKey(
      Schema.String.annotate({ description: 'An email address or a phone number.\n' }),
    ),
    identifier_type: Schema.optionalKey(
      Schema.Literals(['email_address', 'phone_number', 'web3_wallet']),
    ),
    instance_id: Schema.optionalKey(Schema.String),
    created_at: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Unix timestamp of creation\n' }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Unix timestamp of last update.\n' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'invitation_id',
          'identifier',
          'identifier_type',
          'instance_id',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AllowlistIdentifier' })

export type AllowlistIdentifier = Schema.Schema.Type<typeof AllowlistIdentifierSchema>

export const BlocklistIdentifierSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(
      Schema.Literal('blocklist_identifier').annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    ),
    id: Schema.optionalKey(Schema.String),
    identifier: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An email address, email domain, phone number or web3 wallet.\n',
      }),
    ),
    identifier_type: Schema.optionalKey(
      Schema.Literals(['email_address', 'phone_number', 'web3_wallet']),
    ),
    instance_id: Schema.optionalKey(Schema.String),
    created_at: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Unix timestamp of creation\n' }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Unix timestamp of last update.\n' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'identifier',
          'identifier_type',
          'instance_id',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BlocklistIdentifier' })

export type BlocklistIdentifier = Schema.Schema.Type<typeof BlocklistIdentifierSchema>

export const BlocklistIdentifiersSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(BlocklistIdentifierSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of blocklist identifiers\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BlocklistIdentifiers' })

export type BlocklistIdentifiers = Schema.Schema.Type<typeof BlocklistIdentifiersSchema>

export const ActorTokenSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('actor_token'),
    id: Schema.String,
    status: Schema.Literals(['pending', 'accepted', 'revoked']),
    user_id: Schema.String,
    actor: Schema.Struct({}),
    token: Schema.optionalKey(Schema.String),
    url: Schema.optionalKey(Schema.String),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'status',
          'user_id',
          'actor',
          'token',
          'url',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ActorToken' })

export type ActorToken = Schema.Schema.Type<typeof ActorTokenSchema>

export const CNameTargetSchema = Schema.StructWithRest(
  Schema.Struct({
    host: Schema.String,
    value: Schema.String,
    required: Schema.Boolean.annotate({
      description:
        'Denotes whether this CNAME target is required to be set in order for the domain to be considered deployed.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['host', 'value', 'required'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CNameTarget' })

export type CNameTarget = Schema.Schema.Type<typeof CNameTargetSchema>

export const DNSTargetSchema = Schema.StructWithRest(
  Schema.Struct({
    host: Schema.String,
    value: Schema.String,
    record_type: Schema.Literals(['CNAME', 'TXT']),
    automation_disposition: Schema.optionalKey(
      Schema.Literals(['already_satisfied', 'safe_to_create', 'manual_resolution_required']),
    ),
    required: Schema.Boolean.annotate({
      description:
        'Denotes whether this DNS target is required to be set in order for the domain to be considered deployed.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['host', 'value', 'record_type', 'automation_disposition', 'required'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DNSTarget' })

export type DNSTarget = Schema.Schema.Type<typeof DNSTargetSchema>

export const DomainSchema = Schema.Struct({
  object: Schema.Literal('domain'),
  id: Schema.String,
  name: Schema.String,
  is_satellite: Schema.Boolean,
  frontend_api_url: Schema.String,
  accounts_portal_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Null for satellite domains.\n' }),
  ),
  proxy_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  development_origin: Schema.String,
  cname_targets: Schema.optionalKey(
    Schema.NullOr(Schema.Array(CNameTargetSchema)).annotate({
      description: 'Legacy CNAME-only DNS targets. Prefer `dns_targets` when present.',
    }),
  ),
  dns_targets: Schema.optionalKey(
    Schema.NullOr(Schema.Array(DNSTargetSchema)).annotate({
      description:
        'The complete typed DNS contract. Consumers should use this field instead of merging it with `cname_targets`.\n',
    }),
  ),
}).annotate({ identifier: 'Domain' })

export type Domain = Schema.Schema.Type<typeof DomainSchema>

export const DomainsSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(DomainSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of domains\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Domains' })

export type Domains = Schema.Schema.Type<typeof DomainsSchema>

export const InstanceSchema = Schema.Struct({
  object: Schema.Literal('instance').annotate({
    description:
      "String representing the object's type. Objects of the same type share the same value.",
  }),
  id: Schema.String,
  environment_type: Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
  allowed_origins: Schema.NullOr(Schema.Array(Schema.String)).annotate({
    jsonSchemaExamples: [['http://localhost:3000', 'https://some-domain']],
  }),
  allowed_subdomains: Schema.Array(Schema.String).annotate({
    description:
      "Subdomains of the instance's own domains that may originate requests, when the subdomain allowlist is enabled. Production instances only; always empty on a development instance.",
    jsonSchemaExamples: [['app.example.com', '*.preview.example.com']],
  }),
  subdomain_allowlist_enabled: Schema.Boolean.annotate({
    description:
      "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only; always false on a development instance.",
  }),
  workspace_id: Schema.NullOr(Schema.String).annotate({
    description:
      "The ID of the Clerk workspace that owns the instance's application. It is null when the application has no owner.",
    jsonSchemaExamples: ['org_2abc123def456'],
  }),
  max_allowed_users: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      "The maximum number of users the instance can hold. Creating a user fails with a `user_quota_exceeded` error once the instance's total user count, as returned by `GET /v1/users/count` without filters, reaches this value. It is null when the instance has no user limit.",
    jsonSchemaExamples: [100],
  }),
}).annotate({ identifier: 'Instance' })

export type Instance = Schema.Schema.Type<typeof InstanceSchema>

export const InstanceRestrictionsSchema = Schema.Struct({
  object: Schema.Literal('instance_restrictions').annotate({
    description:
      "String representing the object's type. Objects of the same type share the same value.",
  }),
  allowlist: Schema.Boolean,
  blocklist: Schema.Boolean,
  allowlist_blocklist_disabled_on_sign_in: Schema.Boolean,
  block_email_subaddresses: Schema.Boolean,
  block_disposable_email_domains: Schema.Boolean,
}).annotate({ identifier: 'InstanceRestrictions' })

export type InstanceRestrictions = Schema.Schema.Type<typeof InstanceRestrictionsSchema>

export const InstanceProtectSchema = Schema.Struct({
  object: Schema.Literal('instance_protect'),
  rules_enabled: Schema.Boolean.annotate({
    description:
      'Whether Protect rules are enforced on this instance. False does not mean the instance is outside Protect — by default it is still evaluated in shadow, where rules are scored and recorded but never block.',
  }),
  specter_enabled: Schema.Boolean.annotate({
    description:
      'Whether Device Intelligence is enabled. Managed automatically or by Clerk support.',
    readOnly: true,
  }),
  checks_bypassed: Schema.Boolean.annotate({
    description:
      'Whether the instance has opted out of the Protect prerequisite checks, asserting its setup already meets the requirements.',
  }),
  checks_verified: Schema.Boolean.annotate({
    description:
      "Whether the Protect system has verified the instance's prerequisite checks. Protect rules are gated on checks being verified, bypassed or exempt.",
  }),
  checks_exempt: Schema.Boolean.annotate({
    description:
      'Whether the instance was created into Protect and so was never subject to the prerequisite checks at all.',
  }),
}).annotate({ identifier: 'InstanceProtect' })

export type InstanceProtect = Schema.Schema.Type<typeof InstanceProtectSchema>

export const InstanceCommunicationSchema = Schema.Struct({
  object: Schema.Literal('instance_communication'),
  blocked_country_codes: Schema.Array(Schema.String).annotate({
    description:
      "ISO 3166-1 alpha-2 country codes that are blocked for SMS delivery on this instance. Codes that aren't recognized are silently dropped.",
  }),
})
  .annotate({
    description: 'Per-instance SMS communication settings, including the SMS country blocklist.',
  })
  .annotate({ identifier: 'InstanceCommunication' })

export type InstanceCommunication = Schema.Schema.Type<typeof InstanceCommunicationSchema>

export const OAuthApplicationSettingsSchema = Schema.Struct({
  object: Schema.Literal('oauth_application_settings').annotate({
    description:
      "String representing the object's type. Objects of the same type share the same value.",
  }),
  dynamic_oauth_client_registration: Schema.Boolean.annotate({
    description:
      'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
  }),
  dynamic_client_allowed_scopes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
    }),
  ),
  default_scopes: Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
    description:
      'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Contains built-in keys and custom catalog keys. Null means Clerk-provided defaults. `advertised` does not affect eligibility. An empty input array is stored and returned as null.\n',
  }),
  oauth_jwt_access_tokens: Schema.Boolean.annotate({
    description:
      'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
  }),
  aud_claim_enabled: Schema.Boolean.annotate({
    description:
      'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
  }),
  aud_claim_refresh_backfill_enabled: Schema.Boolean.annotate({
    description:
      'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
  }),
  pkce_required: Schema.Boolean.annotate({
    description:
      'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
  }),
  revoke_oauth_grants_on_session_end: Schema.Boolean.annotate({
    description:
      "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
  }),
  client_id_metadata_documents_advertised: Schema.Boolean.annotate({
    description:
      'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
  }),
  client_id_metadata_documents_only_allow_pre_registered_clients: Schema.Boolean.annotate({
    description:
      'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
  }),
  client_id_metadata_documents_block_implicitly_allowed_clients: Schema.Boolean.annotate({
    description:
      'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
  }),
}).annotate({ identifier: 'OAuthApplicationSettings' })

export type OAuthApplicationSettings = Schema.Schema.Type<typeof OAuthApplicationSettingsSchema>

export const OrganizationSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('organization_settings').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    enabled: Schema.Boolean,
    max_allowed_memberships: Schema.Number.check(Schema.isInt()),
    max_allowed_roles: Schema.Number.check(Schema.isInt()),
    max_role_sets_allowed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_allowed_domains: Schema.Number.check(Schema.isInt()),
    max_allowed_permissions: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'max_allowed_permissions is now a no-op, as permissions are now unlimited',
        jsonSchemaDeprecated: true,
      }),
    ),
    creator_role: Schema.String.annotate({
      description: 'The role key that a user will be assigned after creating an organization.',
    }),
    admin_delete_enabled: Schema.Boolean.annotate({
      description:
        'The default for whether an admin can delete an organization with the Frontend API.',
    }),
    domains_enabled: Schema.Boolean,
    slug_disabled: Schema.optionalKey(Schema.Boolean),
    domains_enrollment_modes: Schema.Array(
      Schema.Literals(['manual_invitation', 'automatic_invitation', 'automatic_suggestion']),
    ),
    domains_default_role: Schema.String.annotate({
      description:
        'The role key that it will be used in order to create an organization invitation or suggestion.',
    }),
    initial_role_set_key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The role set key that it will be used to create new organizations.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'enabled',
          'max_allowed_memberships',
          'max_allowed_roles',
          'max_role_sets_allowed',
          'max_allowed_domains',
          'max_allowed_permissions',
          'creator_role',
          'admin_delete_enabled',
          'domains_enabled',
          'slug_disabled',
          'domains_enrollment_modes',
          'domains_default_role',
          'initial_role_set_key',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OrganizationSettings' })

export type OrganizationSettings = Schema.Schema.Type<typeof OrganizationSettingsSchema>

export const SvixURLSchema = Schema.StructWithRest(Schema.Struct({ svix_url: Schema.String }), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['svix_url'].includes(key))),
  )
  .annotate({ identifier: 'SvixURL' })

export type SvixURL = Schema.Schema.Type<typeof SvixURLSchema>

export const JWTTemplateSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('jwt_template'),
    id: Schema.String,
    name: Schema.String,
    claims: Schema.Struct({}),
    lifetime: Schema.Number.check(Schema.isInt()),
    allowed_clock_skew: Schema.Number.check(Schema.isInt()),
    custom_signing_key: Schema.Boolean,
    signing_algorithm: Schema.String,
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'name',
          'claims',
          'lifetime',
          'allowed_clock_skew',
          'custom_signing_key',
          'signing_algorithm',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'JWTTemplate' })

export type JWTTemplate = Schema.Schema.Type<typeof JWTTemplateSchema>

export const MachineWithoutScopedMachinesSchema = Schema.Struct({
  object: Schema.Literal('machine'),
  id: Schema.String.annotate({ description: 'Unique identifier for the machine.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'The name of the machine.' }),
  instance_id: Schema.String.annotate({
    description: 'The ID of the instance this machine belongs to.',
  }),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of creation.' }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of last update.' }),
  default_token_ttl: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(3600)))
    .annotate({
      description: 'The default time-to-live (TTL) in seconds for tokens created by this machine.',
    }),
}).annotate({ identifier: 'MachineWithoutScopedMachines' })

export type MachineWithoutScopedMachines = Schema.Schema.Type<
  typeof MachineWithoutScopedMachinesSchema
>

export const MachineSchema = (() => {
  const M0 = MachineWithoutScopedMachinesSchema
  const M1 = Schema.Struct({
    scoped_machines: Schema.Array(MachineWithoutScopedMachinesSchema).annotate({
      description: 'Array of machines this machine has access to.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Machine' })

export type Machine = Schema.Schema.Type<typeof MachineSchema>

export const MachineScopeSchema = Schema.Struct({
  object: Schema.Literal('machine_scope'),
  from_machine_id: Schema.String.annotate({
    description: 'The ID of the machine that has access to the target machine.',
  }),
  to_machine_id: Schema.String.annotate({
    description: 'The ID of the machine that is being accessed.',
  }),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of creation.' }),
}).annotate({ identifier: 'MachineScope' })

export type MachineScope = Schema.Schema.Type<typeof MachineScopeSchema>

export const OrganizationsSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(OrganizationSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of organizations\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Organizations' })

export type Organizations = Schema.Schema.Type<typeof OrganizationsSchema>

export const ReassignmentMappingsSchema = Schema.Record(Schema.String, Schema.String)
  .annotate({
    description: 'Mappings from source role keys to destination role keys for role reassignment',
  })
  .annotate({ identifier: 'ReassignmentMappings' })

export type ReassignmentMappings = Schema.Schema.Type<typeof ReassignmentMappingsSchema>

export const OrganizationWithLogoSchema = (() => {
  const M0 = OrganizationSchema
  const M1 = Schema.Struct({
    logo_url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
    image_url: Schema.String,
    has_image: Schema.Boolean,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'OrganizationWithLogo' })

export type OrganizationWithLogo = Schema.Schema.Type<typeof OrganizationWithLogoSchema>

export const OrganizationInvitationSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('organization_invitation').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: Schema.String,
    email_address: Schema.String,
    role: Schema.String,
    role_name: Schema.String,
    organization_id: Schema.optionalKey(Schema.String),
    inviter_id: Schema.NullOr(Schema.String),
    public_inviter_data: OrganizationInvitationPublicUserDataSchema,
    status: Schema.optionalKey(Schema.String),
    public_metadata: Schema.Unknown,
    private_metadata: Schema.optionalKey(Schema.Unknown),
    url: Schema.NullOr(Schema.String),
    expires_at: Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Unix timestamp of expiration.' }),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'email_address',
          'role',
          'role_name',
          'organization_id',
          'inviter_id',
          'public_inviter_data',
          'status',
          'public_metadata',
          'private_metadata',
          'url',
          'expires_at',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An organization invitation' })
  .annotate({ identifier: 'OrganizationInvitation' })

export type OrganizationInvitation = Schema.Schema.Type<typeof OrganizationInvitationSchema>

export const OrganizationInvitationsSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(OrganizationInvitationSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of organization invitations\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OrganizationInvitations' })

export type OrganizationInvitations = Schema.Schema.Type<typeof OrganizationInvitationsSchema>

export const PermissionSchema = Schema.Struct({
  object: Schema.Literal('permission'),
  id: Schema.String,
  name: Schema.String,
  key: Schema.String,
  description: Schema.String,
  type: Schema.String,
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of creation.\n' }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of last update.\n' }),
}).annotate({ identifier: 'Permission' })

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const RoleSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('role'),
    id: Schema.String,
    name: Schema.String,
    key: Schema.String,
    description: Schema.NullOr(Schema.String),
    is_creator_eligible: Schema.Boolean.annotate({
      description: 'Whether this role is eligible to be an organization creator role',
    }),
    permissions: Schema.Array(PermissionSchema),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'name',
          'key',
          'description',
          'is_creator_eligible',
          'permissions',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Role' })

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const RolesSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(RoleSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of roles\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Roles' })

export type Roles = Schema.Schema.Type<typeof RolesSchema>

export const OrganizationDomainVerificationSchema = Schema.Struct({
  status: Schema.String.annotate({
    description:
      'Status of the verification. It can be `unverified`, `verified`, `failed`, or `expired`.',
  }),
  strategy: Schema.String.annotate({
    description: 'Name of the strategy used to verify the domain',
  }),
  attempts: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'How many attempts have been made to verify the domain',
  }),
  expire_at: Schema.NullOr(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({ description: 'Unix timestamp of when the verification will expire' }),
  verified_at: Schema.NullOr(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({
    description:
      'Unix timestamp of when ownership was verified. Only populated on `ownership_verification`; null on `affiliation_verification`.\n',
  }),
})
  .annotate({ description: 'The verification object from an organization domain' })
  .annotate({ identifier: 'OrganizationDomainVerification' })

export type OrganizationDomainVerification = Schema.Schema.Type<
  typeof OrganizationDomainVerificationSchema
>

export const OrganizationDomainSchema = Schema.Struct({
  object: Schema.Literal('organization_domain').annotate({
    description:
      "String representing the object's type. Objects of the same type share the same value. Always `organization_domain`\n",
  }),
  id: Schema.String.annotate({ description: 'Unique identifier for the organization domain' }),
  organization_id: Schema.String.annotate({
    description: 'Unique identifier for the organization',
  }),
  name: Schema.String.annotate({ description: 'Name of the organization domain' }),
  enrollment_mode: Schema.Literals([
    'manual_invitation',
    'automatic_invitation',
    'automatic_suggestion',
    'enterprise_sso',
  ]).annotate({ description: 'Mode of enrollment for the domain' }),
  affiliation_email_address: Schema.NullOr(Schema.String).annotate({
    description: 'Affiliation email address for the domain, if available.',
  }),
  affiliation_verification: Schema.NullOr(OrganizationDomainVerificationSchema).annotate({
    description:
      'Verification details for the user-facing affiliation between the domain and the organization (e.g. affiliation_email_code).\n',
  }),
  ownership_verification: Schema.NullOr(OrganizationDomainVerificationSchema).annotate({
    description:
      'Verification details for the underlying DNS domain ownership proof (TXT challenge or dashboard override). Null until ownership has been attempted.\n',
  }),
  verification: Schema.NullOr(OrganizationDomainVerificationSchema).annotate({
    description:
      'Deprecated alias for `affiliation_verification`. Kept for backward compatibility on the current API version; will be removed in the next API version. Prefer `affiliation_verification`.\n',
    jsonSchemaDeprecated: true,
  }),
  total_pending_invitations: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of pending invitations associated with this domain',
  }),
  total_pending_suggestions: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of pending suggestions associated with this domain',
  }),
  public_organization_data: Schema.optionalKey(
    Schema.NullOr(OrganizationInvitationPublicOrganizationDataSchema).annotate({
      description: 'Public organization data associated with this domain',
    }),
  ),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp when the domain was created' }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of the last update to the domain' }),
})
  .annotate({ description: 'An organization domain' })
  .annotate({ identifier: 'OrganizationDomain' })

export type OrganizationDomain = Schema.Schema.Type<typeof OrganizationDomainSchema>

export const OrganizationDomainsSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(OrganizationDomainSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of organization domains\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OrganizationDomains' })

export type OrganizationDomains = Schema.Schema.Type<typeof OrganizationDomainsSchema>

export const ProxyCheckSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('proxy_check'),
    id: Schema.String,
    domain_id: Schema.String,
    last_run_at: Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Unix timestamp of last run.\n' }),
    proxy_url: Schema.String,
    successful: Schema.Boolean,
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'domain_id',
          'last_run_at',
          'proxy_url',
          'successful',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ProxyCheck' })

export type ProxyCheck = Schema.Schema.Type<typeof ProxyCheckSchema>

export const RedirectURLSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('redirect_url'),
    id: Schema.String,
    url: Schema.String,
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['object', 'id', 'url', 'created_at', 'updated_at'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RedirectURL' })

export type RedirectURL = Schema.Schema.Type<typeof RedirectURLSchema>

export const SignInTokenSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('sign_in_token'),
    id: Schema.String,
    status: Schema.Literals(['pending', 'accepted', 'revoked']),
    user_id: Schema.String,
    token: Schema.optionalKey(Schema.String),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['object', 'id', 'status', 'user_id', 'token', 'url', 'created_at', 'updated_at'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'SignInToken' })

export type SignInToken = Schema.Schema.Type<typeof SignInTokenSchema>

export const SignUpVerificationSchema = Schema.NullOr(
  Schema.Struct({
    next_action: Schema.optionalKey(Schema.Literals(['needs_prepare', 'needs_attempt', ''])),
    supported_strategies: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
).annotate({ identifier: 'SignUpVerification' })

export type SignUpVerification = Schema.Schema.Type<typeof SignUpVerificationSchema>

export const SignUpVerificationsSchema = Schema.StructWithRest(
  Schema.Struct({
    email_address: SignUpVerificationSchema,
    phone_number: SignUpVerificationSchema,
    web3_wallet: SignUpVerificationSchema,
    external_account: Schema.NullOr(Schema.Struct({})),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['email_address', 'phone_number', 'web3_wallet', 'external_account'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SignUpVerifications' })

export type SignUpVerifications = Schema.Schema.Type<typeof SignUpVerificationsSchema>

export const SignUpSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('sign_up_attempt'),
    id: Schema.String,
    status: Schema.Literals(['missing_requirements', 'complete', 'abandoned']),
    required_fields: Schema.Array(Schema.String),
    optional_fields: Schema.Array(Schema.String),
    missing_fields: Schema.Array(Schema.String),
    unverified_fields: Schema.Array(Schema.String),
    verifications: SignUpVerificationsSchema,
    username: Schema.NullOr(Schema.String),
    email_address: Schema.NullOr(Schema.String),
    phone_number: Schema.NullOr(Schema.String),
    web3_wallet: Schema.NullOr(Schema.String),
    password_enabled: Schema.Boolean,
    first_name: Schema.NullOr(Schema.String),
    last_name: Schema.NullOr(Schema.String),
    unsafe_metadata: Schema.optionalKey(Schema.Unknown),
    public_metadata: Schema.optionalKey(Schema.Unknown),
    custom_action: Schema.Boolean,
    external_id: Schema.NullOr(Schema.String),
    created_session_id: Schema.NullOr(Schema.String),
    created_user_id: Schema.NullOr(Schema.String),
    abandon_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp at which the user abandoned the sign up attempt.\n',
        jsonSchemaExamples: [1700690400000],
      }),
    legal_accepted_at: Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description: 'Unix timestamp at which the user accepted the legal requirements.\n',
      jsonSchemaExamples: [1700690400000],
    }),
    timezone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The IANA timezone associated with the sign-up attempt.',
        jsonSchemaExamples: ['America/New_York'],
      }),
    ),
    locale: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The user locale preference for the sign-up specified as a BCP-47 language tag.',
        jsonSchemaExamples: ['en-US'],
      }),
    ),
    external_account: Schema.optionalKey(
      Schema.Struct({}).annotate({ jsonSchemaDeprecated: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'status',
          'required_fields',
          'optional_fields',
          'missing_fields',
          'unverified_fields',
          'verifications',
          'username',
          'email_address',
          'phone_number',
          'web3_wallet',
          'password_enabled',
          'first_name',
          'last_name',
          'unsafe_metadata',
          'public_metadata',
          'custom_action',
          'external_id',
          'created_session_id',
          'created_user_id',
          'abandon_at',
          'legal_accepted_at',
          'timezone',
          'locale',
          'external_account',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SignUp' })

export type SignUp = Schema.Schema.Type<typeof SignUpSchema>

export const OAuthApplicationClientIDMetadataDocumentDetailsSchema = Schema.Struct({
  pre_registered: Schema.Boolean.annotate({
    description:
      "True when the client was pre-registered through the Dashboard or the Backend API. False when Clerk provisioned it on the client's first OAuth flow.\n",
  }),
  status: Schema.Literals(['explicitly_allowed', 'implicitly_allowed', 'blocked']).annotate({
    description:
      'Whether the instance currently admits the client. Pre-registered clients are `explicitly_allowed`. Other clients are `blocked` when the instance blocks implicitly allowed clients, and `implicitly_allowed` otherwise.\n',
  }),
  metadata_status: Schema.Literals(['ok', 'error', 'metadata_unavailable']).annotate({
    description:
      'The outcome of the last metadata document fetch, or `metadata_unavailable` when no fetched document backs the client.\n',
  }),
  metadata_fetched_at: Schema.NullOr(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({
    description: 'Unix timestamp in milliseconds of the last successful metadata document fetch.\n',
  }),
  metadata_error: Schema.NullOr(Schema.String).annotate({
    description:
      'Why the last metadata document fetch failed, when `metadata_status` is `error`.\n',
  }),
})
  .annotate({
    description:
      'The admission and metadata state of a client identified by a Client ID Metadata Document. Null unless `client_id_metadata_document` is true.\n',
  })
  .annotate({ identifier: 'OAuthApplicationClientIDMetadataDocumentDetails' })

export type OAuthApplicationClientIDMetadataDocumentDetails = Schema.Schema.Type<
  typeof OAuthApplicationClientIDMetadataDocumentDetailsSchema
>

export const OAuthApplicationSchema = Schema.Struct({
  object: Schema.Literal('oauth_application'),
  id: Schema.String,
  instance_id: Schema.String,
  name: Schema.String,
  client_id: Schema.String,
  client_uri: Schema.NullOr(Schema.String),
  client_image_url: Schema.NullOr(Schema.String).annotate({
    description:
      "The URL of the application's logo. For a client identified by a Client ID Metadata Document, this is the copy of the document's `logo_uri` that Clerk imports and hosts. Clerk starts the import when the client is registered or first starts an OAuth flow, and this is null until the import finishes.\n",
  }),
  dynamically_registered: Schema.Boolean,
  client_id_metadata_document: Schema.Boolean.annotate({
    description:
      "True when `client_id` is the HTTPS URL of the client's Client ID Metadata Document (CIMD) rather than an identifier Clerk generated. The metadata document defines the client's redirect URIs. Clerk always makes these clients public, with PKCE and the consent screen required.\n",
  }),
  client_id_metadata_document_details: Schema.NullOr(
    OAuthApplicationClientIDMetadataDocumentDetailsSchema,
  ),
  consent_screen_enabled: Schema.Boolean,
  pkce_required: Schema.Boolean,
  audience_uri: Schema.NullOr(Schema.String).annotate({
    description:
      'The active application audience URI, whose registry identity is permanently reserved to this application.',
  }),
  token_exchange_enabled: Schema.Boolean.annotate({
    description:
      'Whether this confidential application accepts token exchanges from its active audience.',
  }),
  device_authorization_grant_enabled: Schema.Boolean,
  public: Schema.Boolean,
  scopes: Schema.String.annotate({
    description:
      'The complete scope ceiling for the OAuth application, as a space-delimited list of built-in and assigned custom scope keys.\n',
  }),
  redirect_uris: Schema.Array(Schema.String),
  callback_url: Schema.String.annotate({
    description: 'Deprecated: Use redirect_uris instead.\n',
    jsonSchemaDeprecated: true,
  }),
  authorize_url: Schema.String,
  token_fetch_url: Schema.String,
  user_info_url: Schema.String,
  discovery_url: Schema.String,
  token_introspection_url: Schema.String,
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of creation.\n' }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of last update.\n' }),
}).annotate({ identifier: 'OAuthApplication' })

export type OAuthApplication = Schema.Schema.Type<typeof OAuthApplicationSchema>

export const OAuthApplicationsSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(OAuthApplicationSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of OAuth applications\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OAuthApplications' })

export type OAuthApplications = Schema.Schema.Type<typeof OAuthApplicationsSchema>

export const OAuthApplicationWithSecretSchema = (() => {
  const M0 = OAuthApplicationSchema
  const M1 = Schema.Struct({
    client_secret: Schema.optionalKey(
      Schema.String.annotate({ description: 'Empty if public client.\n' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'OAuthApplicationWithSecret' })

export type OAuthApplicationWithSecret = Schema.Schema.Type<typeof OAuthApplicationWithSecretSchema>

export const SAMLConnectionAttributeMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    user_id: Schema.String,
    email_address: Schema.String,
    first_name: Schema.String,
    last_name: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['user_id', 'email_address', 'first_name', 'last_name'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SAMLConnectionAttributeMapping' })

export type SAMLConnectionAttributeMapping = Schema.Schema.Type<
  typeof SAMLConnectionAttributeMappingSchema
>

export const SAMLConnectionLoginHintSchema = Schema.StructWithRest(
  Schema.Struct({
    mode: Schema.Literals(['email_address', 'custom_attribute', 'off']).annotate({
      description: 'Controls the login_hint sent to the IdP on SSO sign-in',
    }),
    source: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['mode', 'source'].includes(key)),
    ),
  )
  .annotate({ description: 'Configuration for the login_hint sent to the IdP on SSO sign-in' })
  .annotate({ identifier: 'SAMLConnectionLoginHint' })

export type SAMLConnectionLoginHint = Schema.Schema.Type<typeof SAMLConnectionLoginHintSchema>

export const SAMLConnectionSchema = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
  identifier: 'SAMLConnection',
})

export type SAMLConnection = Schema.Schema.Type<typeof SAMLConnectionSchema>

export const SAMLConnectionsSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(SAMLConnectionSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of SAML Connections\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SAMLConnections' })

export type SAMLConnections = Schema.Schema.Type<typeof SAMLConnectionsSchema>

export const EnterpriseConnectionSchema = Schema.Struct({
  object: Schema.Literal('enterprise_connection'),
  id: Schema.String.annotate({ description: 'The enterprise connection ID' }),
  name: Schema.String.annotate({ description: 'The display name of the connection' }),
  provider: Schema.String,
  logo_public_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  active: Schema.Boolean.annotate({ description: 'Whether the enterprise connection is active' }),
  domains: Schema.Array(Schema.String).annotate({
    description: 'Domains associated with the enterprise connection',
  }),
  organization_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Organization ID when the connection is linked to an organization',
    }),
  ),
  sync_user_attributes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Controls whether to update the user's attributes on each sign-in",
    }),
  ),
  disable_additional_identifications: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, users cannot add additional identifications when using this connection',
    }),
  ),
  allow_organization_account_linking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this connection supports account linking via organization membership',
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Display name for the custom attribute' }),
          key: Schema.String.annotate({
            description:
              "Key used to store the attribute in the user's public/private/unsafe metadata",
          }),
          sso_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to extract the attribute value from SSO claims (SAML assertions or OIDC claims)',
            }),
          ),
          scim_path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GJSON path to extract the attribute value from SCIM user resources',
            }),
          ),
          directory_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'GJSON path to extract the attribute value from directory sync user resources. Same value as `scim_path`.',
            }),
          ),
          multi_valued: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['name', 'key', 'sso_path', 'scim_path', 'directory_path', 'multi_valued'].includes(
              key,
            ),
          ),
        ),
      ),
    ).annotate({
      description:
        "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning",
    }),
  ),
  saml_connection: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ description: 'SAML connection ID' })),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'SAML connection display name' }),
        ),
        idp_entity_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'IdP entity ID (optional, when connection details are loaded)',
          }),
        ),
        idp_sso_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'IdP SSO URL (optional, when connection details are loaded)',
          }),
        ),
        idp_certificate: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Primary IdP X.509 signing certificate (optional, when connection details are loaded)',
          }),
        ),
        idp_certificate_issued_at: Schema.optionalKey(
          Schema.NullOr(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).annotate({
            description:
              "Unix timestamp (milliseconds) of the primary certificate's X.509 NotBefore",
          }),
        ),
        idp_certificate_expires_at: Schema.optionalKey(
          Schema.NullOr(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).annotate({
            description:
              "Unix timestamp (milliseconds) of the primary certificate's X.509 NotAfter",
          }),
        ),
        idp_certificates: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              certificate: Schema.String.annotate({
                description: 'The X.509 certificate, base64 DER without PEM armor',
              }),
              issued_at: Schema.NullOr(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ).annotate({ description: 'Unix timestamp (milliseconds) of the X.509 NotBefore' }),
              expires_at: Schema.NullOr(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ).annotate({ description: 'Unix timestamp (milliseconds) of the X.509 NotAfter' }),
            }),
          ).annotate({
            description:
              'Every IdP signing certificate the connection trusts, primary first. A SAML response verifies against any of them.\n',
          }),
        ),
        idp_metadata_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'IdP metadata URL (optional, when connection details are loaded)',
          }),
        ),
        acs_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Assertion Consumer Service URL' }),
        ),
        sp_entity_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Service Provider entity ID' }),
        ),
        sp_metadata_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Service Provider metadata URL' }),
        ),
        active: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the SAML connection is active' }),
        ),
        allow_idp_initiated: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether IdP-initiated SSO is allowed' }),
        ),
        allow_subdomains: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether subdomains are allowed for domain matching',
          }),
        ),
        force_authn: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether to force re-authentication' }),
        ),
        login_hint: Schema.optionalKey(
          Schema.Struct({
            mode: Schema.Literals(['email_address', 'custom_attribute', 'off']).annotate({
              description: 'Controls the login_hint sent to the IdP on SSO sign-in',
            }),
            source: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
              }),
            ),
          }).annotate({
            description: 'Configuration for the login_hint sent to the IdP on SSO sign-in',
          }),
        ),
      }),
    ).annotate({ description: 'Present when the enterprise connection uses SAML' }),
  ),
  oauth_config: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth config ID' })),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Custom OIDC provider display name' }),
        ),
        provider_key: Schema.optionalKey(
          Schema.String.annotate({
            description: 'OAuth provider key (e.g. oidc_custom, oidc_ghe_*, oidc_gitlab_ent_*)',
          }),
        ),
        client_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'OAuth client ID' }),
        ),
        discovery_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'OIDC discovery URL' }),
        ),
        auth_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'OAuth authorization endpoint URL (present when configured or resolved from discovery)',
          }),
        ),
        token_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'OAuth token endpoint URL (present when configured or resolved from discovery)',
          }),
        ),
        user_info_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'OIDC userinfo endpoint URL (present when configured or resolved from discovery)',
          }),
        ),
        requires_pkce: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether PKCE is required for this OAuth client',
          }),
        ),
        logo_public_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Logo URL for the provider' }),
        ),
        created_at: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Unix timestamp in milliseconds when the config was created',
            }),
        ),
        updated_at: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Unix timestamp in milliseconds when the config was last updated',
            }),
        ),
      }),
    ).annotate({ description: 'Present when the enterprise connection uses OIDC or EASIE' }),
  ),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp in milliseconds when the connection was created' }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Unix timestamp in milliseconds when the connection was last updated',
    }),
}).annotate({ identifier: 'EnterpriseConnection' })

export type EnterpriseConnection = Schema.Schema.Type<typeof EnterpriseConnectionSchema>

export const EnterpriseConnectionsSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(EnterpriseConnectionSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of enterprise connections' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EnterpriseConnections' })

export type EnterpriseConnections = Schema.Schema.Type<typeof EnterpriseConnectionsSchema>

export const EnterpriseConnectionTestRunSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The test run ID' }),
    status: Schema.Literals(['pending', 'success', 'failed']).annotate({
      description: 'The status of the test run',
    }),
    connection_type: Schema.Literals(['saml', 'oauth']).annotate({
      description: 'The type of enterprise connection the test run was performed against',
    }),
    parsed_user_info: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            email_address: Schema.optionalKey(Schema.String),
            first_name: Schema.optionalKey(Schema.String),
            last_name: Schema.optionalKey(Schema.String),
            user_id: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['email_address', 'first_name', 'last_name', 'user_id'].includes(key),
            ),
          ),
        ),
      ).annotate({ description: 'The user information parsed from the IdP response' }),
    ),
    logs: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            level: Schema.String,
            code: Schema.optionalKey(Schema.String),
            short_message: Schema.optionalKey(Schema.String),
            message: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['level', 'code', 'short_message', 'message'].includes(key),
            ),
          ),
        ),
      ).annotate({ description: 'Log entries captured during the test run' }),
    ),
    saml: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            saml_request: Schema.optionalKey(Schema.String),
            saml_response: Schema.optionalKey(Schema.String),
            relay_state: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['saml_request', 'saml_response', 'relay_state'].includes(key),
            ),
          ),
        ),
      ).annotate({ description: 'SAML-specific metadata, present for SAML connections' }),
    ),
    oauth: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            id_token: Schema.optionalKey(Schema.String),
            access_token: Schema.optionalKey(Schema.String),
            user_info: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id_token', 'access_token', 'user_info'].includes(key),
            ),
          ),
        ),
      ).annotate({ description: 'OAuth-specific metadata, present for OIDC connections' }),
    ),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp in milliseconds when the test run was created' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'status',
          'connection_type',
          'parsed_user_info',
          'logs',
          'saml',
          'oauth',
          'created_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EnterpriseConnectionTestRun' })

export type EnterpriseConnectionTestRun = Schema.Schema.Type<
  typeof EnterpriseConnectionTestRunSchema
>

export const EnterpriseConnectionTestRunsSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(EnterpriseConnectionTestRunSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of test runs' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EnterpriseConnectionTestRuns' })

export type EnterpriseConnectionTestRuns = Schema.Schema.Type<
  typeof EnterpriseConnectionTestRunsSchema
>

export const EnterpriseConnectionTestRunResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.String.annotate({
      description: 'A short-lived URL that can be used to initiate the test run flow',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))
  .annotate({ identifier: 'EnterpriseConnectionTestRunResponse' })

export type EnterpriseConnectionTestRunResponse = Schema.Schema.Type<
  typeof EnterpriseConnectionTestRunResponseSchema
>

export const TestingTokenSchema = Schema.Struct({
  object: Schema.Literal('testing_token'),
  token: Schema.String.annotate({
    description:
      'The actual token. This value is meant to be passed in the `__clerk_testing_token` query parameter with requests to the Frontend API.',
    jsonSchemaExamples: ['1713877200-c_2J2MvPu9PnXcuhbPZNao0LOXqK9A7YrnBn0HmIWxy'],
  }),
  expires_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: "Unix timestamp of the token's expiration time.\n",
      jsonSchemaExamples: [1713880800],
    }),
}).annotate({ identifier: 'TestingToken' })

export type TestingToken = Schema.Schema.Type<typeof TestingTokenSchema>

export const WaitlistEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('waitlist_entry'),
    id: Schema.String,
    email_address: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ),
    status: Schema.Literals(['pending', 'invited', 'rejected', 'completed']).annotate({
      jsonSchemaExamples: ['pending'],
    }),
    is_locked: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the waitlist entry is locked. Locked entries are being processed in a batch action and are unavailable for other actions.\n',
      }),
    ),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last update.\n' }),
    invitation: Schema.optionalKey(Schema.NullOr(InvitationSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'email_address',
          'status',
          'is_locked',
          'created_at',
          'updated_at',
          'invitation',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'WaitlistEntry' })

export type WaitlistEntry = Schema.Schema.Type<typeof WaitlistEntrySchema>

export const PaginatedCommercePlanResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(CommercePlanSchema).annotate({ description: 'Array of commerce plans.' }),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of commerce plans.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PaginatedCommercePlanResponse' })

export type PaginatedCommercePlanResponse = Schema.Schema.Type<
  typeof PaginatedCommercePlanResponseSchema
>

export const PaginatedCommerceSubscriptionItemResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(CommerceSubscriptionItemSchema).annotate({
      description: 'Array of commerce subscription items.',
    }),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of commerce subscription items.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PaginatedCommerceSubscriptionItemResponse' })

export type PaginatedCommerceSubscriptionItemResponse = Schema.Schema.Type<
  typeof PaginatedCommerceSubscriptionItemResponseSchema
>

export const ExtendFreeTrialRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    extend_to: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'RFC3339 timestamp to extend the free trial to.\nMust be in the future and not more than 365 days from now.',
      jsonSchemaExamples: ['2026-01-08T00:00:00Z'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['extend_to'].includes(key))),
  )
  .annotate({ identifier: 'ExtendFreeTrialRequest' })

export type ExtendFreeTrialRequest = Schema.Schema.Type<typeof ExtendFreeTrialRequestSchema>

export const PriceTransitionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    from_price_id: Schema.String.annotate({
      description: 'The current price ID of the subscription item.',
    }),
    to_price_id: Schema.String.annotate({ description: 'The target price ID to transition to.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['from_price_id', 'to_price_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PriceTransitionRequest' })

export type PriceTransitionRequest = Schema.Schema.Type<typeof PriceTransitionRequestSchema>

export const BillingPriceResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('commerce_price').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Schema.String.annotate({ description: 'Unique identifier for the price.' }),
    plan_id: Schema.String.annotate({ description: 'Unique identifier for the associated plan.' }),
    instance_id: Schema.String.annotate({ description: 'Unique identifier for the instance.' }),
    currency: Schema.String.annotate({ description: 'The currency code (e.g., "USD").' }),
    currency_symbol: Schema.String.annotate({ description: 'The currency symbol (e.g., "$").' }),
    amount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The amount in cents for the price.' }),
    annual_monthly_amount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The monthly amount in cents when billed annually.' }),
    fee: Schema.NullOr(CommerceMoneyResponseSchema),
    annual_monthly_fee: Schema.NullOr(CommerceMoneyResponseSchema),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The description of the price.' }),
    ),
    is_default: Schema.Boolean.annotate({
      description: 'Whether this price is the default price for its plan.',
    }),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp (milliseconds) of creation.' }),
    supported_billing_periods: Schema.Literals(['month', 'annual', 'both']).annotate({
      description: 'Which billing periods this price supports.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'plan_id',
          'instance_id',
          'currency',
          'currency_symbol',
          'amount',
          'annual_monthly_amount',
          'fee',
          'annual_monthly_fee',
          'description',
          'is_default',
          'created_at',
          'supported_billing_periods',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BillingPriceResponse' })

export type BillingPriceResponse = Schema.Schema.Type<typeof BillingPriceResponseSchema>

export const CommercePriceTransitionDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    previous_plan: CommercePlanSchema,
    previous_price: BillingPriceResponseSchema,
    effective_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp (milliseconds) when the new price takes effect.' }),
    effective_mode: Schema.Literals(['immediate', 'end_of_period']).annotate({
      description: 'When the new price takes effect.',
    }),
    next_billing_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp (milliseconds) for the next billing date.' }),
    ),
    charged_immediately: Schema.Boolean.annotate({
      description: 'Whether an immediate charge was made.',
    }),
    immediate_charge: Schema.optionalKey(
      Schema.NullOr(CommerceMoneyResponseSchema).annotate({
        description: 'Amount charged immediately, if any.',
      }),
    ),
    previous_subscription_item_status: Schema.Literals(['canceled', 'ended', 'abandoned']).annotate(
      { description: 'The status of the previous subscription item after transition.' },
    ),
    previous_subscription_item_id: Schema.String.annotate({
      description: 'The ID of the previous subscription item.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'previous_plan',
          'previous_price',
          'effective_at',
          'effective_mode',
          'next_billing_date',
          'charged_immediately',
          'immediate_charge',
          'previous_subscription_item_status',
          'previous_subscription_item_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommercePriceTransitionDetails' })

export type CommercePriceTransitionDetails = Schema.Schema.Type<
  typeof CommercePriceTransitionDetailsSchema
>

export const CommercePriceTransitionResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('commerce_price_transition').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    subscription_item: CommerceSubscriptionItemSchema,
    transition: CommercePriceTransitionDetailsSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['object', 'subscription_item', 'transition'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommercePriceTransitionResponse' })

export type CommercePriceTransitionResponse = Schema.Schema.Type<
  typeof CommercePriceTransitionResponseSchema
>

export const ApplyCommerceDiscountRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    discount_id: Schema.String.annotate({
      description: 'The ID of the discount to apply to the subscription item.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['discount_id'].includes(key))),
  )
  .annotate({ identifier: 'ApplyCommerceDiscountRequest' })

export type ApplyCommerceDiscountRequest = Schema.Schema.Type<
  typeof ApplyCommerceDiscountRequestSchema
>

export const CommerceDiscountRedemptionResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('commerce_discount_redemption').annotate({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Schema.String.annotate({ description: 'Unique identifier for the discount redemption.' }),
    subscription_item_id: Schema.String.annotate({
      description: 'Unique identifier for the subscription item the discount was applied to.',
    }),
    discount_id: Schema.String.annotate({
      description: 'Unique identifier for the discount that was applied.',
    }),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The display name of the discount.' }),
    ),
    source: Schema.Literals(['promotion', 'manual', 'promo_code']).annotate({
      description: 'How the discount was applied to the subscription item.',
    }),
    promo_code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The promo code used to redeem the discount, when applicable.',
      }),
    ),
    effect: Schema.optionalKey(
      Schema.Literals(['percentage', 'fixed_amount']).annotate({
        description: 'The snapshotted discount effect.',
      }),
    ),
    percent_off: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Percent off when the effect is percentage.',
      }),
    ),
    amount_off: Schema.optionalKey(
      Schema.NullOr(CommerceMoneyResponseSchema).annotate({
        description: 'Fixed amount off when the effect is fixed_amount.',
      }),
    ),
    amount: Schema.optionalKey(
      Schema.NullOr(CommerceMoneyResponseSchema).annotate({
        description:
          "How much this discount takes off the subscription item's next renewal charge.\nPresent for either effect when next-payment data is available.",
      }),
    ),
    cycles_remaining: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Remaining billing cycles the discount applies to. Null means the discount lasts forever.',
    }),
    cycles_applied: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of billing cycles the discount has already been applied to.',
    }),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'exhausted', 'removed']).annotate({
        description: 'Current status of the discount redemption.',
      }),
    ),
    redeemed_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp (in milliseconds) when the discount was redeemed.',
      }),
    redeemed_by: Schema.NullOr(Schema.String).annotate({
      description: 'Identifier of the actor that redeemed the discount, when available.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'subscription_item_id',
          'discount_id',
          'name',
          'source',
          'promo_code',
          'effect',
          'percent_off',
          'amount_off',
          'amount',
          'cycles_remaining',
          'cycles_applied',
          'status',
          'redeemed_at',
          'redeemed_by',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommerceDiscountRedemptionResponse' })

export type CommerceDiscountRedemptionResponse = Schema.Schema.Type<
  typeof CommerceDiscountRedemptionResponseSchema
>

export const PermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(PermissionSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of permissions\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Permissions' })

export type Permissions = Schema.Schema.Type<typeof PermissionsSchema>

export const RoleSetItemSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('role_set_item'),
    id: Schema.String.annotate({ description: 'The unique identifier of the role' }),
    name: Schema.String.annotate({ description: 'The name of the role' }),
    key: Schema.String.annotate({
      description: 'The key of the role (e.g., "org:admin", "org:member")',
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'Optional description of the role',
    }),
    members_count: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description: 'The number of members assigned to this role within the role set',
      }),
    ),
    has_members: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Whether this role has any members assigned within the role set',
      }),
    ),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of role creation' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last role update' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'name',
          'key',
          'description',
          'members_count',
          'has_members',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A role within a role set' })
  .annotate({ identifier: 'RoleSetItem' })

export type RoleSetItem = Schema.Schema.Type<typeof RoleSetItemSchema>

export const RoleSetMigrationSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('role_set_migration'),
    id: Schema.String.annotate({ description: 'The unique identifier of the migration' }),
    organization_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The organization ID if the migration is scoped to a specific organization',
      }),
    ),
    instance_id: Schema.String.annotate({
      description: 'The instance ID this migration belongs to',
    }),
    source_role_set_id: Schema.String.annotate({
      description: 'The ID of the source role set being migrated from',
    }),
    dest_role_set_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The ID of the destination role set being migrated to',
      }),
    ),
    trigger_type: Schema.String.annotate({
      description: 'What triggered this migration (e.g., "role_set_deletion", "role_removal")',
    }),
    status: Schema.String.annotate({
      description: 'Current status of the migration (e.g., "enqueued", "in_progress", "completed")',
    }),
    migrated_members: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of members that have been migrated so far',
    }),
    mappings: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Role key mappings from source to destination roles',
      }),
    ),
    started_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp when the migration started' }),
    ),
    completed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Unix timestamp when the migration completed' }),
    ),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of migration creation' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last migration update' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'organization_id',
          'instance_id',
          'source_role_set_id',
          'dest_role_set_id',
          'trigger_type',
          'status',
          'migrated_members',
          'mappings',
          'started_at',
          'completed_at',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Information about an ongoing role set migration' })
  .annotate({ identifier: 'RoleSetMigration' })

export type RoleSetMigration = Schema.Schema.Type<typeof RoleSetMigrationSchema>

export const RoleSetSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('role_set'),
    id: Schema.String.annotate({ description: 'The unique identifier of the role set' }),
    name: Schema.String.annotate({ description: 'The name of the role set' }),
    key: Schema.String.annotate({
      description: 'A unique key for the role set (e.g., "role_set:default")',
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'Optional description of the role set',
    }),
    roles: Schema.Array(RoleSetItemSchema).annotate({
      description: 'The list of roles in this role set',
    }),
    default_role: Schema.optionalKey(
      Schema.NullOr(RoleSetItemSchema).annotate({
        description: 'The default role assigned to new organization members',
      }),
    ),
    creator_role: Schema.optionalKey(
      Schema.NullOr(RoleSetItemSchema).annotate({
        description: 'The role assigned to the creator of an organization',
      }),
    ),
    type: Schema.Literals(['initial', 'custom']).annotate({
      description: 'The type of the role set ("initial" or "custom")',
    }),
    role_set_migration: Schema.optionalKey(
      Schema.NullOr(RoleSetMigrationSchema).annotate({
        description:
          'Active migration information, only present when status is "enqueued" or "in_progress"',
      }),
    ),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of role set creation' }),
    updated_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp of last role set update' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'object',
          'id',
          'name',
          'key',
          'description',
          'roles',
          'default_role',
          'creator_role',
          'type',
          'role_set_migration',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A role set defines a collection of roles that can be assigned to organization members',
  })
  .annotate({ identifier: 'RoleSet' })

export type RoleSet = Schema.Schema.Type<typeof RoleSetSchema>

export const RoleSetsSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(RoleSetSchema),
    total_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of role sets' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RoleSets' })

export type RoleSets = Schema.Schema.Type<typeof RoleSetsSchema>

export const LogApplicationContextSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The application ID.' }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The application name.' }),
  ),
})
  .annotate({ description: 'Application context information.' })
  .annotate({ identifier: 'LogApplicationContext' })

export type LogApplicationContext = Schema.Schema.Type<typeof LogApplicationContextSchema>

export const LogDomainContextSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'The domain ID.' })),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The domain name.' }),
  ),
})
  .annotate({ description: 'Domain context information.' })
  .annotate({ identifier: 'LogDomainContext' })

export type LogDomainContext = Schema.Schema.Type<typeof LogDomainContextSchema>

export const LogEnvironmentContextSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The environment type (e.g., "development", "production").',
    }),
  ),
  application: Schema.optionalKey(LogApplicationContextSchema),
  domain: Schema.optionalKey(LogDomainContextSchema),
  primary_domain: Schema.optionalKey(LogDomainContextSchema),
})
  .annotate({ description: 'Environment context for the log event.' })
  .annotate({ identifier: 'LogEnvironmentContext' })

export type LogEnvironmentContext = Schema.Schema.Type<typeof LogEnvironmentContextSchema>

export const LogBrowserContextSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The browser name.' }),
  ),
  version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The browser version.' }),
  ),
})
  .annotate({ description: 'Browser information.' })
  .annotate({ identifier: 'LogBrowserContext' })

export type LogBrowserContext = Schema.Schema.Type<typeof LogBrowserContextSchema>

export const LogLocationContextSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The city name.' }),
  ),
  country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The country, as recorded for the event.',
    }),
  ),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ISO 3166-1 alpha-2 code of `country`. Omitted when the\ncountry cannot be resolved to a known code.',
      jsonSchemaExamples: ['US'],
    }),
  ),
})
  .annotate({ description: 'Geographic location information.' })
  .annotate({ identifier: 'LogLocationContext' })

export type LogLocationContext = Schema.Schema.Type<typeof LogLocationContextSchema>

export const LogDeviceContextSchema = Schema.Struct({
  ip_address: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The IP address of the client.' }),
  ),
  user_agent: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The user agent string of the client.' }),
  ),
  browser: Schema.optionalKey(LogBrowserContextSchema),
  device_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The type of device (e.g., "desktop", "mobile", "tablet").',
    }),
  ),
  is_mobile: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the device is a mobile device.',
    }),
  ),
  location: Schema.optionalKey(LogLocationContextSchema),
  clerk_js_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The version of Clerk.js used by the client.',
    }),
  ),
  is_native: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the client is a native application.',
    }),
  ),
})
  .annotate({ description: 'Device information for the log event.' })
  .annotate({ identifier: 'LogDeviceContext' })

export type LogDeviceContext = Schema.Schema.Type<typeof LogDeviceContextSchema>

export const LogContextSchema = Schema.Struct({
  environment: Schema.optionalKey(LogEnvironmentContextSchema),
  device: Schema.optionalKey(Schema.NullOr(LogDeviceContextSchema)),
})
  .annotate({
    description: 'Context information about the environment and device where the event occurred.',
  })
  .annotate({ identifier: 'LogContext' })

export type LogContext = Schema.Schema.Type<typeof LogContextSchema>

export const LogSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'String representing the object\'s type. Always "log".',
    jsonSchemaExamples: ['log'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the log event.',
  }),
  event_time: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The timestamp when the event occurred (Unix timestamp in milliseconds).',
    }),
  actor: Schema.String.annotate({
    description:
      'The ID of whoever triggered the event. `actor_type` says what kind\nof principal it is: an end user, a Clerk Dashboard user, an\ninstance key, an API key, an integration, or Clerk itself. In an\nimpersonated session, it is the impersonated user and\n`impersonator` holds whoever started the impersonation.',
  }),
  actor_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind of principal the `actor` identifies, classified when the\nevent was recorded: `user` (an end user of your application),\n`dashboard_user` (a member of your Clerk Dashboard workspace),\n`instance_key`, `api_key`, `integration`, or `clerk_system`.',
      jsonSchemaExamples: ['dashboard_user'],
    }),
  ),
  impersonator: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        user_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The user ID of the impersonator.',
          }),
        ),
      }),
    ).annotate({ description: 'The impersonator that performed the action.' }),
  ),
  subject: Schema.String.annotate({
    description:
      "The ID of the resource the event is about, such as a user or an\norganization. A change to a child record, such as an email address\nor a membership, uses the ID of its parent user or organization.\nEvents that affect several resources use their lowest common\nparent, and side effects use the primary resource's subject. The\ninstance ID is used when nothing more specific applies.\nEvents in the same flow can have different subjects; use\n`group_id` to follow a flow.",
  }),
  type: Schema.String.annotate({ description: 'The type of the log event.' }),
  client_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The client ID of the request. Set on FAPI requests, unset on BAPI requests.',
    }),
  ),
  source: Schema.NullOr(Schema.String).annotate({
    description: 'The source service that generated the event.',
  }),
  session_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the session the event occurred in, if any.',
    }),
  ),
  trace_id: Schema.String.annotate({
    description: 'Trace ID for distributed tracing (32 hex characters).',
  }),
  span_id: Schema.String.annotate({
    description: 'Span ID for distributed tracing (16 hex characters).',
  }),
  parent_span_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Parent span ID for hierarchical tracing.',
    }),
  ),
  event_context: LogContextSchema,
  group_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of the event group (a flow such as a sign-in) the event\nbelongs to, e.g. a sign-in ID. Null for an event outside any group.',
    }),
  ),
  group_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The kind of event group the event belongs to, e.g. `sign_in`. Null for an event outside any group.',
    }),
  ),
  group_started_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        "When the event's group started (Unix timestamp in milliseconds). Null for an event outside any group.",
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "Present only when the request selected payload fields via\n`payload_fields`. Partial by construction: contains just the\nrequested fields, keyed by their dot-paths, with fields absent\nfrom this event's payload omitted (an empty object when the\nevent carries none of them). Use the single-event endpoint for\nthe full payload.",
    }),
  ),
})
  .annotate({ description: 'A log entry representing a recorded event.' })
  .annotate({ identifier: 'Log' })

export type Log = Schema.Schema.Type<typeof LogSchema>

export const LogGroupSchema = Schema.Struct({
  object: Schema.Literal('log_group').annotate({
    description: 'String representing the object\'s type. Always "log_group".',
  }),
  group_id: Schema.String.annotate({ description: "The group's ID, e.g. a sign-in ID." }),
  group_type: Schema.String.annotate({
    description: 'The kind of flow the group collects, e.g. `sign_in`.',
  }),
  started_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the flow started (Unix timestamp in milliseconds). The list sorts groups by it.',
    }),
  event_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The number of events in the group.' }),
  matched_event_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "How many of the group's events matched the request's event filters. Present only when event filters were applied.",
      }),
  ),
  status: Schema.NullOr(Schema.String).annotate({
    description:
      'How the flow ended: `completed`, `failed`, or `abandoned` when\nnothing concluded it before its abandon deadline passed (a\nsign-in or sign-up nobody finished). Null while the flow is still\ngoing.',
  }),
  status_label: Schema.NullOr(Schema.String).annotate({
    description: 'A display label for `status`. Null when `status` is.',
  }),
  subject: Schema.String.annotate({
    description:
      "Who the flow is about: the user ID of the latest event in the\ngroup whose subject is a user, or, when the flow never\nidentified a user, the first event's subject (usually the\ninstance ID). Unlike `first_event.subject`, it names the user\neven when the flow started before the user was known.",
  }),
  first_event: Schema.NullOr(LogSchema).annotate({
    description:
      "The group's first log, even when event filters left it out of\n`events`, for showing how the flow started (subject, IP,\nlocation).",
  }),
  events: Schema.Array(LogSchema).annotate({
    description:
      "The group's first events, oldest first. Only events matching the request's event filters when any were applied.",
  }),
  has_more_events: Schema.Boolean.annotate({
    description:
      'Whether the group has more events than `events` holds. Load them from the group events endpoint.',
  }),
  events_cursor: Schema.NullOr(Schema.String).annotate({
    description:
      'When `has_more_events` is true, the `starting_after` to pass to the group events endpoint to load the rest. Null otherwise.',
  }),
})
  .annotate({
    description:
      'An event group in the grouped log list: the events of one flow, such\nas a sign-in, shown as a single item.',
  })
  .annotate({ identifier: 'LogGroup' })

export type LogGroup = Schema.Schema.Type<typeof LogGroupSchema>

export const LogSchemaFieldSchema = Schema.Struct({
  path: Schema.String.annotate({
    description:
      "The field's dot-path (nested fields use dots, e.g.\n`captcha_attempt_payload.provider`) — the exact string\n`payload_filter` and `payload_fields` accept.",
    jsonSchemaExamples: ['user_id'],
  }),
  type: Schema.Literals(['string', 'boolean', 'integer', 'number']).annotate({
    description: "The field's data type.",
  }),
  optional: Schema.Boolean.annotate({
    description:
      'Whether the field is optional in the payload. Note that even\nnon-optional fields can be absent from a stored event when they\nheld their zero value at record time.',
  }),
  enum: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The accepted values, present for enum-backed fields (which have\ntype `string`).',
    }),
  ),
})
  .annotate({ description: 'One payload field, addressed by dot-path.' })
  .annotate({ identifier: 'LogSchemaField' })

export type LogSchemaField = Schema.Schema.Type<typeof LogSchemaFieldSchema>

export const LogSchemaSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'String representing the object\'s type. Always "log_schema".',
    jsonSchemaExamples: ['log_schema'],
  }),
  event_type: Schema.String.annotate({
    description:
      'The event type this schema describes: a concrete type\n(`sign_in.completed`) or a trailing-`*` wildcard (`sign_in.*`).\nA bare family name in the request (`sign_in`) is normalized to\nits wildcard form here.',
    jsonSchemaExamples: ['sign_in.completed'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable description of the event type. Present only for\nconcrete types.',
      jsonSchemaExamples: ['Sign in was completed'],
    }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Severity of the event type (e.g. `info`, `success`,\n`warning_external`). Present only for concrete types.',
      jsonSchemaExamples: ['success'],
    }),
  ),
  docs_group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The documentation group the event type belongs to. Present only\nfor concrete types.',
      jsonSchemaExamples: ['Sign-in events'],
    }),
  ),
  matched_event_types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The concrete event types a wildcard expanded to. Present only\nfor wildcard lookups, whose `fields` are the intersection across\nthese types.',
    }),
  ),
  fields: Schema.Array(LogSchemaFieldSchema),
})
  .annotate({
    description:
      'The payload schema of a log event type: the fields its payload\ncarries, addressed by the dot-paths that `payload_filter` and\n`payload_fields` accept. Field entries use JSON Schema vocabulary\n(`type` is the data type, `enum` the accepted values); the event\ntype identifier lives in `event_type`.',
  })
  .annotate({ identifier: 'LogSchema' })

export type LogSchema = Schema.Schema.Type<typeof LogSchemaSchema>

export const LogSchemaListSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'String representing the object\'s type. Always "list".',
    jsonSchemaExamples: ['list'],
  }),
  data: Schema.Array(LogSchemaSchema).annotate({
    description:
      'One schema per concrete event type, each the same as the\nresponse to a lookup by that type.',
  }),
  total_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Total number of event type schemas in the list.' }),
})
  .annotate({
    description:
      'The schema of every log event type the instance can see, sorted by\n`event_type`. Not paginated.',
  })
  .annotate({ identifier: 'LogSchemaList' })

export type LogSchemaList = Schema.Schema.Type<typeof LogSchemaListSchema>

export const LogWithPayloadSchema = (() => {
  const M0 = LogSchema
  const M1 = Schema.Struct({
    payload: Schema.Unknown.annotate({ description: 'Additional event-specific data.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'A log entry with the full event payload. Returned by the\nsingle-event endpoint. List responses use Log, whose payload is\nabsent unless specific fields were requested via `payload_fields`.',
  })
  .annotate({ identifier: 'LogWithPayload' })

export type LogWithPayload = Schema.Schema.Type<typeof LogWithPayloadSchema>

export const PaginatedParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const LimitParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
  ),
)
export const OffsetParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'Secret key, obtained under "API Keys" in the Clerk Dashboard.',
  bearerFormat: 'sk_<environment>_<secret value>',
}

export const WellKnownJWKSResponse = {
  description: 'Get the JSON Web Key Set',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(JWKSSchema)) } },
}
export const ClientListResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ClientSchema))) },
  },
}
export const ClerkErrorsResponse = {
  description: 'Request was not successful',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClerkErrorsSchema)) },
  },
}
export const AuthenticationInvalidResponse = {
  description: 'Authentication invalid',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClerkErrorsSchema)) },
  },
}
export const DeprecatedEndpointResponse = {
  description: 'The endpoint is considered deprecated and is pending removal.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClerkErrorsSchema)) },
  },
}
export const UnprocessableEntityResponse = {
  description: 'Invalid request parameters',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClerkErrorsSchema)) },
  },
}
export const ClientResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientSchema)) } },
}
export const ResourceNotFoundResponse = {
  description: 'Resource not found',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClerkErrorsSchema)) },
  },
}
export const Client2Response = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(Client2Schema)) } },
}
export const EmailAddressResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmailAddressSchema)) },
  },
}
export const AuthorizationInvalidResponse = {
  description: 'Authorization invalid',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClerkErrorsSchema)) },
  },
}
export const ConflictResponse = {
  description: 'Conflict',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClerkErrorsSchema)) },
  },
}
export const DeletedObjectResponse = {
  description: 'Deleted Object',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeletedObjectSchema)) },
  },
}
export const VerificationResponseResponse = {
  description:
    'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              object: Schema.optionalKey(
                Schema.String.annotate({ description: 'The type of the verification object.' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the verification. Pass this to attempt_verification.',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The status of the verification (unverified, verified, expired, or failed).',
                }),
              ),
              strategy: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The verification strategy (email_code or phone_code).',
                }),
              ),
              attempts: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'The number of attempts made against this verification.',
                }),
              ),
              expire_at: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                ).annotate({
                  description: 'Unix timestamp (milliseconds) at which the code expires.',
                }),
              ),
              channel: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The channel the code was sent over (phone numbers only).',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['object', 'id', 'status', 'strategy', 'attempts', 'expire_at', 'channel'].includes(
                  key,
                ),
              ),
            ),
          ),
        ),
      ),
    },
  },
}
export const PhoneNumberResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(PhoneNumberSchema)) },
  },
}
export const SessionListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SessionSchema))),
    },
  },
}
export const SessionResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) } },
}
export const PaymentRequiredResponse = {
  description: 'Payment required',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClerkErrorsSchema)) },
  },
}
export const SessionRefreshResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionRefreshSchema)) },
  },
}
export const ReverificationResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReverificationSchema)) },
  },
}
export const TemplateListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TemplateSchema))),
    },
  },
}
export const TemplateResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(TemplateSchema)) } },
}
export const LockedResponse = {
  description: 'Locked',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClerkErrorsSchema)) },
  },
}
export const TooManyRequestsResponse = {
  description: 'Too many requests',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClerkErrorsSchema)) },
  },
}
export const UserListOrCursorPageResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Union([Schema.Array(UserSchema), UserCursorPageSchema])),
      ),
    },
  },
}
export const FeatureNotEnabledResponse = {
  description: 'Feature not enabled',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClerkErrorsSchema)) },
  },
}
export const UserResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) } },
}
export const UserCountResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(TotalCountSchema)) },
  },
}
export const UserListResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))) },
  },
}
export const CommerceSubscriptionResponse = {
  description: 'A commerce subscription.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommerceSubscriptionSchema)) },
  },
}
export const CommerceCreditBalanceResponse = {
  description: "A payer's credit balance.",
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(CommerceCreditBalanceResponseSchema)),
    },
  },
}
export const CommerceCreditLedgerResponse = {
  description: 'A credit ledger entry.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(CommerceCreditLedgerResponseSchema)),
    },
  },
}
export const OAuthAccessTokenResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuthAccessTokenSchema)) },
  },
}
export const OrganizationMembershipsResponse = {
  description: 'A list of organization memberships',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(OrganizationMembershipsSchema)),
    },
  },
}
export const OrganizationInvitationsWithPublicOrganizationDataResponse = {
  description: 'A list of organization invitations with public organization data',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(OrganizationInvitationsWithPublicOrganizationDataSchema),
      ),
    },
  },
}
export const TrustedDeviceListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            data: Schema.Array(TrustedDeviceSchema),
            total_count: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Total number of trusted devices' }),
          }),
        ),
      ),
    },
  },
}
export const TrustedDeviceResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(TrustedDeviceSchema)) },
  },
}
export const InvitationListResponse = {
  description: 'List of invitations',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InvitationSchema))),
    },
  },
}
export const InvitationResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvitationSchema)) },
  },
}
export const InvitationRevokedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = InvitationSchema
            const M1 = Schema.Struct({
              revoked: Schema.optionalKey(
                Schema.Literal(true).annotate({ jsonSchemaExamples: [true] }),
              ),
              status: Schema.optionalKey(
                Schema.Literal('revoked').annotate({ jsonSchemaExamples: ['revoked'] }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    },
  },
}
export const AllowlistIdentifierListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AllowlistIdentifierSchema))),
    },
  },
}
export const AllowlistIdentifierResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(AllowlistIdentifierSchema)) },
  },
}
export const BlocklistIdentifierListResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(BlocklistIdentifiersSchema)) },
  },
}
export const BlocklistIdentifierResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(BlocklistIdentifierSchema)) },
  },
}
export const InstanceSettingsResponse = {
  description: 'InstanceSettings Server API',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            object: Schema.optionalKey(
              Schema.Literal('instance_settings').annotate({
                description:
                  "String representing the object's type. Objects of the same type share the same value.",
              }),
            ),
            id: Schema.optionalKey(Schema.String),
            restricted_to_allowlist: Schema.optionalKey(Schema.Boolean),
            from_email_address: Schema.optionalKey(Schema.String),
            progressive_sign_up: Schema.optionalKey(Schema.Boolean),
            enhanced_email_deliverability: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.\n",
                jsonSchemaDeprecated: true,
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const ActorTokenResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ActorTokenSchema)) },
  },
}
export const DomainsResponse = {
  description: 'A list of domains',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(DomainsSchema)) } },
}
export const DomainResponse = {
  description: 'A domain',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(DomainSchema)) } },
}
export const InstanceResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(InstanceSchema)) } },
}
export const InstanceRestrictionsResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(InstanceRestrictionsSchema)) },
  },
}
export const InstanceProtectResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(InstanceProtectSchema)) },
  },
}
export const InstanceCommunicationResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(InstanceCommunicationSchema)),
    },
  },
}
export const InstanceOAuthApplicationSettingsResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(OAuthApplicationSettingsSchema)),
    },
  },
}
export const OrganizationSettingsResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSettingsSchema)) },
  },
}
export const SvixURLResponse = {
  description: 'Response that contains a temporary Svix URL to access management dashboard',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(SvixURLSchema)) } },
}
export const JWTTemplateListResponse = {
  description: 'List of JWT templates',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(JWTTemplateSchema))),
    },
  },
}
export const JWTTemplateResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(JWTTemplateSchema)) },
  },
}
export const MachineListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            data: Schema.Array(MachineSchema),
            total_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of machines',
            }),
          }),
        ),
      ),
    },
  },
}
export const MachineCreatedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = MachineSchema
            const M1 = Schema.Struct({
              secret_key: Schema.String.annotate({
                description: 'The secret key for the machine, only returned upon creation.',
                readOnly: true,
              }),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    },
  },
}
export const MachineResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(MachineSchema)) } },
}
export const MachineDeletedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            object: Schema.Literal('machine').annotate({
              description: "String representing the object's type.",
            }),
            id: Schema.String.annotate({ description: 'The ID of the deleted machine' }),
            deleted: Schema.Literal(true).annotate({
              description: 'Whether the machine was successfully deleted',
            }),
          }),
        ),
      ),
    },
  },
}
export const MachineSecretKeyResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            object: Schema.Literal('machine_secret_key').annotate({
              description: "String representing the object's type.",
            }),
            secret: Schema.String.annotate({
              description: 'The secret key for the machine.',
              readOnly: true,
            }),
          }),
        ),
      ),
    },
  },
}
export const MachineScopeResponse = {
  description: 'Machine scope created successfully for a machine',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(MachineScopeSchema)) },
  },
}
export const MachineScopeDeletedResponse = {
  description: 'Machine scope deleted successfully for a machine',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            object: Schema.Literal('machine_scope').annotate({
              description: "String representing the object's type.",
            }),
            from_machine_id: Schema.String.annotate({
              description: 'The ID of the machine that had access to the target machine',
            }),
            to_machine_id: Schema.String.annotate({
              description: 'The ID of the machine that was being accessed',
            }),
            deleted: Schema.Literal(true).annotate({
              description: 'Whether the machine scope was successfully deleted',
            }),
          }),
        ),
      ),
    },
  },
}
export const OrganizationsResponse = {
  description: 'A list of organizations',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationsSchema)) },
  },
}
export const OrganizationResponse = {
  description: 'An organization',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)) },
  },
}
export const OrganizationWithLogoResponse = {
  description: 'An organization with a logo URL.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationWithLogoSchema)) },
  },
}
export const OrganizationInvitationsResponse = {
  description: 'A list of organization invitations',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(OrganizationInvitationsSchema)),
    },
  },
}
export const OrganizationInvitationResponse = {
  description: 'An organization invitation',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(OrganizationInvitationSchema)),
    },
  },
}
export const RolesResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(RolesSchema)) } },
}
export const RoleResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoleSchema)) } },
}
export const OrganizationMembershipResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(OrganizationMembershipSchema)),
    },
  },
}
export const OrganizationDomainsResponse = {
  description: 'A list of organization domains',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationDomainsSchema)) },
  },
}
export const OrganizationDomainResponse = {
  description: 'An organization domain',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationDomainSchema)) },
  },
}
export const ProxyCheckResponse = {
  description: "Health check information about a domain's proxy configuration validation attempt.",
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProxyCheckSchema)) },
  },
}
export const RedirectURLListResponse = {
  description: 'List of Redirect URLs',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RedirectURLSchema))),
    },
  },
}
export const RedirectURLResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(RedirectURLSchema)) },
  },
}
export const SignInTokenResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SignInTokenSchema)) },
  },
}
export const SignUpResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(SignUpSchema)) } },
}
export const OAuthApplicationsResponse = {
  description: 'A list of OAuth applications',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuthApplicationsSchema)) },
  },
}
export const OAuthApplicationWithSecretResponse = {
  description: 'An OAuth application with client secret',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(OAuthApplicationWithSecretSchema)),
    },
  },
}
export const OAuthApplicationResponse = {
  description: 'An OAuth application',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuthApplicationSchema)) },
  },
}
export const SAMLConnectionsResponse = {
  description: 'A list of SAML Connections',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SAMLConnectionsSchema)) },
  },
}
export const SAMLConnectionResponse = {
  description: 'A SAML Connection',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SAMLConnectionSchema)) },
  },
}
export const EnterpriseConnectionsResponse = {
  description: 'A list of enterprise connections',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(EnterpriseConnectionsSchema)),
    },
  },
}
export const EnterpriseConnectionResponse = {
  description: 'An enterprise connection',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnterpriseConnectionSchema)) },
  },
}
export const EnterpriseConnectionTestRunsResponse = {
  description: 'A list of enterprise connection test runs',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(EnterpriseConnectionTestRunsSchema)),
    },
  },
}
export const EnterpriseConnectionTestRunResponse = {
  description: 'A URL to initiate an enterprise connection test run',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(EnterpriseConnectionTestRunResponseSchema)),
    },
  },
}
export const TestingTokenResponse = {
  description: 'A Testing Token',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(TestingTokenSchema)) },
  },
}
export const WaitlistEntriesResponse = {
  description: 'List of waitlist entries',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            data: Schema.Array(WaitlistEntrySchema),
            total_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of waitlist entries',
            }),
          }),
        ),
      ),
    },
  },
}
export const WaitlistEntryResponse = {
  description: 'A Waitlist Entry',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WaitlistEntrySchema)) },
  },
}
export const CommercePlanListResponse = {
  description: 'A list of commerce plans.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(PaginatedCommercePlanResponseSchema)),
    },
  },
}
export const CommerceSubscriptionItemListResponse = {
  description: 'A list of commerce subscription items.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(PaginatedCommerceSubscriptionItemResponseSchema)),
    },
  },
}
export const CommerceSubscriptionItemResponse = {
  description: 'A commerce subscription item.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(CommerceSubscriptionItemSchema)),
    },
  },
}
export const CommercePriceTransitionResponse = {
  description: 'A commerce price transition.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(CommercePriceTransitionResponseSchema)),
    },
  },
}
export const CommerceDiscountRedemptionResponse = {
  description: 'A commerce discount redemption.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(CommerceDiscountRedemptionResponseSchema)),
    },
  },
}
export const PermissionsResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(PermissionsSchema)) },
  },
}
export const PermissionResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(PermissionSchema)) },
  },
}
export const RoleSetsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoleSetsSchema)) } },
}
export const RoleSetResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoleSetSchema)) } },
}
export const LogListResponse = {
  description: 'A list of log entries with cursor-based pagination.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            data: Schema.Array(
              Schema.Union([
                (() => {
                  const M0 = LogSchema
                  const M1 = Schema.Struct({ object: Schema.Literal('log') })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
                (() => {
                  const M0 = LogGroupSchema
                  const M1 = Schema.Struct({ object: Schema.Literal('log_group') })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ]),
            ).annotate({
              description:
                'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
            }),
            cursor: Schema.optionalKey(
              Schema.Struct({
                starting_after: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Cursor to fetch the next page of results.',
                  }),
                ),
                ending_before: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Cursor to fetch the previous page of results.',
                  }),
                ),
                has_next_page: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
                  }),
                ),
                next_page_status: Schema.optionalKey(
                  Schema.Literals(['true', 'false', 'unknown']).annotate({
                    description:
                      'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
                  }),
                ),
                retention_limit_reached: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
                  }),
                ),
                retention_days: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
                  }),
                ),
                retention_floor: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({
                      description:
                        'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
                    }),
                ),
                searched_from: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({
                      description:
                        'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
                    }),
                ),
                searched_to: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({
                      description:
                        'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
                    }),
                ),
              }).annotate({ description: 'Cursor information for pagination.' }),
            ),
          }),
        ),
      ),
    },
  },
}
export const LogSchemaResponse = {
  description: 'The payload schema of a log event type.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogSchemaSchema)) } },
}
export const LogTypeListResponse = {
  description: 'Every log event type the instance can see, with its payload schema.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogSchemaListSchema)) },
  },
}
export const LogReadResponse = {
  description: 'A single log entry with full payload.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogWithPayloadSchema)) },
  },
}
