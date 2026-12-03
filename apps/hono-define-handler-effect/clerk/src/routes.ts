import { defineHandler } from 'hono/factory'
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
})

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
})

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
})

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
})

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
})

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
).check(Schema.makeFilter((input) => ['crv'].every((key) => key in input)))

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
})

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
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['keys'].includes(key))))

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
)

export type SessionActivityResponse = Schema.Schema.Type<typeof SessionActivityResponseSchema>

export const SessionTaskSchema = Schema.Struct({ key: Schema.String })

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
).check(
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
).check(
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

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const ClerkErrorSchema = Schema.Struct({
  message: Schema.String,
  long_message: Schema.String,
  code: Schema.String,
  meta: Schema.optionalKey(Schema.Unknown),
})

export type ClerkError = Schema.Schema.Type<typeof ClerkErrorSchema>

export const ClerkErrorsSchema = Schema.Struct({
  errors: Schema.Array(ClerkErrorSchema),
  meta: Schema.optionalKey(Schema.Unknown),
  clerk_trace_id: Schema.optionalKey(Schema.String),
})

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
).check(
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
).check(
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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['object', 'status', 'strategy', 'attempts', 'expire_at', 'verified_at_client'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['object', 'status', 'strategy', 'attempts', 'expire_at', 'verified_at_client'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['object', 'status', 'strategy', 'attempts', 'expire_at', 'verified_at_client'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['object', 'status', 'strategy', 'attempts', 'expire_at'].includes(key),
    ),
  ),
)

export type VerificationScim = Schema.Schema.Type<typeof VerificationScimSchema>

export const IdentificationLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.check(Schema.isPattern(/^oauth_[a-z]+$/)),
    id: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'id'].includes(key))),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['object', 'id', 'slug', 'deleted', 'external_id'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['object', 'jwt'].includes(key))),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['object', 'cookies'].includes(key)),
  ),
)

export type Cookies = Schema.Schema.Type<typeof CookiesSchema>

export const SessionRefreshSchema = Schema.Union([TokenSchema, CookiesSchema])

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
).check(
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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'object', 'web3_wallet', 'verification', 'created_at', 'updated_at'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'object', 'name', 'last_used_at', 'verification'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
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
})

export type ExternalAccountWithVerification = Schema.Schema.Type<
  typeof ExternalAccountWithVerificationSchema
>

export const SAMLAccountConnectionSchema = Schema.Union([Schema.Unknown, Schema.Unknown])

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
).check(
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

export type SAMLAccount = Schema.Schema.Type<typeof SAMLAccountSchema>

export const EnterpriseAccountConnectionSchema = Schema.Union([Schema.Unknown, Schema.Unknown])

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
).check(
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
})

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
}).annotate({ description: "A user's membership in an organization" })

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
).check(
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
}).annotate({ description: 'A page of users from `GET /v1/users` with `pagination=cursor`.' })

export type UserCursorPage = Schema.Schema.Type<typeof UserCursorPageSchema>

export const PasswordHasherSchema = Schema.String.annotate({
  description:
    'The hashing algorithm that was used to generate the password digest.\n\nThe algorithms we support at the moment are [`bcrypt`](https://en.wikipedia.org/wiki/Bcrypt), [`bcrypt_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/), [`md5`](https://en.wikipedia.org/wiki/MD5), `pbkdf2_sha1`, `pbkdf2_sha256`, [`pbkdf2_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/),\n`pbkdf2_sha512`, [`phpass`](https://www.openwall.com/phpass/), `md5_phpass`, [`scrypt_firebase`](https://firebaseopensource.com/projects/firebase/scrypt/),\n[`scrypt_werkzeug`](https://werkzeug.palletsprojects.com/en/3.0.x/utils/#werkzeug.security.generate_password_hash), [`sha256`](https://en.wikipedia.org/wiki/SHA-2),\n[`ldap_ssha`](https://www.openldap.org/faq/data/cache/347.html), the [`argon2`](https://argon2.online/) variants: `argon2i` and `argon2id`, `sha512_symfony`, the SHA-512 variant of the [Symfony](https://symfony.com/doc/current/security/passwords.html) legacy hasher,\nand `pbkdf2_sha512_hex`, a variant of `pbkdf2_sha512` that accepts hex-encoded salt and hash.\n\nEach of the supported hashers expects the incoming digest to be in a particular format. See the [Clerk docs](https://clerk.com/docs/references/backend/user/create-user) for more information.',
})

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['object', 'total_count'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amount', 'amount_formatted', 'currency', 'currency_symbol'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['amount', 'cycle_remaining_percent'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['object', 'id', 'name', 'description', 'slug', 'avatar_url'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['quantity', 'fee_per_block', 'total'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'block_size', 'tiers'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amount', 'cycle_days_remaining', 'cycle_days_total', 'cycle_remaining_percent'].includes(
        key,
      ),
    ),
  ),
)

export type CommerceProrationCreditDetailResponse = Schema.Schema.Type<
  typeof CommerceProrationCreditDetailResponseSchema
>

export const CommercePayerCreditResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    remaining_balance: CommerceMoneyResponseSchema,
    applied_amount: CommerceMoneyResponseSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['remaining_balance', 'applied_amount'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['proration', 'payer', 'total'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amount', 'cycle_days_passed', 'cycle_days_total', 'cycle_passed_percent'].includes(key),
    ),
  ),
)

export type CommerceProrationDiscountResponse = Schema.Schema.Type<
  typeof CommerceProrationDiscountResponseSchema
>

export const CommerceDiscountsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    proration: Schema.NullOr(CommerceProrationDiscountResponseSchema),
    total: CommerceMoneyResponseSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['proration', 'total'].includes(key)),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amount', 'date', 'per_unit_totals', 'totals'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['time', 'date', 'amount', 'per_unit_totals', 'totals'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['object', 'balance'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amount', 'action', 'currency', 'idempotency_key', 'note'].includes(key),
    ),
  ),
)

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
).check(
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
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
).annotate({ description: "An organization inviter's public user data" })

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'slug', 'image_url', 'has_image'].includes(key),
    ),
  ),
)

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
}).annotate({ description: 'An organization invitation with public organization data populated' })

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
).check(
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
).check(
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
).check(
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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['host', 'value', 'required'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['host', 'value', 'record_type', 'automation_disposition', 'required'].includes(key),
    ),
  ),
)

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
})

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
})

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
})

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
})

export type InstanceProtect = Schema.Schema.Type<typeof InstanceProtectSchema>

export const InstanceCommunicationSchema = Schema.Struct({
  object: Schema.Literal('instance_communication'),
  blocked_country_codes: Schema.Array(Schema.String).annotate({
    description:
      "ISO 3166-1 alpha-2 country codes that are blocked for SMS delivery on this instance. Codes that aren't recognized are silently dropped.",
  }),
}).annotate({
  description: 'Per-instance SMS communication settings, including the SMS country blocklist.',
})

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
})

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
).check(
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

export type OrganizationSettings = Schema.Schema.Type<typeof OrganizationSettingsSchema>

export const SvixURLSchema = Schema.StructWithRest(Schema.Struct({ svix_url: Schema.String }), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['svix_url'].includes(key))),
)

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
).check(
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
})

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
})()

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
})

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

export type Organizations = Schema.Schema.Type<typeof OrganizationsSchema>

export const ReassignmentMappingsSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description: 'Mappings from source role keys to destination role keys for role reassignment',
})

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
})()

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
})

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
}).annotate({ description: 'The verification object from an organization domain' })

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
}).annotate({ description: 'An organization domain' })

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['object', 'id', 'url', 'created_at', 'updated_at'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['object', 'id', 'status', 'user_id', 'token', 'url', 'created_at', 'updated_at'].includes(
        key,
      ),
    ),
  ),
)

export type SignInToken = Schema.Schema.Type<typeof SignInTokenSchema>

export const SignUpVerificationSchema = Schema.NullOr(
  Schema.Struct({
    next_action: Schema.optionalKey(Schema.Literals(['needs_prepare', 'needs_attempt', ''])),
    supported_strategies: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
)

export type SignUpVerification = Schema.Schema.Type<typeof SignUpVerificationSchema>

export const SignUpVerificationsSchema = Schema.StructWithRest(
  Schema.Struct({
    email_address: SignUpVerificationSchema,
    phone_number: SignUpVerificationSchema,
    web3_wallet: SignUpVerificationSchema,
    external_account: Schema.NullOr(Schema.Struct({})),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['email_address', 'phone_number', 'web3_wallet', 'external_account'].includes(key),
    ),
  ),
)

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
).check(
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
}).annotate({
  description:
    'The admission and metadata state of a client identified by a Client ID Metadata Document. Null unless `client_id_metadata_document` is true.\n',
})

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
})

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
})()

export type OAuthApplicationWithSecret = Schema.Schema.Type<typeof OAuthApplicationWithSecretSchema>

export const SAMLConnectionAttributeMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    user_id: Schema.String,
    email_address: Schema.String,
    first_name: Schema.String,
    last_name: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['user_id', 'email_address', 'first_name', 'last_name'].includes(key),
    ),
  ),
)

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

export type SAMLConnectionLoginHint = Schema.Schema.Type<typeof SAMLConnectionLoginHintSchema>

export const SAMLConnectionSchema = Schema.Union([Schema.Unknown, Schema.Unknown])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
})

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))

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
})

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['extend_to'].includes(key))),
)

export type ExtendFreeTrialRequest = Schema.Schema.Type<typeof ExtendFreeTrialRequestSchema>

export const PriceTransitionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    from_price_id: Schema.String.annotate({
      description: 'The current price ID of the subscription item.',
    }),
    to_price_id: Schema.String.annotate({ description: 'The target price ID to transition to.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['from_price_id', 'to_price_id'].includes(key)),
  ),
)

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
).check(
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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['object', 'subscription_item', 'transition'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['discount_id'].includes(key))),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total_count'].includes(key)),
  ),
)

export type RoleSets = Schema.Schema.Type<typeof RoleSetsSchema>

export const LogApplicationContextSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The application ID.' }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The application name.' }),
  ),
}).annotate({ description: 'Application context information.' })

export type LogApplicationContext = Schema.Schema.Type<typeof LogApplicationContextSchema>

export const LogDomainContextSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'The domain ID.' })),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The domain name.' }),
  ),
}).annotate({ description: 'Domain context information.' })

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
}).annotate({ description: 'Environment context for the log event.' })

export type LogEnvironmentContext = Schema.Schema.Type<typeof LogEnvironmentContextSchema>

export const LogBrowserContextSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The browser name.' }),
  ),
  version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The browser version.' }),
  ),
}).annotate({ description: 'Browser information.' })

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
}).annotate({ description: 'Geographic location information.' })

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
}).annotate({ description: 'Device information for the log event.' })

export type LogDeviceContext = Schema.Schema.Type<typeof LogDeviceContextSchema>

export const LogContextSchema = Schema.Struct({
  environment: Schema.optionalKey(LogEnvironmentContextSchema),
  device: Schema.optionalKey(Schema.NullOr(LogDeviceContextSchema)),
}).annotate({
  description: 'Context information about the environment and device where the event occurred.',
})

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
}).annotate({ description: 'A log entry representing a recorded event.' })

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
}).annotate({
  description:
    'An event group in the grouped log list: the events of one flow, such\nas a sign-in, shown as a single item.',
})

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
}).annotate({ description: 'One payload field, addressed by dot-path.' })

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
}).annotate({
  description:
    'The payload schema of a log event type: the fields its payload\ncarries, addressed by the dot-paths that `payload_filter` and\n`payload_fields` accept. Field entries use JSON Schema vocabulary\n(`type` is the data type, `enum` the accepted values); the event\ntype identifier lives in `event_type`.',
})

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
}).annotate({
  description:
    'The schema of every log event type the instance can see, sorted by\n`event_type`. Not paginated.',
})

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
})().annotate({
  description:
    'A log entry with the full event payload. Returned by the\nsingle-event endpoint. List responses use Log, whose payload is\nabsent unless specific fields were requested via `payload_fields`.',
})

export type LogWithPayload = Schema.Schema.Type<typeof LogWithPayloadSchema>

export const PaginatedParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const LimitParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const OffsetParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'Secret key, obtained under "API Keys" in the Clerk Dashboard.',
  bearerFormat: 'sk_<environment>_<secret value>',
}

export const WellKnownJWKSResponse = {
  description: 'Get the JSON Web Key Set',
  content: { 'application/json': { schema: JWKSSchema } },
}
export const ClientListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: Schema.Array(ClientSchema) } },
}
export const ClerkErrorsResponse = {
  description: 'Request was not successful',
  content: { 'application/json': { schema: ClerkErrorsSchema } },
}
export const AuthenticationInvalidResponse = {
  description: 'Authentication invalid',
  content: { 'application/json': { schema: ClerkErrorsSchema } },
}
export const DeprecatedEndpointResponse = {
  description: 'The endpoint is considered deprecated and is pending removal.',
  content: { 'application/json': { schema: ClerkErrorsSchema } },
}
export const UnprocessableEntityResponse = {
  description: 'Invalid request parameters',
  content: { 'application/json': { schema: ClerkErrorsSchema } },
}
export const ClientResponse = {
  description: 'Success',
  content: { 'application/json': { schema: ClientSchema } },
}
export const ResourceNotFoundResponse = {
  description: 'Resource not found',
  content: { 'application/json': { schema: ClerkErrorsSchema } },
}
export const Client2Response = {
  description: 'Success',
  content: { 'application/json': { schema: Client2Schema } },
}
export const EmailAddressResponse = {
  description: 'Success',
  content: { 'application/json': { schema: EmailAddressSchema } },
}
export const AuthorizationInvalidResponse = {
  description: 'Authorization invalid',
  content: { 'application/json': { schema: ClerkErrorsSchema } },
}
export const ConflictResponse = {
  description: 'Conflict',
  content: { 'application/json': { schema: ClerkErrorsSchema } },
}
export const DeletedObjectResponse = {
  description: 'Deleted Object',
  content: { 'application/json': { schema: DeletedObjectSchema } },
}
export const VerificationResponseResponse = {
  description:
    'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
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
            ).annotate({ description: 'Unix timestamp (milliseconds) at which the code expires.' }),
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
    },
  },
}
export const PhoneNumberResponse = {
  description: 'Success',
  content: { 'application/json': { schema: PhoneNumberSchema } },
}
export const SessionListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: Schema.Array(SessionSchema) } },
}
export const SessionResponse = {
  description: 'Success',
  content: { 'application/json': { schema: SessionSchema } },
}
export const PaymentRequiredResponse = {
  description: 'Payment required',
  content: { 'application/json': { schema: ClerkErrorsSchema } },
}
export const SessionRefreshResponse = {
  description: 'Success',
  content: { 'application/json': { schema: SessionRefreshSchema } },
}
export const ReverificationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: ReverificationSchema } },
}
export const TemplateListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: Schema.Array(TemplateSchema) } },
}
export const TemplateResponse = {
  description: 'Success',
  content: { 'application/json': { schema: TemplateSchema } },
}
export const LockedResponse = {
  description: 'Locked',
  content: { 'application/json': { schema: ClerkErrorsSchema } },
}
export const TooManyRequestsResponse = {
  description: 'Too many requests',
  content: { 'application/json': { schema: ClerkErrorsSchema } },
}
export const UserListOrCursorPageResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: Schema.Union([Schema.Array(UserSchema), UserCursorPageSchema]) },
  },
}
export const FeatureNotEnabledResponse = {
  description: 'Feature not enabled',
  content: { 'application/json': { schema: ClerkErrorsSchema } },
}
export const UserResponse = {
  description: 'Success',
  content: { 'application/json': { schema: UserSchema } },
}
export const UserCountResponse = {
  description: 'Success',
  content: { 'application/json': { schema: TotalCountSchema } },
}
export const UserListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: Schema.Array(UserSchema) } },
}
export const CommerceSubscriptionResponse = {
  description: 'A commerce subscription.',
  content: { 'application/json': { schema: CommerceSubscriptionSchema } },
}
export const CommerceCreditBalanceResponse = {
  description: "A payer's credit balance.",
  content: { 'application/json': { schema: CommerceCreditBalanceResponseSchema } },
}
export const CommerceCreditLedgerResponse = {
  description: 'A credit ledger entry.',
  content: { 'application/json': { schema: CommerceCreditLedgerResponseSchema } },
}
export const OAuthAccessTokenResponse = {
  description: 'Success',
  content: { 'application/json': { schema: OAuthAccessTokenSchema } },
}
export const OrganizationMembershipsResponse = {
  description: 'A list of organization memberships',
  content: { 'application/json': { schema: OrganizationMembershipsSchema } },
}
export const OrganizationInvitationsWithPublicOrganizationDataResponse = {
  description: 'A list of organization invitations with public organization data',
  content: {
    'application/json': { schema: OrganizationInvitationsWithPublicOrganizationDataSchema },
  },
}
export const TrustedDeviceListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
}
export const TrustedDeviceResponse = {
  description: 'Success',
  content: { 'application/json': { schema: TrustedDeviceSchema } },
}
export const InvitationListResponse = {
  description: 'List of invitations',
  content: { 'application/json': { schema: Schema.Array(InvitationSchema) } },
}
export const InvitationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: InvitationSchema } },
}
export const InvitationRevokedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: (() => {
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
    },
  },
}
export const AllowlistIdentifierListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: Schema.Array(AllowlistIdentifierSchema) } },
}
export const AllowlistIdentifierResponse = {
  description: 'Success',
  content: { 'application/json': { schema: AllowlistIdentifierSchema } },
}
export const BlocklistIdentifierListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: BlocklistIdentifiersSchema } },
}
export const BlocklistIdentifierResponse = {
  description: 'Success',
  content: { 'application/json': { schema: BlocklistIdentifierSchema } },
}
export const InstanceSettingsResponse = {
  description: 'InstanceSettings Server API',
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
}
export const ActorTokenResponse = {
  description: 'Success',
  content: { 'application/json': { schema: ActorTokenSchema } },
}
export const DomainsResponse = {
  description: 'A list of domains',
  content: { 'application/json': { schema: DomainsSchema } },
}
export const DomainResponse = {
  description: 'A domain',
  content: { 'application/json': { schema: DomainSchema } },
}
export const InstanceResponse = {
  description: 'Success',
  content: { 'application/json': { schema: InstanceSchema } },
}
export const InstanceRestrictionsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: InstanceRestrictionsSchema } },
}
export const InstanceProtectResponse = {
  description: 'Success',
  content: { 'application/json': { schema: InstanceProtectSchema } },
}
export const InstanceCommunicationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: InstanceCommunicationSchema } },
}
export const InstanceOAuthApplicationSettingsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: OAuthApplicationSettingsSchema } },
}
export const OrganizationSettingsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: OrganizationSettingsSchema } },
}
export const SvixURLResponse = {
  description: 'Response that contains a temporary Svix URL to access management dashboard',
  content: { 'application/json': { schema: SvixURLSchema } },
}
export const JWTTemplateListResponse = {
  description: 'List of JWT templates',
  content: { 'application/json': { schema: Schema.Array(JWTTemplateSchema) } },
}
export const JWTTemplateResponse = {
  description: 'Success',
  content: { 'application/json': { schema: JWTTemplateSchema } },
}
export const MachineListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: Schema.Struct({
        data: Schema.Array(MachineSchema),
        total_count: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of machines',
        }),
      }),
    },
  },
}
export const MachineCreatedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: (() => {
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
    },
  },
}
export const MachineResponse = {
  description: 'Success',
  content: { 'application/json': { schema: MachineSchema } },
}
export const MachineDeletedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: Schema.Struct({
        object: Schema.Literal('machine').annotate({
          description: "String representing the object's type.",
        }),
        id: Schema.String.annotate({ description: 'The ID of the deleted machine' }),
        deleted: Schema.Literal(true).annotate({
          description: 'Whether the machine was successfully deleted',
        }),
      }),
    },
  },
}
export const MachineSecretKeyResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: Schema.Struct({
        object: Schema.Literal('machine_secret_key').annotate({
          description: "String representing the object's type.",
        }),
        secret: Schema.String.annotate({
          description: 'The secret key for the machine.',
          readOnly: true,
        }),
      }),
    },
  },
}
export const MachineScopeResponse = {
  description: 'Machine scope created successfully for a machine',
  content: { 'application/json': { schema: MachineScopeSchema } },
}
export const MachineScopeDeletedResponse = {
  description: 'Machine scope deleted successfully for a machine',
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
}
export const OrganizationsResponse = {
  description: 'A list of organizations',
  content: { 'application/json': { schema: OrganizationsSchema } },
}
export const OrganizationResponse = {
  description: 'An organization',
  content: { 'application/json': { schema: OrganizationSchema } },
}
export const OrganizationWithLogoResponse = {
  description: 'An organization with a logo URL.',
  content: { 'application/json': { schema: OrganizationWithLogoSchema } },
}
export const OrganizationInvitationsResponse = {
  description: 'A list of organization invitations',
  content: { 'application/json': { schema: OrganizationInvitationsSchema } },
}
export const OrganizationInvitationResponse = {
  description: 'An organization invitation',
  content: { 'application/json': { schema: OrganizationInvitationSchema } },
}
export const RolesResponse = {
  description: 'Success',
  content: { 'application/json': { schema: RolesSchema } },
}
export const RoleResponse = {
  description: 'Success',
  content: { 'application/json': { schema: RoleSchema } },
}
export const OrganizationMembershipResponse = {
  description: 'Success',
  content: { 'application/json': { schema: OrganizationMembershipSchema } },
}
export const OrganizationDomainsResponse = {
  description: 'A list of organization domains',
  content: { 'application/json': { schema: OrganizationDomainsSchema } },
}
export const OrganizationDomainResponse = {
  description: 'An organization domain',
  content: { 'application/json': { schema: OrganizationDomainSchema } },
}
export const ProxyCheckResponse = {
  description: "Health check information about a domain's proxy configuration validation attempt.",
  content: { 'application/json': { schema: ProxyCheckSchema } },
}
export const RedirectURLListResponse = {
  description: 'List of Redirect URLs',
  content: { 'application/json': { schema: Schema.Array(RedirectURLSchema) } },
}
export const RedirectURLResponse = {
  description: 'Success',
  content: { 'application/json': { schema: RedirectURLSchema } },
}
export const SignInTokenResponse = {
  description: 'Success',
  content: { 'application/json': { schema: SignInTokenSchema } },
}
export const SignUpResponse = {
  description: 'Success',
  content: { 'application/json': { schema: SignUpSchema } },
}
export const OAuthApplicationsResponse = {
  description: 'A list of OAuth applications',
  content: { 'application/json': { schema: OAuthApplicationsSchema } },
}
export const OAuthApplicationWithSecretResponse = {
  description: 'An OAuth application with client secret',
  content: { 'application/json': { schema: OAuthApplicationWithSecretSchema } },
}
export const OAuthApplicationResponse = {
  description: 'An OAuth application',
  content: { 'application/json': { schema: OAuthApplicationSchema } },
}
export const SAMLConnectionsResponse = {
  description: 'A list of SAML Connections',
  content: { 'application/json': { schema: SAMLConnectionsSchema } },
}
export const SAMLConnectionResponse = {
  description: 'A SAML Connection',
  content: { 'application/json': { schema: SAMLConnectionSchema } },
}
export const EnterpriseConnectionsResponse = {
  description: 'A list of enterprise connections',
  content: { 'application/json': { schema: EnterpriseConnectionsSchema } },
}
export const EnterpriseConnectionResponse = {
  description: 'An enterprise connection',
  content: { 'application/json': { schema: EnterpriseConnectionSchema } },
}
export const EnterpriseConnectionTestRunsResponse = {
  description: 'A list of enterprise connection test runs',
  content: { 'application/json': { schema: EnterpriseConnectionTestRunsSchema } },
}
export const EnterpriseConnectionTestRunResponse = {
  description: 'A URL to initiate an enterprise connection test run',
  content: { 'application/json': { schema: EnterpriseConnectionTestRunResponseSchema } },
}
export const TestingTokenResponse = {
  description: 'A Testing Token',
  content: { 'application/json': { schema: TestingTokenSchema } },
}
export const WaitlistEntriesResponse = {
  description: 'List of waitlist entries',
  content: {
    'application/json': {
      schema: Schema.Struct({
        data: Schema.Array(WaitlistEntrySchema),
        total_count: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of waitlist entries',
        }),
      }),
    },
  },
}
export const WaitlistEntryResponse = {
  description: 'A Waitlist Entry',
  content: { 'application/json': { schema: WaitlistEntrySchema } },
}
export const CommercePlanListResponse = {
  description: 'A list of commerce plans.',
  content: { 'application/json': { schema: PaginatedCommercePlanResponseSchema } },
}
export const CommerceSubscriptionItemListResponse = {
  description: 'A list of commerce subscription items.',
  content: { 'application/json': { schema: PaginatedCommerceSubscriptionItemResponseSchema } },
}
export const CommerceSubscriptionItemResponse = {
  description: 'A commerce subscription item.',
  content: { 'application/json': { schema: CommerceSubscriptionItemSchema } },
}
export const CommercePriceTransitionResponse = {
  description: 'A commerce price transition.',
  content: { 'application/json': { schema: CommercePriceTransitionResponseSchema } },
}
export const CommerceDiscountRedemptionResponse = {
  description: 'A commerce discount redemption.',
  content: { 'application/json': { schema: CommerceDiscountRedemptionResponseSchema } },
}
export const PermissionsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: PermissionsSchema } },
}
export const PermissionResponse = {
  description: 'Success',
  content: { 'application/json': { schema: PermissionSchema } },
}
export const RoleSetsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: RoleSetsSchema } },
}
export const RoleSetResponse = {
  description: 'Success',
  content: { 'application/json': { schema: RoleSetSchema } },
}
export const LogListResponse = {
  description: 'A list of log entries with cursor-based pagination.',
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
}
export const LogSchemaResponse = {
  description: 'The payload schema of a log event type.',
  content: { 'application/json': { schema: LogSchemaSchema } },
}
export const LogTypeListResponse = {
  description: 'Every log event type the instance can see, with its payload schema.',
  content: { 'application/json': { schema: LogSchemaListSchema } },
}
export const LogReadResponse = {
  description: 'A single log entry with full payload.',
  content: { 'application/json': { schema: LogWithPayloadSchema } },
}

export const getPublicInterstitialHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      frontendApi: Schema.optionalKey(Schema.String),
      frontend_api: Schema.optionalKey(Schema.String),
      publishable_key: Schema.optionalKey(Schema.String),
      proxy_url: Schema.optionalKey(Schema.String),
      domain: Schema.optionalKey(Schema.String),
      sign_in_url: Schema.optionalKey(Schema.String),
      use_domain_for_script: Schema.optionalKey(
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
    }),
  ),
})

export const getJwksHandler = defineHandler({ response: Schema.toStandardSchemaV1(JWKSSchema) })

export const getClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      paginated: Schema.optionalKey(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientSchema)),
})

export const postClientsVerifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        token: Schema.String.annotate({ description: 'A JWT that represents the active client.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['token'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(ClientSchema),
})

export const getClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientSchema),
})

export const postClientsClientIdRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Client2Schema),
})

export const postEmailAddressesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.annotate({ description: 'The ID representing the user' }),
      email_address: Schema.String.annotate({
        description:
          'The new email address. Must adhere to the RFC 5322 specification for email address format.',
      }),
      verified: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'When created, the email address will be marked as verified.',
        }),
      ),
      primary: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description:
            'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
        }),
      ),
      notify_primary_email_address_changed: Schema.NullOr(Schema.Boolean)
        .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
        .annotate({
          description:
            "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmailAddressSchema),
})

export const getEmailAddressesEmailAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmailAddressSchema),
})

export const deleteEmailAddressesEmailAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchEmailAddressesEmailAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      verified: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'The email address will be marked as verified.',
        }),
      ),
      primary: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'Set this email address as the primary email address for the user.',
        }),
      ),
      notify_primary_email_address_changed: Schema.NullOr(Schema.Boolean)
        .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
        .annotate({
          description:
            "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmailAddressSchema),
})

export const postEmailAddressesEmailAddressIdPrepareVerificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
          ).annotate({ description: 'Unix timestamp (milliseconds) at which the code expires.' }),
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
          ['object', 'id', 'status', 'strategy', 'attempts', 'expire_at', 'channel'].includes(key),
        ),
      ),
    ),
  ),
})

export const postEmailAddressesEmailAddressIdAttemptVerificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        verification_id: Schema.String.annotate({
          description:
            'The ID of the verification to check, such as one returned by prepare_verification',
        }),
        code: Schema.String.annotate({
          description: 'The verification code that was sent to the email address',
        }),
        honor_lockout: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['verification_id', 'code', 'honor_lockout'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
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
          ).annotate({ description: 'Unix timestamp (milliseconds) at which the code expires.' }),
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
          ['object', 'id', 'status', 'strategy', 'attempts', 'expire_at', 'channel'].includes(key),
        ),
      ),
    ),
  ),
})

export const putUsersUserIdEmailAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        email_address: Schema.String.annotate({
          description:
            'The new email address. Must adhere to the RFC 5322 specification for email address format.',
        }),
        identification_status: Schema.Literals(['verified', 'reserved', 'unverified'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('verified')))
          .annotate({
            description:
              'Controls the status of the replacement email address. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified email\naddress cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this address.\nPrefer `reserved` unless you specifically need the address left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
          }),
        notify_primary_email_address_changed: Schema.NullOr(Schema.Boolean)
          .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
          .annotate({
            description:
              "If set to `true`, the user's previous primary email address is notified that the\nprimary email address has changed. No notification is sent when the replacement\nis the user's current primary email address. By default, no notification is sent.",
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'email_address',
            'identification_status',
            'notify_primary_email_address_changed',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(EmailAddressSchema),
})

export const putUsersUserIdPhoneNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        phone_number: Schema.String.annotate({
          description:
            'The new phone number. Must adhere to the E.164 standard for phone number format.',
        }),
        identification_status: Schema.Literals(['verified', 'reserved', 'unverified'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('verified')))
          .annotate({
            description:
              'Controls the status of the replacement phone number. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified phone\nnumber cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this number.\nPrefer `reserved` unless you specifically need the number left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['phone_number', 'identification_status'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(PhoneNumberSchema),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      phone_number: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      external_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      username: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      web3_wallet: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      user_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      organization_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      query: Schema.optionalKey(Schema.String),
      email_address_query: Schema.optionalKey(Schema.String),
      phone_number_query: Schema.optionalKey(Schema.String),
      username_query: Schema.optionalKey(Schema.String),
      name_query: Schema.optionalKey(Schema.String),
      banned: Schema.optionalKey(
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
      last_active_at_before: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      last_active_at_after: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      last_active_at_since: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      created_at_before: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      created_at_after: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      last_sign_in_at_before: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      last_sign_in_at_after: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      provider: Schema.optionalKey(Schema.String),
      provider_user_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(10))),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      starting_after: Schema.optionalKey(Schema.String),
      pagination: Schema.optionalKey(Schema.Literals(['offset', 'cursor'])),
      ending_before: Schema.optionalKey(Schema.String),
      remaining_count: Schema.optionalKey(Schema.Literals(['100', '1000', '10000', 'exact'])),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Array(UserSchema), UserCursorPageSchema]),
  ),
})

export const postUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        external_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
          }),
        ),
        first_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The first name to assign to the user',
          }),
        ),
        last_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The last name to assign to the user',
          }),
        ),
        locale: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")',
          }),
        ),
        timezone: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
          }),
        ),
        email_address: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              "Email addresses to add to the user.\nMust be unique across your instance.\nThe first email address will be set as the user's primary email address.\nCreated verified by default; see `email_address_identification_status` to create them reserved.",
          }),
        ),
        email_address_identification_status: Schema.optionalKey(
          Schema.Array(Schema.Literals(['verified', 'reserved'])).annotate({
            description:
              'Controls the status each email address is created with. Runs parallel to\n`email_address`: when provided, it must contain exactly one item per email\naddress, applied by position. When omitted or empty, every email address is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nemail address reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
          }),
        ),
        phone_number: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              "Phone numbers to add to the user.\nMust be unique across your instance.\nThe first phone number will be set as the user's primary phone number.\nCreated verified by default; see `phone_number_identification_status` to create them reserved.",
          }),
        ),
        phone_number_identification_status: Schema.optionalKey(
          Schema.Array(Schema.Literals(['verified', 'reserved'])).annotate({
            description:
              'Controls the status each phone number is created with. Runs parallel to\n`phone_number`: when provided, it must contain exactly one item per phone\nnumber, applied by position. When omitted or empty, every phone number is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nphone number reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
          }),
        ),
        web3_wallet: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              "Web3 wallets to add to the user.\nMust be unique across your instance.\nThe first wallet will be set as the user's primary wallet.",
          }),
        ),
        username: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The username to give to the user.\nIt must be unique across your instance.',
          }),
        ),
        password: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
          }),
        ),
        password_digest: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
          }),
        ),
        password_hasher: Schema.optionalKey(PasswordHasherSchema),
        skip_password_checks: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When set to `true` all password checks are skipped.\nIt is recommended to use this method only when migrating plaintext passwords to Clerk.\nUpon migration the user base should be prompted to pick stronger password.',
          }),
        ),
        skip_password_requirement: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              "When set to `true`, `password` is not required anymore when creating the user and can be omitted.\nThis is useful when you are trying to create a user that doesn't have a password, in an instance that is using passwords.\nPlease note that you cannot use this flag if password is the only way for a user to sign into your instance.",
          }),
        ),
        skip_restriction_checks: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              "When set to `true`, the instance's restrictions are not applied to this user.\nThose settings are the allowlist, the blocklist, blocked disposable email domains and blocked email subaddresses, and they normally reject a matching identifier here just as they do at sign-up.\nUse this when your backend is creating a user it already trusts, such as during a migration or from an admin tool.",
          }),
        ),
        totp_secret: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'In case TOTP is configured on the instance, you can provide the secret to enable it on the newly created user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
          }),
        ),
        backup_codes: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'If Backup Codes are configured on the instance, you can provide them to enable it on the newly created user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
          }),
        ),
        public_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the user, that is visible to both your Frontend and Backend APIs',
          }),
        ),
        private_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description: 'Metadata saved on the user, that is only visible to your Backend API',
          }),
        ),
        unsafe_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
          }),
        ),
        delete_self_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'If enabled, user can delete themselves via FAPI.\n',
          }),
        ),
        legal_accepted_at: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          }),
        ),
        skip_legal_checks: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
          }),
        ),
        skip_user_requirement: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When set to `true`, identification types are not enforced.\nAt least one identification type must be enabled and provided on your instance (email, phone, web3 wallet, or username).\nUsers created without required identification types cannot use those authentication strategies\nIt is not recommended to use this flag unless you need to allow Clerk UI components to prompt for required fields while BAPI creates users with minimal data, or for migration a user to Clerk.',
          }),
        ),
        create_organization_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'If enabled, user can create organizations via FAPI.\n',
          }),
        ),
        create_organizations_limit: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'The maximum number of organizations the user can create. 0 means unlimited.\n',
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          }),
        ),
        bypass_client_trust: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When set to `true`, the user will bypass Device Trust checks during sign-in.',
          }),
        ),
        banned: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When set to `true`, the user is created already banned and cannot sign in.\nRequires the same plan support as the ban user endpoint.',
          }),
        ),
        locked: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When set to `true`, the user is created already locked.\nRequires the user lockout feature to be enabled on the instance.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'external_id',
            'first_name',
            'last_name',
            'locale',
            'timezone',
            'email_address',
            'email_address_identification_status',
            'phone_number',
            'phone_number_identification_status',
            'web3_wallet',
            'username',
            'password',
            'password_digest',
            'password_hasher',
            'skip_password_checks',
            'skip_password_requirement',
            'skip_restriction_checks',
            'totp_secret',
            'backup_codes',
            'public_metadata',
            'private_metadata',
            'unsafe_metadata',
            'delete_self_enabled',
            'legal_accepted_at',
            'skip_legal_checks',
            'skip_user_requirement',
            'create_organization_enabled',
            'create_organizations_limit',
            'created_at',
            'bypass_client_trust',
            'banned',
            'locked',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      phone_number: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      external_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      username: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      web3_wallet: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      user_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      organization_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      query: Schema.optionalKey(Schema.String),
      email_address_query: Schema.optionalKey(Schema.String),
      phone_number_query: Schema.optionalKey(Schema.String),
      username_query: Schema.optionalKey(Schema.String),
      name_query: Schema.optionalKey(Schema.String),
      banned: Schema.optionalKey(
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
      last_active_at_before: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      last_active_at_after: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      last_active_at_since: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      created_at_before: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      created_at_after: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      last_sign_in_at_before: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      last_sign_in_at_after: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      provider: Schema.optionalKey(Schema.String),
      provider_user_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TotalCountSchema),
})

export const getUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        external_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
          }),
        ),
        first_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The first name to assign to the user',
          }),
        ),
        last_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The last name to assign to the user',
          }),
        ),
        locale: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")',
          }),
        ),
        timezone: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
          }),
        ),
        primary_email_address_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The ID of the email address to set as primary.\nIt must be verified, and present on the current user.',
          }),
        ),
        notify_primary_email_address_changed: Schema.NullOr(Schema.Boolean)
          .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
          .annotate({
            description:
              'If set to `true`, the user will be notified that their primary email address has changed.\nBy default, no notification is sent.',
          }),
        primary_phone_number_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The ID of the phone number to set as primary.\nIt must be verified, and present on the current user.',
          }),
        ),
        primary_web3_wallet_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The ID of the web3 wallets to set as primary.\nIt must be verified, and present on the current user.',
          }),
        ),
        username: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The username to give to the user.\nIt must be unique across your instance.',
          }),
        ),
        profile_image_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: "The ID of the image to set as the user's profile image",
          }),
        ),
        password: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
          }),
        ),
        password_digest: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
          }),
        ),
        password_hasher: Schema.optionalKey(PasswordHasherSchema),
        skip_password_checks: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              "Set it to `true` if you're updating the user's password and want to skip any password policy settings check. This parameter can only be used when providing a `password`.",
          }),
        ),
        sign_out_of_other_sessions: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Set to `true` to sign out the user from all their active sessions once their password is updated. This parameter can only be used when providing a `password`.',
          }),
        ),
        reset_device_trust: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              "When set to `true`, also forgets all of the user's devices.\nThe user's next sign-in on any device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nThis parameter can only be used when providing a `password` or `password_digest` and setting `sign_out_of_other_sessions` to `true`. Otherwise, a 422 is returned and the user is not updated.",
          }),
        ),
        reset_client_trust: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Use `reset_device_trust` instead. The devices are forgotten when either parameter is `true`.',
            jsonSchemaDeprecated: true,
          }),
        ),
        totp_secret: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'In case TOTP is configured on the instance, you can provide the secret to enable it on the specific user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
          }),
        ),
        backup_codes: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'If Backup Codes are configured on the instance, you can provide them to enable it on the specific user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
          }),
        ),
        public_metadata: Schema.optionalKey(
          Schema.NullOr(Schema.Unknown).annotate({
            description:
              'Metadata saved on the user, that is visible to both your Frontend and Backend APIs.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
            jsonSchemaDeprecated: true,
          }),
        ),
        private_metadata: Schema.optionalKey(
          Schema.NullOr(Schema.Unknown).annotate({
            description:
              'Metadata saved on the user, that is only visible to your Backend API.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
            jsonSchemaDeprecated: true,
          }),
        ),
        unsafe_metadata: Schema.optionalKey(
          Schema.NullOr(Schema.Unknown).annotate({
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
            jsonSchemaDeprecated: true,
          }),
        ),
        delete_self_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'If true, the user can delete themselves with the Frontend API.',
          }),
        ),
        create_organization_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'If true, the user can create organizations with the Frontend API.',
          }),
        ),
        legal_accepted_at: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          }),
        ),
        skip_legal_checks: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
          }),
        ),
        create_organizations_limit: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'The maximum number of organizations the user can create. 0 means unlimited.',
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          }),
        ),
        bypass_client_trust: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When set to `true`, the user will bypass Device Trust checks during sign-in.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'external_id',
            'first_name',
            'last_name',
            'locale',
            'timezone',
            'primary_email_address_id',
            'notify_primary_email_address_changed',
            'primary_phone_number_id',
            'primary_web3_wallet_id',
            'username',
            'profile_image_id',
            'password',
            'password_digest',
            'password_hasher',
            'skip_password_checks',
            'sign_out_of_other_sessions',
            'reset_device_trust',
            'reset_client_trust',
            'totp_secret',
            'backup_codes',
            'public_metadata',
            'private_metadata',
            'unsafe_metadata',
            'delete_self_enabled',
            'create_organization_enabled',
            'legal_accepted_at',
            'skip_legal_checks',
            'create_organizations_limit',
            'created_at',
            'bypass_client_trust',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersUserIdBanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersUserIdUnbanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersBanHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_ids: Schema.Array(Schema.String)
        .check(Schema.isMinLength(1), Schema.isMaxLength(50))
        .annotate({ description: 'Array of user IDs to ban' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const postUsersUnbanHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_ids: Schema.Array(Schema.String)
        .check(Schema.isMinLength(1), Schema.isMaxLength(50))
        .annotate({ description: 'Array of user IDs to unban' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const postUsersUserIdLockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersUserIdUnlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersUserIdMergeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        from_user_id: Schema.String.annotate({
          description:
            'The ID of the user to merge into the user in the path. This user is deleted.',
        }),
        dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
          description: 'Return the merged user without changing anything.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['from_user_id', 'dry_run'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ user: UserSchema, deleted_user: UserSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['user', 'deleted_user'].includes(key)),
      ),
    ),
  ),
})

export const postUsersUserIdProfileImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteUsersUserIdProfileImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putUsersUserIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        public_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the user, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
          }),
        ),
        private_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the user that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
          }),
        ),
        unsafe_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe existing value will be replaced entirely with the new object.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['public_metadata', 'private_metadata', 'unsafe_metadata'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchUsersUserIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        public_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the user, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
          }),
        ),
        private_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the user that is only visible to your backend.\nThe new object will be merged with the existing value.',
          }),
        ),
        unsafe_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe new object will be merged with the existing value.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['public_metadata', 'private_metadata', 'unsafe_metadata'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersUserIdBillingSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(CommerceSubscriptionSchema),
})

export const getUsersUserIdBillingCreditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(CommerceCreditBalanceResponseSchema),
})

export const postUsersUserIdBillingCreditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(AdjustCreditBalanceRequestSchema),
  response: Schema.toStandardSchemaV1(CommerceCreditLedgerResponseSchema),
})

export const getUsersUserIdOauthAccessTokensProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, provider: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      paginated: Schema.optionalKey(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuthAccessTokenSchema),
})

export const getUsersUserIdOrganizationMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationMembershipsSchema),
})

export const getUsersUserIdOrganizationInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      status: Schema.optionalKey(Schema.Literals(['pending', 'accepted', 'revoked', 'expired'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationInvitationsWithPublicOrganizationDataSchema),
})

export const postUsersUserIdRemovePasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        sign_out_of_other_sessions: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            "Set to `true` to revoke all of the user's active sessions after removing the password.",
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['sign_out_of_other_sessions'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersUserIdVerifyPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        password: Schema.String.annotate({ description: 'The user password to verify' }),
        honor_lockout: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            "When `true`, a wrong password counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the password is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['password', 'honor_lockout'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ verified: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['verified'].includes(key))),
    ),
  ),
})

export const postUsersUserIdVerifyTotpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({ description: 'The TOTP or backup code to verify' }),
        honor_lockout: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['code', 'honor_lockout'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        verified: Schema.optionalKey(Schema.Boolean),
        code_type: Schema.optionalKey(Schema.Literals(['totp', 'backup_code'])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['verified', 'code_type'].includes(key)),
      ),
    ),
  ),
})

export const deleteUsersUserIdMfaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ user_id: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['user_id'].includes(key))),
    ),
  ),
})

export const deleteUsersUserIdBackupCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ user_id: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['user_id'].includes(key))),
    ),
  ),
})

export const deleteUsersUserIdPasskeysPasskeyIdentificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, passkey_identification_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const getUsersUserIdTrustedDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Total number of trusted devices' }),
    }),
  ),
})

export const deleteUsersUserIdTrustedDevicesTrustedDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, trusted_device_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TrustedDeviceSchema),
})

export const deleteUsersUserIdWeb3WalletsWeb3WalletIdentificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, web3_wallet_identification_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const deleteUsersUserIdTotpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ user_id: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['user_id'].includes(key))),
    ),
  ),
})

export const deleteUsersUserIdExternalAccountsExternalAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, external_account_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const postPhoneNumbersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.annotate({ description: 'The ID representing the user' }),
      phone_number: Schema.String.annotate({
        description:
          'The new phone number. Must adhere to the E.164 standard for phone number format.',
      }),
      verified: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'When created, the phone number will be marked as verified.',
        }),
      ),
      primary: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description:
            'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
        }),
      ),
      reserved_for_second_factor: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description:
            'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PhoneNumberSchema),
})

export const getPhoneNumbersPhoneNumberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PhoneNumberSchema),
})

export const deletePhoneNumbersPhoneNumberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchPhoneNumbersPhoneNumberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      verified: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'The phone number will be marked as verified.',
        }),
      ),
      primary: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'Set this phone number as the primary phone number for the user.',
        }),
      ),
      reserved_for_second_factor: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description:
            'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PhoneNumberSchema),
})

export const postPhoneNumbersPhoneNumberIdPrepareVerificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
          ).annotate({ description: 'Unix timestamp (milliseconds) at which the code expires.' }),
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
          ['object', 'id', 'status', 'strategy', 'attempts', 'expire_at', 'channel'].includes(key),
        ),
      ),
    ),
  ),
})

export const postPhoneNumbersPhoneNumberIdAttemptVerificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        verification_id: Schema.String.annotate({
          description:
            'The ID of the verification to check, such as one returned by prepare_verification',
        }),
        code: Schema.String.annotate({
          description: 'The verification code that was sent to the phone number',
        }),
        honor_lockout: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['verification_id', 'code', 'honor_lockout'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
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
          ).annotate({ description: 'Unix timestamp (milliseconds) at which the code expires.' }),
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
          ['object', 'id', 'status', 'strategy', 'attempts', 'expire_at', 'channel'].includes(key),
        ),
      ),
    ),
  ),
})

export const getSessionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Literals([
          'abandoned',
          'active',
          'ended',
          'expired',
          'removed',
          'replaced',
          'revoked',
        ]),
      ),
      paginated: Schema.optionalKey(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SessionSchema)),
})

export const postSessionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.annotate({ description: 'The ID representing the user' }),
      active_organization_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the organization to set as active for this session',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const getSessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const patchSessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        expire_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['expire_at'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const postSessionsSessionIdRefreshHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        expired_token: Schema.String.annotate({
          description:
            'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
        }),
        refresh_token: Schema.String.annotate({
          description:
            "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
        }),
        request_origin: Schema.String.annotate({ description: 'The origin of the request.' }),
        request_headers: Schema.optionalKey(
          Schema.NullOr(Schema.Unknown).annotate({ description: 'The headers of the request.' }),
        ),
        format: Schema.NullOr(Schema.Literals(['token', 'cookie']))
          .pipe(Schema.withDecodingDefault(Effect.succeed('token')))
          .annotate({ description: 'The format of the response.' }),
        request_originating_ip: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'The IP address of the request.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'expired_token',
            'refresh_token',
            'request_origin',
            'request_headers',
            'format',
            'request_originating_ip',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(SessionRefreshSchema),
})

export const getSessionsSessionIdReverificationsReverificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ session_id: Schema.String, reverification_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ReverificationSchema),
})

export const postSessionsSessionIdRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        reset_device_trust: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
        }),
        reset_client_trust: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
          jsonSchemaDeprecated: true,
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['reset_device_trust', 'reset_client_trust'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const postSessionsSessionIdTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      expires_in_seconds: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(30),
            Schema.isLessThanOrEqualTo(315360000),
          ),
        ).annotate({
          description: 'Use this parameter to override the default session token lifetime.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      object: Schema.optionalKey(Schema.Literal('token')),
      jwt: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postSessionsSessionIdTokensTemplateNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ session_id: Schema.String, template_name: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      expires_in_seconds: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(30),
            Schema.isLessThanOrEqualTo(315360000),
          ),
        ).annotate({ description: 'Use this parameter to override the JWT lifetime.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      object: Schema.optionalKey(Schema.Literal('token')),
      jwt: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getTemplatesTemplateTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ template_type: Schema.Literals(['email', 'sms']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      paginated: Schema.optionalKey(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TemplateSchema)),
})

export const getTemplatesTemplateTypeSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TemplateSchema),
})

export const putTemplatesTemplateTypeSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The user-friendly name of the template' }),
        ),
        subject: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The email subject.\nApplicable only to email templates.',
          }),
        ),
        markup: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The editor markup used to generate the body of the template',
          }),
        ),
        body: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The template body before variable interpolation',
          }),
        ),
        delivered_by_clerk: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether Clerk should deliver emails or SMS messages based on the current template',
          }),
        ),
        from_email_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          }),
        ),
        reply_to_email_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'subject',
            'markup',
            'body',
            'delivered_by_clerk',
            'from_email_name',
            'reply_to_email_name',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(TemplateSchema),
})

export const postTemplatesTemplateTypeSlugRevertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TemplateSchema),
})

export const postTemplatesTemplateTypeSlugPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ template_type: Schema.String, slug: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        subject: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The email subject.\nApplicable only to email templates.',
          }),
        ),
        body: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The template body before variable interpolation',
          }),
        ),
        from_email_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          }),
        ),
        reply_to_email_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['subject', 'body', 'from_email_name', 'reply_to_email_name'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postTemplatesTemplateTypeSlugToggleDeliveryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        delivered_by_clerk: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether Clerk should deliver emails or SMS messages based on the current template',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['delivered_by_clerk'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(TemplateSchema),
})

export const getInvitationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['pending', 'accepted', 'revoked', 'expired'])),
      query: Schema.optionalKey(Schema.String),
      email_address: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
      paginated: Schema.optionalKey(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InvitationSchema)),
})

export const postInvitationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        email_address: Schema.String.annotate({
          description: 'The email address the invitation will be sent to',
        }),
        public_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
          }),
        ),
        redirect_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
          }),
        ),
        notify: Schema.NullOr(Schema.Boolean)
          .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
          .annotate({
            description:
              'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          }),
        ignore_existing: Schema.NullOr(Schema.Boolean)
          .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
          .annotate({
            description:
              "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
          }),
        expires_in_days: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(365),
            ),
          ).annotate({
            description:
              'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
          }),
        ),
        template_slug: Schema.optionalKey(
          Schema.Literals(['invitation', 'waitlist_invitation']).annotate({
            description: 'The slug of the email template to use for the invitation email.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'email_address',
            'public_metadata',
            'redirect_url',
            'notify',
            'ignore_existing',
            'expires_in_days',
            'template_slug',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(InvitationSchema),
})

export const postInvitationsBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          email_address: Schema.String.annotate({
            description: 'The email address the invitation will be sent to',
          }),
          public_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
            }),
          ),
          redirect_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
            }),
          ),
          notify: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({
              description:
                'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
            }),
          ignore_existing: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
            }),
          expires_in_days: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(365),
              ),
            ).annotate({
              description:
                'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
            }),
          ),
          template_slug: Schema.Literals(['invitation', 'waitlist_invitation'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('invitation')))
            .annotate({
              description: 'The slug of the email template to use for the invitation email.',
            }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'email_address',
              'public_metadata',
              'redirect_url',
              'notify',
              'ignore_existing',
              'expires_in_days',
              'template_slug',
            ].includes(key),
          ),
        ),
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InvitationSchema)),
})

export const deleteInvitationsInvitationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ invitation_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const postInvitationsInvitationIdRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ invitation_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = InvitationSchema
      const M1 = Schema.Struct({
        revoked: Schema.optionalKey(Schema.Literal(true).annotate({ jsonSchemaExamples: [true] })),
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
  ),
})

export const getOrganizationInvitationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
      status: Schema.optionalKey(Schema.Literals(['pending', 'accepted', 'revoked', 'expired'])),
      query: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationInvitationsWithPublicOrganizationDataSchema),
})

export const getAllowlistIdentifiersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      paginated: Schema.optionalKey(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AllowlistIdentifierSchema)),
})

export const postAllowlistIdentifiersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        identifier: Schema.String.annotate({
          description:
            'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
        }),
        notify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
          description:
            'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['identifier', 'notify'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(AllowlistIdentifierSchema),
})

export const deleteAllowlistIdentifiersIdentifierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ identifier_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const getBlocklistIdentifiersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BlocklistIdentifiersSchema),
})

export const postBlocklistIdentifiersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        identifier: Schema.String.annotate({
          description:
            'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['identifier'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(BlocklistIdentifierSchema),
})

export const deleteBlocklistIdentifiersIdentifierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ identifier_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchBetaFeaturesInstanceSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        restricted_to_allowlist: Schema.NullOr(Schema.Boolean)
          .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
          .annotate({
            description:
              'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
          }),
        from_email_address: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
          }),
        ),
        progressive_sign_up: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
          }),
        ),
        test_mode: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'restricted_to_allowlist',
            'from_email_address',
            'progressive_sign_up',
            'test_mode',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const putBetaFeaturesDomainHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        home_url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The new home URL of the production instance e.g. https://www.example.com',
          }),
        ),
        is_secondary: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the domain is a secondary app.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['home_url', 'is_secondary'].includes(key)),
      ),
    ),
  ),
})

export const postActorTokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        user_id: Schema.String.annotate({ description: 'The ID of the user being impersonated.' }),
        actor: Schema.Struct({
          sub: Schema.String.annotate({ description: 'The ID of the actor.' }),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional actor type. The value `agent` is reserved for agent task sessions and is rejected.',
            }),
          ),
        }).annotate({
          description:
            'The actor payload. It needs to include a sub property which should contain the ID of the actor.\nThis whole payload will be also included in the JWT session token.',
          jsonSchemaExamples: [{ sub: 'user_2OEpKhcCN1Lat9NQ0G6puh7q5Rb' }],
        }),
        expires_in_seconds: Schema.Number.check(Schema.isInt())
          .pipe(Schema.withDecodingDefault(Effect.succeed(3600)))
          .annotate({
            description:
              'Optional parameter to specify the life duration of the actor token in seconds.\nBy default, the duration is 1 hour.',
          }),
        session_max_duration_in_seconds: Schema.Number.check(Schema.isInt())
          .pipe(Schema.withDecodingDefault(Effect.succeed(1800)))
          .annotate({
            description:
              'The maximum duration that the session which will be created by the generated actor token should last.\nBy default, the duration of a session created via an actor token, lasts 30 minutes.',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['user_id', 'actor', 'expires_in_seconds', 'session_max_duration_in_seconds'].includes(
            key,
          ),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(ActorTokenSchema),
})

export const postActorTokensActorTokenIdRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actor_token_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ActorTokenSchema),
})

export const getDomainsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DomainsSchema),
})

export const postDomainsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The new domain name. Can contain the port for development instances.',
      }),
      is_satellite: Schema.Boolean.annotate({
        description:
          'Marks the new domain as satellite. Set to `false` only when migrating a production instance from an active provider domain to a custom domain.',
      }),
      proxy_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. Applicable only to production instances.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DomainSchema),
})

export const deleteDomainsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchDomainsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The new domain name. For development instances, can contain the port,\ni.e `myhostname:3000`. For production instances, must be a valid FQDN,\ni.e `mysite.com`. Cannot contain protocol scheme.',
          }),
        ),
        proxy_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "The full URL of the proxy that will forward requests to Clerk's Frontend API.\nCan only be updated for production instances.",
          }),
        ),
        is_secondary: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['name', 'proxy_url', 'is_secondary'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(DomainSchema),
})

export const getInstanceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InstanceSchema),
})

export const patchInstanceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        test_mode: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
          }),
        ),
        hibp: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether the instance should be using the HIBP service to check passwords for breaches',
          }),
        ),
        support_email: Schema.optionalKey(Schema.NullOr(Schema.String)),
        clerk_js_version: Schema.optionalKey(Schema.NullOr(Schema.String)),
        development_origin: Schema.optionalKey(Schema.NullOr(Schema.String)),
        allowed_origins: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description:
              "For browser-like stacks such as browser extensions, Electron, or Capacitor.js (not officially supported), the instance allowed origins need to be updated with the request origin value. For Chrome extensions popup, background, or service worker pages, the origin is chrome-extension://extension_uuid. For Electron apps using `@clerk/electron`, the origins are the custom renderer scheme registered with `createClerkBridge()`, for example `my-app://renderer`, and, during development, the renderer's dev server origin, for example `http://localhost:5173`. For Capacitor, the origin is capacitor://localhost.\nSend an empty array to remove all allowed origins. A null value leaves the current list unchanged.",
          }),
        ),
        allowed_subdomains: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description:
              "Subdomains of the instance's own domains that may originate requests while `subdomain_allowlist_enabled` is true. Each entry is either an exact host (`app.example.com`) or a wildcard anchored on a host beneath one of the instance's domains (`*.preview.example.com`), which covers every host under that anchor but not the anchor itself.\nEntries are stored folded to lower case with any trailing dot removed, the form the origin check compares against, so entries differing only in those respects are one entry. Entries already stored are not validated again, so a list read back from the instance can always be written again unchanged. Send an empty array to remove all entries. A null value leaves the current list unchanged. Production instances only.",
          }),
        ),
        subdomain_allowlist_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only.",
          }),
        ),
        cookieless_dev: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether the instance should operate in cookieless development mode (i.e. without third-party cookies).\nDeprecated: Please use `url_based_session_syncing` instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
        url_based_session_syncing: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether the instance should use URL-based session syncing in development mode (i.e. without third-party cookies).',
          }),
        ),
        preferred_sign_in_strategy_when_password_required: Schema.optionalKey(
          Schema.NullOr(Schema.Literals(['password', 'otp', ''])).annotate({
            description:
              'When password is required at the instance level, sets the preferred sign-in strategy surfaced to Clerk components. Has no effect when password is not required. Defaults to `password`. Set to an empty string to clear the override.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'test_mode',
            'hibp',
            'support_email',
            'clerk_js_version',
            'development_origin',
            'allowed_origins',
            'allowed_subdomains',
            'subdomain_allowlist_enabled',
            'cookieless_dev',
            'url_based_session_syncing',
            'preferred_sign_in_strategy_when_password_required',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const patchInstanceRestrictionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        allowlist: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        blocklist: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        allowlist_blocklist_disabled_on_sign_in: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        block_email_subaddresses: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        block_disposable_email_domains: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'allowlist',
            'blocklist',
            'allowlist_blocklist_disabled_on_sign_in',
            'block_email_subaddresses',
            'block_disposable_email_domains',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(InstanceRestrictionsSchema),
})

export const getInstanceProtectHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InstanceProtectSchema),
})

export const patchInstanceProtectHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        rules_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Set true to enforce Protect rules on this instance. Set false to stop enforcing and return the instance to its default posture, where traffic is still evaluated in shadow but nothing is blocked. This does not remove the instance from Protect.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['rules_enabled'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(InstanceProtectSchema),
})

export const getInstanceCommunicationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InstanceCommunicationSchema),
})

export const patchInstanceCommunicationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        blocked_country_codes: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/))).check(
              Schema.isMaxLength(250),
              Schema.isUnique(),
            ),
          ).annotate({
            description:
              'ISO 3166-1 alpha-2 country codes to block for SMS delivery. Whole-list replacement. Codes must be uppercase, 2-letter, and unique within the array.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['blocked_country_codes'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(InstanceCommunicationSchema),
})

export const getInstanceOauthApplicationSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OAuthApplicationSettingsSchema),
})

export const patchInstanceOauthApplicationSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        dynamic_oauth_client_registration: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
          }),
        ),
        dynamic_client_allowed_scopes: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description:
              'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
          }),
        ),
        default_scopes: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description:
              'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Accepts built-in keys and current custom catalog keys. `advertised` does not affect eligibility. Duplicate keys, unknown keys, and `offline_access` are rejected. An empty array or null resets to Clerk-provided defaults.\n',
          }),
        ),
        oauth_jwt_access_tokens: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
          }),
        ),
        aud_claim_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
          }),
        ),
        aud_claim_refresh_backfill_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
          }),
        ),
        pkce_required: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
          }),
        ),
        revoke_oauth_grants_on_session_end: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
          }),
        ),
        client_id_metadata_documents_advertised: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
          }),
        ),
        client_id_metadata_documents_only_allow_pre_registered_clients: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
          }),
        ),
        client_id_metadata_documents_block_implicitly_allowed_clients: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'dynamic_oauth_client_registration',
            'dynamic_client_allowed_scopes',
            'default_scopes',
            'oauth_jwt_access_tokens',
            'aud_claim_enabled',
            'aud_claim_refresh_backfill_enabled',
            'pkce_required',
            'revoke_oauth_grants_on_session_end',
            'client_id_metadata_documents_advertised',
            'client_id_metadata_documents_only_allow_pre_registered_clients',
            'client_id_metadata_documents_block_implicitly_allowed_clients',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(OAuthApplicationSettingsSchema),
})

export const postInstanceChangeDomainHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        home_url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The new home URL of the production instance e.g. https://www.example.com',
          }),
        ),
        is_secondary: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['home_url', 'is_secondary'].includes(key)),
      ),
    ),
  ),
})

export const getInstanceOrganizationSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OrganizationSettingsSchema),
})

export const patchInstanceOrganizationSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        max_allowed_memberships: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())),
        ),
        admin_delete_enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        domains_enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        slug_disabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        domains_enrollment_modes: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              "Specify which enrollment modes to enable for your Organization Domains.\nSupported modes are 'automatic_invitation' & 'automatic_suggestion'.",
          }),
        ),
        creator_role_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Specify what the default organization role is for an organization creator.',
          }),
        ),
        domains_default_role_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Specify what the default organization role is for the organization domains.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'enabled',
            'max_allowed_memberships',
            'admin_delete_enabled',
            'domains_enabled',
            'slug_disabled',
            'domains_enrollment_modes',
            'creator_role_id',
            'domains_default_role_id',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSettingsSchema),
})

export const postWebhooksSvixHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SvixURLSchema),
})

export const deleteWebhooksSvixHandler = defineHandler({})

export const postWebhooksSvixUrlHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SvixURLSchema),
})

export const getJwtTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      paginated: Schema.optionalKey(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(JWTTemplateSchema)),
})

export const postJwtTemplatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'JWT template name' }),
      claims: Schema.Struct({}).annotate({ description: 'JWT template claims in JSON format' }),
      lifetime: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(30),
            Schema.isLessThanOrEqualTo(315360000),
          ),
        ).annotate({ description: 'JWT lifetime' }),
      ),
      allowed_clock_skew: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(300),
          ),
        ).annotate({ description: 'JWT allowed clock skew' }),
      ),
      custom_signing_key: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether a custom signing key/algorithm is also provided for this template',
        }),
      ),
      signing_algorithm: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        }),
      ),
      signing_key: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(JWTTemplateSchema),
})

export const getJwtTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  response: Schema.toStandardSchemaV1(JWTTemplateSchema),
})

export const deleteJwtTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchJwtTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'JWT template name' }),
      claims: Schema.Struct({}).annotate({ description: 'JWT template claims in JSON format' }),
      lifetime: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(30),
            Schema.isLessThanOrEqualTo(315360000),
          ),
        ).annotate({ description: 'JWT lifetime' }),
      ),
      allowed_clock_skew: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(300),
          ),
        ).annotate({ description: 'JWT allowed clock skew' }),
      ),
      custom_signing_key: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether a custom signing key/algorithm is also provided for this template',
        }),
      ),
      signing_algorithm: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        }),
      ),
      signing_key: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(JWTTemplateSchema),
})

export const getMachinesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      query: Schema.optionalKey(Schema.String),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(MachineSchema),
      total_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total number of machines',
      }),
    }),
  ),
})

export const postMachinesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'The name of the machine' }),
      scoped_machines: Schema.optionalKey(
        Schema.Array(Schema.String)
          .check(Schema.isMaxLength(150))
          .annotate({
            description:
              'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
          }),
      ),
      default_token_ttl: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(315360000),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(3600)))
        .annotate({
          description:
            'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
  ),
})

export const getMachinesMachineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String })),
  response: Schema.toStandardSchemaV1(MachineSchema),
})

export const deleteMachinesMachineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const patchMachinesMachineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'The name of the machine' }),
      ),
      default_token_ttl: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(315360000),
        ).annotate({
          description:
            'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MachineSchema),
})

export const getMachinesMachineIdSecretKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const postMachinesMachineIdSecretKeyRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      previous_token_ttl: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(28800),
      ).annotate({
        description:
          'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const postMachinesMachineIdScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      to_machine_id: Schema.String.annotate({
        description: 'The ID of the machine that will be scoped to the current machine',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MachineScopeSchema),
})

export const deleteMachinesMachineIdScopesOtherMachineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ machine_id: Schema.String, other_machine_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getOrganizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_members_count: Schema.optionalKey(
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
      include_missing_member_with_elevated_permissions: Schema.optionalKey(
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
      query: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      organization_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationsSchema),
})

export const postOrganizationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description:
          'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
      }),
      created_by: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The ID of the User who will become the administrator for the new organization',
        }),
      ),
      private_metadata: Schema.optionalKey(
        Schema.NullOr(Schema.Unknown).annotate({
          description: 'Metadata saved on the organization, accessible only from the Backend API',
        }),
      ),
      public_metadata: Schema.optionalKey(
        Schema.NullOr(Schema.Unknown).annotate({
          description:
            'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
        }),
      ),
      slug: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
        }),
      ),
      max_allowed_memberships: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ).annotate({
          description: 'The maximum number of memberships allowed for this organization',
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        }),
      ),
      role_set_key: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_members_count: Schema.optionalKey(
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
      include_missing_member_with_elevated_permissions: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const deleteOrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchOrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        public_metadata: Schema.optionalKey(
          Schema.NullOr(Schema.Unknown).annotate({
            description:
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
            jsonSchemaDeprecated: true,
          }),
        ),
        private_metadata: Schema.optionalKey(
          Schema.NullOr(Schema.Unknown).annotate({
            description:
              'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
            jsonSchemaDeprecated: true,
          }),
        ),
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
          }),
        ),
        slug: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The new slug of the organization, which needs to be unique in the instance',
          }),
        ),
        max_allowed_memberships: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({
            description: 'The maximum number of memberships allowed for this organization',
          }),
        ),
        admin_delete_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'If true, an admin can delete this organization with the Frontend API.',
          }),
        ),
        self_serve_sso_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether this organization can configure self-serve enterprise SSO.',
          }),
        ),
        self_serve_directory_sync_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether this organization can configure self-serve Directory Sync (SCIM).',
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          }),
        ),
        role_set_key: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
          }),
        ),
        reassignment_mappings: Schema.optionalKey(
          Schema.NullOr(ReassignmentMappingsSchema).annotate({
            description:
              "Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.\nEvery role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.\nMapping a role that both role sets include moves its members to the destination role.\nMemberships are reassigned asynchronously after the response.",
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'public_metadata',
            'private_metadata',
            'name',
            'slug',
            'max_allowed_memberships',
            'admin_delete_enabled',
            'self_serve_sso_enabled',
            'self_serve_directory_sync_enabled',
            'created_at',
            'role_set_key',
            'reassignment_mappings',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const putOrganizationsOrganizationIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        public_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
          }),
        ),
        private_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['public_metadata', 'private_metadata'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const patchOrganizationsOrganizationIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        public_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
          }),
        ),
        private_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['public_metadata', 'private_metadata'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const putOrganizationsOrganizationIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      uploader_user_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the user that will be credited with the image upload.',
        }),
      ),
      file: Schema.instanceOf(File),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationWithLogoSchema),
})

export const deleteOrganizationsOrganizationIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getOrganizationsOrganizationIdBillingSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  response: Schema.toStandardSchemaV1(CommerceSubscriptionSchema),
})

export const getOrganizationsOrganizationIdBillingCreditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  response: Schema.toStandardSchemaV1(CommerceCreditBalanceResponseSchema),
})

export const postOrganizationsOrganizationIdBillingCreditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  json: Schema.toStandardSchemaV1(AdjustCreditBalanceRequestSchema),
  response: Schema.toStandardSchemaV1(CommerceCreditLedgerResponseSchema),
})

export const getOrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['pending', 'accepted', 'revoked', 'expired'])),
      email_address: Schema.optionalKey(Schema.String),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationInvitationsSchema),
})

export const postOrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address: Schema.String.annotate({
        description:
          'The email address of the new member that is going to be invited to the organization',
      }),
      inviter_user_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
        }),
      ),
      role: Schema.String.annotate({
        description: 'The role of the new member in the organization',
      }),
      public_metadata: Schema.optionalKey(
        Schema.NullOr(Schema.Unknown).annotate({
          description:
            'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
        }),
      ),
      private_metadata: Schema.optionalKey(
        Schema.NullOr(Schema.Unknown).annotate({
          description:
            'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
        }),
      ),
      redirect_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
        }),
      ),
      expires_in_days: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(365),
          ),
        ).annotate({
          description:
            'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
        }),
      ),
      notify: Schema.NullOr(Schema.Boolean)
        .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
        .annotate({
          description:
            'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationInvitationSchema),
})

export const postOrganizationsOrganizationIdInvitationsBulkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        email_address: Schema.String.annotate({
          description:
            'The email address of the new member that is going to be invited to the organization',
        }),
        inviter_user_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
          }),
        ),
        role: Schema.String.annotate({
          description: 'The role of the new member in the organization',
        }),
        public_metadata: Schema.optionalKey(
          Schema.NullOr(Schema.Unknown).annotate({
            description:
              'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
          }),
        ),
        private_metadata: Schema.optionalKey(
          Schema.NullOr(Schema.Unknown).annotate({
            description:
              'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
          }),
        ),
        redirect_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
          }),
        ),
        expires_in_days: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(365),
            ),
          ).annotate({
            description:
              'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
          }),
        ),
        notify: Schema.NullOr(Schema.Boolean)
          .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
          .annotate({
            description:
              'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          }),
      }),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  ),
  response: Schema.toStandardSchemaV1(OrganizationInvitationsSchema),
})

export const getOrganizationsOrganizationIdInvitationsPendingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationInvitationsSchema),
})

export const getOrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization_id: Schema.String, invitation_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationInvitationSchema),
})

export const postOrganizationsOrganizationIdInvitationsInvitationIdRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization_id: Schema.String, invitation_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      requesting_user_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationInvitationSchema),
})

export const getOrganizationsOrganizationIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order_by: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      email_address: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      phone_number: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      username: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      web3_wallet: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      role: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      query: Schema.optionalKey(Schema.String),
      email_address_query: Schema.optionalKey(Schema.String),
      phone_number_query: Schema.optionalKey(Schema.String),
      username_query: Schema.optionalKey(Schema.String),
      name_query: Schema.optionalKey(Schema.String),
      last_active_at_before: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      last_active_at_after: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      created_at_before: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      created_at_after: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationMembershipsSchema),
})

export const postOrganizationsOrganizationIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.annotate({
        description:
          'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
      }),
      role: Schema.String.annotate({
        description: 'The role that the new member will have in the organization.',
      }),
      public_metadata: Schema.optionalKey(
        Schema.NullOr(Schema.Unknown).annotate({
          description:
            'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
        }),
      ),
      private_metadata: Schema.optionalKey(
        Schema.NullOr(Schema.Unknown).annotate({
          description:
            'Metadata saved on the organization membership that is only visible to your backend.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationMembershipSchema),
})

export const deleteOrganizationsOrganizationIdMembershipsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationMembershipSchema),
})

export const patchOrganizationsOrganizationIdMembershipsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.String.annotate({ description: 'The new role of the given membership.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationMembershipSchema),
})

export const patchOrganizationsOrganizationIdMembershipsUserIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        public_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
          }),
        ),
        private_metadata: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['public_metadata', 'private_metadata'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(OrganizationMembershipSchema),
})

export const getOrganizationsOrganizationIdDomainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      verified: Schema.optionalKey(Schema.String),
      enrollment_mode: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationDomainsSchema),
})

export const postOrganizationsOrganizationIdDomainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the new domain' }),
        ),
        enrollment_mode: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
          }),
        ),
        verified: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: "The status of domain's verification. Defaults to true",
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['name', 'enrollment_mode', 'verified'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(OrganizationDomainSchema),
})

export const deleteOrganizationsOrganizationIdDomainsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchOrganizationsOrganizationIdDomainsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      enrollment_mode: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
        }),
      ),
      verified: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: "The status of the domain's verification",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationDomainSchema),
})

export const postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnershipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationDomainSchema),
})

export const getOrganizationRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(RolesSchema),
})

export const postOrganizationRolesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'The name of the new organization role' }),
        key: Schema.String.annotate({
          description:
            "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
        }),
        description: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Optional description for the role',
          }),
        ),
        permissions: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description: 'Array of permission IDs to assign to the role',
          }),
        ),
        include_in_initial_role_set: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether this role should be included in the initial role set',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['name', 'key', 'description', 'permissions', 'include_in_initial_role_set'].includes(
            key,
          ),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const getOrganizationRolesOrganizationRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_role_id: Schema.String })),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const deleteOrganizationRolesOrganizationRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_role_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchOrganizationRolesOrganizationRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_role_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The new name for the organization role',
        }),
      ),
      key: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Optional description for the role' }),
      ),
      permissions: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.String)).annotate({
          description:
            'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const postOrganizationRolesOrganizationRoleIdPermissionsPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization_role_id: Schema.String, permission_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organization_role_id: Schema.String, permission_id: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(RoleSchema),
  })

export const getOrganizationDomainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      organization_id: Schema.optionalKey(Schema.String),
      verified: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      enrollment_mode: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'manual_invitation',
                'automatic_invitation',
                'automatic_suggestion',
                'enterprise_sso',
                '-manual_invitation',
                '-automatic_invitation',
                '-automatic_suggestion',
                '-enterprise_sso',
              ]),
            ),
          ),
        ),
      ),
      query: Schema.optionalKey(Schema.String),
      domains: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationDomainsSchema),
})

export const postProxyChecksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the domain that will be updated.' }),
      ),
      proxy_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProxyCheckSchema),
})

export const getRedirectUrlsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      paginated: Schema.optionalKey(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RedirectURLSchema)),
})

export const postRedirectUrlsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.annotate({
        description:
          'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(RedirectURLSchema),
})

export const getRedirectUrlsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RedirectURLSchema),
})

export const deleteRedirectUrlsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const postSignInTokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.annotate({
        description: 'The ID of the user that can use the newly created sign in token',
      }),
      org_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The ID of the organization to activate when the user signs in.\nOrganizations must be enabled for the instance, and the user must be a member of the organization.',
        }),
      ),
      expires_in_seconds: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ).annotate({
          description:
            'Optional parameter to specify the life duration of the sign in token in seconds.\nBy default, the duration is 30 days, or 10 minutes when `second_factor_verification` is set.',
        }),
      ),
      second_factor_verification: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['fresh', 'stale'])).annotate({
          description:
            "Optional parameter that lets a user with a second factor enabled complete the sign in without being prompted for it.\nWhen omitted, redeeming the token completes only the first factor, and the user must still complete their second factor.\n`fresh`: the second factor is treated as verified at sign in. The session token's `fva` claim reports a second factor age of 0.\n`stale`: the second factor is treated as unverified. The session token's `fva` claim reports the maximum second factor age of 99999, so any reverification that requires a second factor prompts the user to complete one.\nHas no effect for users without a second factor enabled.\nA token created with this parameter signs in a user with a second factor enabled without prompting for it, so `expires_in_seconds` defaults to 10 minutes. We recommend keeping it short.",
        }),
      ),
      honor_lockout: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'When `true`, creating the token is rejected with a `user_locked` error if the user is locked, and so is redeeming it. A token rejected on redemption stays pending and can be redeemed once the user is unlocked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SignInTokenSchema),
})

export const postSignInTokensSignInTokenIdRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sign_in_token_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SignInTokenSchema),
})

export const getSignUpsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SignUpSchema),
})

export const patchSignUpsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      external_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
        }),
      ),
      custom_action: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'If true, the sign-up will be marked as a custom action.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SignUpSchema),
})

export const getOauthApplicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('+created_at'))),
      name_query: Schema.optionalKey(Schema.String),
      client_id_metadata_document: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuthApplicationsSchema),
})

export const postOauthApplicationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
        }),
      ),
      client_id_metadata_document_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
          jsonSchemaExamples: ['https://mcp-client.example.com/oauth/client-metadata.json'],
        }),
      ),
      redirect_uris: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.String)).annotate({
          description: 'An array of redirect URIs of the new OAuth application',
        }),
      ),
      callback_url: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
        ).annotate({
          description: 'The callback URL of the new OAuth application',
          jsonSchemaDeprecated: true,
        }),
      ),
      scopes: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed('profile email')))
        .annotate({
          description:
            "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
          jsonSchemaExamples: ['profile email public_metadata'],
        }),
      consent_screen_enabled: Schema.NullOr(Schema.Boolean)
        .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
        .annotate({
          description: 'True to enable a consent screen to display in the authentication flow.',
        }),
      pkce_required: Schema.NullOr(Schema.Boolean)
        .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
        .annotate({ description: 'True to require the Proof Key of Code Exchange (PKCE) flow.' }),
      audience_uri: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
        }),
      ),
      token_exchange_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
        }),
      ),
      adopt_audience_resource: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
        }),
      ),
      device_authorization_grant_enabled: Schema.NullOr(Schema.Boolean)
        .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
        .annotate({
          description:
            'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
        }),
      public: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description:
            'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuthApplicationWithSecretSchema),
})

export const getOauthApplicationsOauthApplicationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuthApplicationSchema),
})

export const deleteOauthApplicationsOauthApplicationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchOauthApplicationsOauthApplicationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The new name of the OAuth application.\nMax length: 256',
          }),
        ),
        redirect_uris: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description: 'An array of redirect URIs of the new OAuth application',
          }),
        ),
        callback_url: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description: 'The new callback URL of the OAuth application',
            jsonSchemaDeprecated: true,
          }),
        ),
        scopes: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description:
              "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
            jsonSchemaExamples: ['profile email offline_access public_metadata private_metadata'],
          }),
        ),
        consent_screen_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
          }),
        ),
        pkce_required: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'True to require the Proof Key of Code Exchange (PKCE) flow.',
          }),
        ),
        audience_uri: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
          }),
        ),
        token_exchange_enabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
          }),
        ),
        adopt_audience_resource: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
          }),
        ),
        device_authorization_grant_enabled: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
          }),
        ),
        public: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'redirect_uris',
            'callback_url',
            'scopes',
            'consent_screen_enabled',
            'pkce_required',
            'audience_uri',
            'token_exchange_enabled',
            'adopt_audience_resource',
            'device_authorization_grant_enabled',
            'public',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(OAuthApplicationSchema),
})

export const putOauthApplicationsOauthApplicationIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      uploader_user_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the user that will be credited with the image upload.',
        }),
      ),
      file: Schema.instanceOf(File),
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuthApplicationSchema),
})

export const postOauthApplicationsOauthApplicationIdRotateSecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuthApplicationWithSecretSchema),
})

export const postOauthApplicationsOauthApplicationIdRevokeTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        token: Schema.String.annotate({
          description:
            'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['token'].includes(key))),
    ),
  ),
})

export const postOauthApplicationsAccessTokensVerifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The access token to verify.',
          jsonSchemaExamples: ['XXXXXXXXXXXXXX'],
        }),
      ),
      secret: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The access token to verify. This is deprecated, use `access_token` instead.',
          jsonSchemaExamples: ['XXXXXXXXXXXXXX'],
          jsonSchemaDeprecated: true,
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.StructWithRest(
        Schema.Struct({
          object: Schema.Literal('clerk_idp_oauth_access_token').annotate({
            jsonSchemaExamples: ['clerk_idp_oauth_access_token'],
          }),
          id: Schema.String.check(Schema.isPattern(/^oat_[0-9A-Fa-f]{32}$/)).annotate({
            jsonSchemaExamples: ['oat_0ef5a7a33d87ed87ee7954c845d80450'],
          }),
          client_id: Schema.String.annotate({
            jsonSchemaExamples: ['client_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
          }),
          subject: Schema.String.check(Schema.isPattern(/^user_\w{27}$/)).annotate({
            jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
          }),
          scopes: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['read', 'write']] }),
          aud: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The audiences of the access token. Omitted when no audience is set.',
              jsonSchemaExamples: [['https://api.example.com']],
            }),
          ),
          act: Schema.optionalKey(
            Schema.Struct({
              iss: Schema.optionalKey(Schema.String),
              sub: Schema.String,
              act: Schema.optionalKey(
                Schema.Struct({ iss: Schema.optionalKey(Schema.String), sub: Schema.String }),
              ),
            }).annotate({
              description:
                'The actor chain of an access token issued by an OAuth 2.0 Token Exchange (RFC 8693 section 4.1). Omitted for other access tokens.',
              jsonSchemaExamples: [
                {
                  iss: 'https://clerk.example.com',
                  sub: 'client_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
                  act: {
                    iss: 'https://clerk.example.com',
                    sub: 'client_3yiGkFJ6Y3rXSwuW24CaTk9I7El',
                  },
                },
              ],
            }),
          ),
          org_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The default organization of the grant. Omitted when the grant has none.',
            }),
          ),
          granted_orgs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                name: Schema.String,
              }),
            ).annotate({
              description:
                'The organizations the user granted in one consent, default first. Present only when two or more were granted.',
            }),
          ),
          revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          revocation_reason: Schema.NullOr(Schema.String).annotate({
            jsonSchemaExamples: ['Revoked by user'],
          }),
          expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          expiration: Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [1716883200] }),
          created_at: Schema.Number.annotate({ jsonSchemaExamples: [1716883200] }),
          updated_at: Schema.Number.annotate({ jsonSchemaExamples: [1716883200] }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'object',
              'id',
              'client_id',
              'subject',
              'scopes',
              'aud',
              'act',
              'org_id',
              'granted_orgs',
              'revoked',
              'revocation_reason',
              'expired',
              'expiration',
              'created_at',
              'updated_at',
            ].includes(key),
          ),
        ),
      ),
      Schema.StructWithRest(
        Schema.Struct({
          active: Schema.Literal(false).annotate({
            description: 'Indicates that a JWT access token is not active (expired)',
            jsonSchemaExamples: [false],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['active'].includes(key))),
      ),
    ]),
  ),
})

export const getSamlConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      query: Schema.optionalKey(Schema.String),
      order_by: Schema.optionalKey(Schema.String),
      organization_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SAMLConnectionsSchema),
})

export const postSamlConnectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])),
  response: Schema.toStandardSchemaV1(SAMLConnectionSchema),
})

export const getSamlConnectionsSamlConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ saml_connection_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SAMLConnectionSchema),
})

export const deleteSamlConnectionsSamlConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ saml_connection_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchSamlConnectionsSamlConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ saml_connection_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The name of the new SAML Connection',
          }),
        ),
        domain: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The domain to use for the new SAML Connection',
            jsonSchemaDeprecated: true,
          }),
        ),
        domains: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description: 'A list of the domains on use for the SAML connection',
          }),
        ),
        idp_entity_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The Entity ID as provided by the IdP',
          }),
        ),
        idp_sso_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The SSO URL as provided by the IdP',
          }),
        ),
        idp_certificate: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
            jsonSchemaDeprecated: true,
          }),
        ),
        idp_certificates: Schema.optionalKey(
          Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(5))
            .annotate({
              description:
                "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
            }),
        ),
        idp_metadata_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
          }),
        ),
        idp_metadata: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
          }),
        ),
        organization_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The ID of the organization to which users of this SAML Connection will be added',
          }),
        ),
        attribute_mapping: Schema.optionalKey(
          Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                user_id: Schema.optionalKey(Schema.String),
                email_address: Schema.optionalKey(Schema.String),
                first_name: Schema.optionalKey(Schema.String),
                last_name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['user_id', 'email_address', 'first_name', 'last_name'].includes(key),
                ),
              ),
            ),
          ).annotate({
            description:
              "Define the attribute name mapping between Identity Provider and Clerk's user properties",
          }),
        ),
        active: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Activate or de-activate the SAML Connection',
          }),
        ),
        sync_user_attributes: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: "Controls whether to update the user's attributes in each sign-in",
          }),
        ),
        allow_subdomains: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Allow users with an email address subdomain to use this connection in order to authenticate',
          }),
        ),
        allow_idp_initiated: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Enable or deactivate IdP-initiated flows',
          }),
        ),
        disable_additional_identifications: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Enable or deactivate additional identifications',
          }),
        ),
        allow_organization_account_linking: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether this connection supports account linking via organization membership',
          }),
        ),
        force_authn: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Enable or deactivate ForceAuthn' }),
        ),
        login_hint: Schema.optionalKey(
          Schema.NullOr(
            Schema.StructWithRest(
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
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['mode', 'source'].includes(key)),
              ),
            ),
          ).annotate({
            description: 'Configuration for the login_hint sent to the IdP on SSO sign-in',
          }),
        ),
        consent_verified_domains_deletion: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'domain',
            'domains',
            'idp_entity_id',
            'idp_sso_url',
            'idp_certificate',
            'idp_certificates',
            'idp_metadata_url',
            'idp_metadata',
            'organization_id',
            'attribute_mapping',
            'active',
            'sync_user_attributes',
            'allow_subdomains',
            'allow_idp_initiated',
            'disable_additional_identifications',
            'allow_organization_account_linking',
            'force_authn',
            'login_hint',
            'consent_verified_domains_deletion',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(SAMLConnectionSchema),
})

export const getEnterpriseConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      organization_id: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(EnterpriseConnectionsSchema),
})

export const postEnterpriseConnectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'The display name of the connection' }),
        provider: Schema.Literals([
          'saml_custom',
          'saml_okta',
          'saml_google',
          'saml_microsoft',
          'oidc_custom',
          'oidc_github_enterprise',
          'oidc_gitlab',
        ]).annotate({
          description:
            'The identity provider (e.g. saml_custom, oidc_custom, oidc_github_enterprise, oidc_gitlab)',
        }),
        domains: Schema.Array(Schema.String)
          .check(Schema.isMinLength(1))
          .annotate({
            description:
              'Domains associated with the enterprise connection (required; at least one). Values are normalized to lowercase. Each domain must be a valid fully qualified domain name.',
          }),
        organization_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Organization ID when the connection is linked to an organization',
          }),
        ),
        allow_organization_account_linking: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether this connection supports account linking via organization membership',
          }),
        ),
        active: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether the enterprise connection is active. When true, IdP metadata must be provided via the `saml` object.',
          }),
        ),
        saml: Schema.optionalKey(
          Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                idp_entity_id: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'IdP entity ID' }),
                ),
                idp_sso_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'IdP SSO URL' }),
                ),
                idp_certificate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                    jsonSchemaDeprecated: true,
                  }),
                ),
                idp_certificates: Schema.optionalKey(
                  Schema.Array(Schema.String)
                    .check(Schema.isMinLength(1), Schema.isMaxLength(5))
                    .annotate({
                      description:
                        "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                    }),
                ),
                idp_metadata_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'URL to IdP metadata' }),
                ),
                idp_metadata: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Raw IdP metadata XML' }),
                ),
                attribute_mapping: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.StructWithRest(
                      Schema.Struct({
                        user_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        email_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['user_id', 'email_address', 'first_name', 'last_name'].includes(key),
                        ),
                      ),
                    ),
                  ).annotate({ description: 'Attribute mapping for SAML attributes' }),
                ),
                allow_subdomains: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                allow_idp_initiated: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                force_authn: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                login_hint: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.StructWithRest(
                      Schema.Struct({
                        mode: Schema.Literals([
                          'email_address',
                          'custom_attribute',
                          'off',
                        ]).annotate({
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
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['mode', 'source'].includes(key)),
                      ),
                    ),
                  ).annotate({
                    description: 'Configuration for the login_hint sent to the IdP on SSO sign-in',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'idp_entity_id',
                    'idp_sso_url',
                    'idp_certificate',
                    'idp_certificates',
                    'idp_metadata_url',
                    'idp_metadata',
                    'attribute_mapping',
                    'allow_subdomains',
                    'allow_idp_initiated',
                    'force_authn',
                    'login_hint',
                  ].includes(key),
                ),
              ),
            ),
          ).annotate({
            description:
              'SAML connection-specific properties. Only applied when the enterprise connection uses SAML (e.g. provider is saml_custom).\nUse this to set IdP configuration, attribute mapping, and other SAML-specific settings at creation time.',
          }),
        ),
        oidc: Schema.optionalKey(
          Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                client_id: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'OIDC client ID' }),
                ),
                client_secret: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'OIDC client secret' }),
                ),
                discovery_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'OIDC discovery URL' }),
                ),
                auth_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'OIDC authorization URL' }),
                ),
                token_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'OIDC token URL' }),
                ),
                user_info_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'OIDC userinfo URL' }),
                ),
                requires_pkce: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'Whether PKCE is required (must be true for public clients with no client secret)',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'client_id',
                    'client_secret',
                    'discovery_url',
                    'auth_url',
                    'token_url',
                    'user_info_url',
                    'requires_pkce',
                  ].includes(key),
                ),
              ),
            ),
          ).annotate({
            description:
              'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. provider is oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
          }),
        ),
        custom_attributes: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ description: 'Display name for the custom attribute' }),
                key: Schema.String.check(
                  Schema.isPattern(/^[^_][A-Za-z0-9_-]*$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({
                  description: "Key used to store the attribute in the user's metadata",
                }),
                sso_path: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Path to extract the attribute value from SSO claims',
                  }),
                ),
                scim_path: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'GJSON path to extract the attribute value from SCIM user resources',
                  }),
                ),
                directory_path: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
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
                  [
                    'name',
                    'key',
                    'sso_path',
                    'scim_path',
                    'directory_path',
                    'multi_valued',
                  ].includes(key),
                ),
              ),
            ),
          ).annotate({
            description:
              "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'provider',
            'domains',
            'organization_id',
            'allow_organization_account_linking',
            'active',
            'saml',
            'oidc',
            'custom_attributes',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(EnterpriseConnectionSchema),
})

export const getEnterpriseConnectionsEnterpriseConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterprise_connection_id: Schema.String })),
  response: Schema.toStandardSchemaV1(EnterpriseConnectionSchema),
})

export const deleteEnterpriseConnectionsEnterpriseConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterprise_connection_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchEnterpriseConnectionsEnterpriseConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterprise_connection_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The display name of the enterprise connection',
          }),
        ),
        domains: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description:
              'Domains associated with the enterprise connection. Values are normalized to lowercase.\nEmpty array means ignored (no change); non-empty array means set domains to the given list (replaces existing).',
          }),
        ),
        active: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether the enterprise connection is active. When set to true (enabling), any existing verified organization domains for the same domain(s) will be removed so the connection can be enabled.',
          }),
        ),
        sync_user_attributes: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether to sync user attributes on sign-in',
          }),
        ),
        disable_additional_identifications: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether to disable additional identifications',
          }),
        ),
        allow_organization_account_linking: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Whether this connection supports account linking via organization membership',
          }),
        ),
        organization_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Organization ID to link to this enterprise connection. Only linking is supported; sending this field sets or changes the linked organization. There is no way to unlink an organization once linked.',
          }),
        ),
        saml: Schema.optionalKey(
          Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Display name of the SAML connection',
                  }),
                ),
                idp_entity_id: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'IdP entity ID' }),
                ),
                idp_sso_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'IdP SSO URL' }),
                ),
                idp_certificate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                    jsonSchemaDeprecated: true,
                  }),
                ),
                idp_certificates: Schema.optionalKey(
                  Schema.Array(Schema.String)
                    .check(Schema.isMinLength(1), Schema.isMaxLength(5))
                    .annotate({
                      description:
                        "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                    }),
                ),
                idp_metadata_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'URL to IdP metadata' }),
                ),
                idp_metadata: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Raw IdP metadata XML' }),
                ),
                attribute_mapping: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.StructWithRest(
                      Schema.Struct({
                        user_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        email_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['user_id', 'email_address', 'first_name', 'last_name'].includes(key),
                        ),
                      ),
                    ),
                  ).annotate({ description: 'Attribute mapping for SAML attributes' }),
                ),
                allow_subdomains: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                allow_idp_initiated: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                force_authn: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                login_hint: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.StructWithRest(
                      Schema.Struct({
                        mode: Schema.Literals([
                          'email_address',
                          'custom_attribute',
                          'off',
                        ]).annotate({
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
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['mode', 'source'].includes(key)),
                      ),
                    ),
                  ).annotate({
                    description: 'Configuration for the login_hint sent to the IdP on SSO sign-in',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'name',
                    'idp_entity_id',
                    'idp_sso_url',
                    'idp_certificate',
                    'idp_certificates',
                    'idp_metadata_url',
                    'idp_metadata',
                    'attribute_mapping',
                    'allow_subdomains',
                    'allow_idp_initiated',
                    'force_authn',
                    'login_hint',
                  ].includes(key),
                ),
              ),
            ),
          ).annotate({
            description:
              'SAML connection-specific properties. Only applied when the enterprise connection uses SAML.\nUse this to update IdP configuration, attribute mapping, and other SAML-specific settings.',
          }),
        ),
        oidc: Schema.optionalKey(
          Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                client_id: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'OIDC client ID' }),
                ),
                client_secret: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'OIDC client secret' }),
                ),
                discovery_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'OIDC discovery URL' }),
                ),
                auth_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'OIDC authorization URL' }),
                ),
                token_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'OIDC token URL' }),
                ),
                user_info_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'OIDC userinfo URL' }),
                ),
                requires_pkce: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'Whether PKCE is required (must be true for public clients with no client secret)',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'client_id',
                    'client_secret',
                    'discovery_url',
                    'auth_url',
                    'token_url',
                    'user_info_url',
                    'requires_pkce',
                  ].includes(key),
                ),
              ),
            ),
          ).annotate({
            description:
              'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
          }),
        ),
        custom_attributes: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ description: 'Display name for the custom attribute' }),
                  key: Schema.String.check(
                    Schema.isPattern(/^[^_][A-Za-z0-9_-]*$/),
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({
                    description: "Key used to store the attribute in the user's metadata",
                  }),
                  sso_path: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Path to extract the attribute value from SSO claims',
                    }),
                  ),
                  scim_path: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'GJSON path to extract the attribute value from SCIM user resources',
                    }),
                  ),
                  directory_path: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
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
                    [
                      'name',
                      'key',
                      'sso_path',
                      'scim_path',
                      'directory_path',
                      'multi_valued',
                    ].includes(key),
                  ),
                ),
              ),
            ),
          ).annotate({
            description:
              "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'domains',
            'active',
            'sync_user_attributes',
            'disable_additional_identifications',
            'allow_organization_account_linking',
            'organization_id',
            'saml',
            'oidc',
            'custom_attributes',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(EnterpriseConnectionSchema),
})

export const getEnterpriseConnectionsEnterpriseConnectionIdTestRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterprise_connection_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['pending', 'success', 'failed']))),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(EnterpriseConnectionTestRunsSchema),
})

export const postEnterpriseConnectionsEnterpriseConnectionIdTestRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterprise_connection_id: Schema.String })),
  response: Schema.toStandardSchemaV1(EnterpriseConnectionTestRunResponseSchema),
})

export const postTestingTokensHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TestingTokenSchema),
})

export const getOrganizationMembershipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order_by: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationMembershipsSchema),
})

export const getWaitlistEntriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      query: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['pending', 'invited', 'completed', 'rejected'])),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(WaitlistEntrySchema),
      total_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total number of waitlist entries',
      }),
    }),
  ),
})

export const postWaitlistEntriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address: Schema.String.annotate({
        description: 'The email address to add to the waitlist',
      }),
      notify: Schema.NullOr(Schema.Boolean)
        .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
        .annotate({
          description:
            'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(WaitlistEntrySchema),
})

export const deleteWaitlistEntriesWaitlistEntryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ waitlist_entry_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const postWaitlistEntriesWaitlistEntryIdInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ waitlist_entry_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ignore_existing: Schema.NullOr(Schema.Boolean)
        .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
        .annotate({
          description:
            "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(WaitlistEntrySchema),
})

export const postWaitlistEntriesWaitlistEntryIdRejectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ waitlist_entry_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WaitlistEntrySchema),
})

export const getCommercePlansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      paginated: Schema.optionalKey(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      payer_type: Schema.optionalKey(Schema.Literals(['user', 'org'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedCommercePlanResponseSchema),
})

export const getCommerceSubscriptionItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      paginated: Schema.optionalKey(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      status: Schema.optionalKey(
        Schema.Literals(['active', 'ended', 'past_due', 'upcoming', 'free_trial']),
      ),
      payer_type: Schema.optionalKey(Schema.Literals(['user', 'org'])),
      plan_id: Schema.optionalKey(Schema.String),
      include_free: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      query: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(Schema.String),
      organization_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedCommerceSubscriptionItemResponseSchema),
})

export const deleteCommerceSubscriptionItemsSubscriptionItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_item_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      end_now: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommerceSubscriptionItemSchema),
})

export const postBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrialHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_item_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ExtendFreeTrialRequestSchema),
  response: Schema.toStandardSchemaV1(CommerceSubscriptionItemSchema),
})

export const postBillingSubscriptionItemsSubscriptionItemIdPriceTransitionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_item_id: Schema.String })),
  json: Schema.toStandardSchemaV1(PriceTransitionRequestSchema),
  response: Schema.toStandardSchemaV1(CommercePriceTransitionResponseSchema),
})

export const postBillingSubscriptionItemsSubscriptionItemIdDiscountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_item_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ApplyCommerceDiscountRequestSchema),
  response: Schema.toStandardSchemaV1(CommerceDiscountRedemptionResponseSchema),
})

export const deleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subscription_item_id: Schema.String, discount_id: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(CommerceDiscountRedemptionResponseSchema),
  })

export const getOrganizationPermissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      order_by: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PermissionsSchema),
})

export const postOrganizationPermissionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the permission.' }),
      key: Schema.String.annotate({
        description:
          'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
      }),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'A description of the permission.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PermissionSchema),
})

export const getOrganizationPermissionsPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ permission_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PermissionSchema),
})

export const deleteOrganizationPermissionsPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ permission_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const patchOrganizationPermissionsPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ permission_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the permission.' }),
      ),
      key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'A description of the permission.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PermissionSchema),
})

export const getRoleSetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(RoleSetsSchema),
})

export const postRoleSetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'The name of the new role set' }),
        key: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
          }),
        ),
        description: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Optional description for the role set',
          }),
        ),
        default_role_key: Schema.String.annotate({
          description:
            'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
        }),
        creator_role_key: Schema.String.annotate({
          description:
            'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
        }),
        type: Schema.optionalKey(
          Schema.Literals(['initial', 'custom']).annotate({
            description:
              'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
          }),
        ),
        roles: Schema.Array(Schema.String).annotate({
          description:
            'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'key',
            'description',
            'default_role_key',
            'creator_role_key',
            'type',
            'roles',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(RoleSetSchema),
})

export const getRoleSetsRoleSetKeyOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ role_set_key_or_id: Schema.String })),
  response: Schema.toStandardSchemaV1(RoleSetSchema),
})

export const patchRoleSetsRoleSetKeyOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ role_set_key_or_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'The new name for the role set' }),
      ),
      key: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Optional description for the role set',
        }),
      ),
      type: Schema.optionalKey(
        Schema.NullOr(Schema.Literal('initial')).annotate({
          description:
            'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
        }),
      ),
      default_role_key: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
        }),
      ),
      creator_role_key: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoleSetSchema),
})

export const postRoleSetsRoleSetKeyOrIdReplaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ role_set_key_or_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      dest_role_set_key: Schema.String.annotate({
        description: 'The key of the destination role set',
      }),
      reassignment_mappings: Schema.optionalKey(
        ReassignmentMappingsSchema.annotate({
          description:
            'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const postRoleSetsRoleSetKeyOrIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ role_set_key_or_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      role_keys: Schema.Array(Schema.String).annotate({
        description:
          'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
      }),
      default_role_key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Optionally update the default role to one of the newly added roles.',
        }),
      ),
      creator_role_key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Optionally update the creator role to one of the newly added roles.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoleSetSchema),
})

export const postRoleSetsRoleSetKeyOrIdRolesReplaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ role_set_key_or_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      role_key: Schema.String.annotate({
        description: 'The key of the role to remove from the role set',
      }),
      to_role_key: Schema.String.annotate({
        description: 'The key of the role to reassign members to',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoleSetSchema),
})

export const getLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      starting_after: Schema.optionalKey(Schema.String),
      ending_before: Schema.optionalKey(Schema.String),
      subject: Schema.optionalKey(Schema.String),
      actor: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user_2abcDEF'] })),
      identifier: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['ana@example.com'] }),
      ),
      trace_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)).annotate({
          jsonSchemaExamples: ['1234567890abcdef1234567890abcdef'],
        }),
      ),
      type: Schema.optionalKey(Schema.String),
      client_id: Schema.optionalKey(Schema.String),
      session_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['sess_2abcDEF'] }),
      ),
      impersonator_user_id: Schema.optionalKey(Schema.String),
      ip_address: Schema.optionalKey(Schema.String),
      payload_filter: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      payload_fields: Schema.optionalKey(Schema.String),
      filter_match: Schema.Literals(['all', 'any']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      event_time_after: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [1705315800000] }),
      ),
      event_time_before: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [1705319400000] }),
      ),
      end_user_facing_only: Schema.optionalKey(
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
      view: Schema.Literals(['flat', 'grouped']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('grouped')),
      ),
      group_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getLogsSchemasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.String.annotate({ jsonSchemaExamples: ['sign_in.*'] }) }),
  ),
  response: Schema.toStandardSchemaV1(LogSchemaSchema),
})

export const getLogsTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LogSchemaListSchema),
})

export const getLogsGroupsGroupIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      started_at: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      starting_after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getLogsEventTimeAndIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_time_and_id: Schema.String.annotate({
        jsonSchemaExamples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogWithPayloadSchema),
})

export const postAdminPortalLinkTokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        organization_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^org_\w{27}$/))),
        it_contact_id: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        scopes: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        ),
        seconds_until_expiration: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThan(0),
          Schema.isLessThanOrEqualTo(86400),
        ).pipe(Schema.withDecodingDefault(Effect.succeed(3600))),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['organization_id', 'it_contact_id', 'scopes', 'seconds_until_expiration'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        object: Schema.Literal('admin_portal_link_token'),
        id: Schema.String.check(Schema.isPattern(/^aplt_[0-9A-Fa-f]{32}$/)).annotate({
          jsonSchemaExamples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'],
        }),
        admin_portal_link_id: Schema.String.check(Schema.isPattern(/^apl_\w{27}$/)).annotate({
          description: 'The origin-level admin_portal_link this token was issued for.',
          jsonSchemaExamples: ['apl_3beecc9c60adb5f9b850e91a8d2'],
        }),
        instance_id: Schema.String.check(Schema.isPattern(/^ins_\w{27}$/)).annotate({
          jsonSchemaExamples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        organization_id: Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^org_\w{27}$/)),
        ).annotate({
          description: 'Optional. Present only when the link is scoped to an existing org.',
          jsonSchemaExamples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        it_contact_id: Schema.NullOr(Schema.String).annotate({
          description: 'Optional opaque reference to the IT contact associated with this link.',
          jsonSchemaExamples: ['usr_abc123'],
        }),
        scopes: Schema.NullOr(Schema.Array(Schema.String)).annotate({
          description: 'Caller-provided scopes for this token.',
          jsonSchemaExamples: [['admin_portal:read']],
        }),
        token: Schema.String.annotate({
          description:
            'The single-use admin portal link token. Returned only on creation. URL-borne; treat as a secret.',
          jsonSchemaExamples: ['aplt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'],
        }),
        revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        revocation_reason: Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Revoked by user'],
        }),
        expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        expiration: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the token will expire, in milliseconds.',
          jsonSchemaExamples: [1716883200000],
        }),
        created_at: Schema.Number.annotate({
          description: 'The timestamp for when the token was created, in milliseconds.',
          jsonSchemaExamples: [1716883200000],
        }),
        updated_at: Schema.Number.annotate({
          description: 'The timestamp for when the token was last updated, in milliseconds.',
          jsonSchemaExamples: [1716883200000],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'object',
            'id',
            'admin_portal_link_id',
            'instance_id',
            'organization_id',
            'it_contact_id',
            'scopes',
            'token',
            'revoked',
            'revocation_reason',
            'expired',
            'expiration',
            'created_at',
            'updated_at',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postAdminPortalLinkTokensAdminPortalLinkTokenIDRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      adminPortalLinkTokenID: Schema.String.check(Schema.isPattern(/^aplt_[0-9A-Fa-f]{32}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ revocation_reason: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['revocation_reason'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        object: Schema.Literal('admin_portal_link_token'),
        id: Schema.String.check(Schema.isPattern(/^aplt_[0-9A-Fa-f]{32}$/)).annotate({
          jsonSchemaExamples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'],
        }),
        admin_portal_link_id: Schema.String.check(Schema.isPattern(/^apl_\w{27}$/)).annotate({
          description: 'The origin-level admin_portal_link this token was issued for.',
          jsonSchemaExamples: ['apl_3beecc9c60adb5f9b850e91a8d2'],
        }),
        instance_id: Schema.String.check(Schema.isPattern(/^ins_\w{27}$/)).annotate({
          jsonSchemaExamples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        organization_id: Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^org_\w{27}$/)),
        ).annotate({
          description: 'Optional. Present only when the link is scoped to an existing org.',
          jsonSchemaExamples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        it_contact_id: Schema.NullOr(Schema.String).annotate({
          description: 'Optional opaque reference to the IT contact associated with this link.',
          jsonSchemaExamples: ['usr_abc123'],
        }),
        scopes: Schema.NullOr(Schema.Array(Schema.String)).annotate({
          description: 'Caller-provided scopes for this token.',
          jsonSchemaExamples: [['admin_portal:read']],
        }),
        revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        revocation_reason: Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Revoked by user'],
        }),
        expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        expiration: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the token will expire, in milliseconds.',
          jsonSchemaExamples: [1716883200000],
        }),
        created_at: Schema.Number.annotate({
          description: 'The timestamp for when the token was created, in milliseconds.',
          jsonSchemaExamples: [1716883200000],
        }),
        updated_at: Schema.Number.annotate({
          description: 'The timestamp for when the token was last updated, in milliseconds.',
          jsonSchemaExamples: [1716883200000],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'object',
            'id',
            'admin_portal_link_id',
            'instance_id',
            'organization_id',
            'it_contact_id',
            'scopes',
            'revoked',
            'revocation_reason',
            'expired',
            'expiration',
            'created_at',
            'updated_at',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getApiKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('api_key'))),
      subject: Schema.String.check(Schema.isPattern(/^(user|org|mch|scim)_\w{27}$/)),
      include_invalid: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      offset: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(0)),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      query: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            object: Schema.Literal('api_key'),
            id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
              jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
            }),
            type: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['api_key'] }),
            subject: Schema.String.check(Schema.isPattern(/^(user|org|mch)_\w{27}$/)).annotate({
              jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
            ),
            claims: Schema.NullOr(Schema.Unknown).annotate({
              jsonSchemaExamples: [{ foo: 'bar' }],
            }),
            scopes: Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['read', 'write']],
            }),
            revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            revocation_reason: Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Revoked by user'],
            }),
            expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            expiration: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the API key will expire, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            created_by: Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
            ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
            last_used_at: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the API key was last used, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            created_at: Schema.Number.annotate({
              description: 'The timestamp for when the API key was created, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            updated_at: Schema.Number.annotate({
              description: 'The timestamp for when the API key was last updated, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'object',
                'id',
                'type',
                'subject',
                'name',
                'description',
                'claims',
                'scopes',
                'revoked',
                'revocation_reason',
                'expired',
                'expiration',
                'created_by',
                'last_used_at',
                'created_at',
                'updated_at',
              ].includes(key),
            ),
          ),
        ),
      ),
      total_count: Schema.Number,
    }),
  ),
})

export const postApiKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        type: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ).pipe(Schema.withDecodingDefault(Effect.succeed('api_key'))),
        name: Schema.String.check(
          Schema.isPattern(/^(\S(.*\S)?)?$/),
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
        ),
        description: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
        ),
        subject: Schema.String.check(Schema.isPattern(/^(user|org|mch|scim)_\w{27}$/)),
        claims: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
        scopes: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        created_by: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isPattern(/^user_\w{27}$/))),
        ),
        seconds_until_expiration: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(2147483647)),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'type',
            'name',
            'description',
            'subject',
            'claims',
            'scopes',
            'created_by',
            'seconds_until_expiration',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        object: Schema.Literal('api_key'),
        id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
          jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
        }),
        type: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['api_key'] }),
        subject: Schema.String.check(Schema.isPattern(/^(user|org|mch)_\w{27}$/)).annotate({
          jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
        description: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
        ),
        claims: Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [{ foo: 'bar' }] }),
        scopes: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['read', 'write']] }),
        secret: Schema.String.annotate({
          jsonSchemaExamples: ['ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'],
        }),
        revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        revocation_reason: Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Revoked by user'],
        }),
        expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        expiration: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the API key will expire, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        created_by: Schema.NullOr(Schema.String.check(Schema.isPattern(/^user_\w{27}$/))).annotate({
          jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        last_used_at: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the API key was last used, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        created_at: Schema.Number.annotate({
          description: 'The timestamp for when the API key was created, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        updated_at: Schema.Number.annotate({
          description: 'The timestamp for when the API key was last updated, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'object',
            'id',
            'type',
            'subject',
            'name',
            'description',
            'claims',
            'scopes',
            'secret',
            'revoked',
            'revocation_reason',
            'expired',
            'expiration',
            'created_by',
            'last_used_at',
            'created_at',
            'updated_at',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getApiKeysApiKeyIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        object: Schema.Literal('api_key'),
        id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
          jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
        }),
        type: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['api_key'] }),
        subject: Schema.String.check(Schema.isPattern(/^(user|org|mch)_\w{27}$/)).annotate({
          jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
        description: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
        ),
        claims: Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [{ foo: 'bar' }] }),
        scopes: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['read', 'write']] }),
        revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        revocation_reason: Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Revoked by user'],
        }),
        expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        expiration: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the API key will expire, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        created_by: Schema.NullOr(Schema.String.check(Schema.isPattern(/^user_\w{27}$/))).annotate({
          jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        last_used_at: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the API key was last used, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        created_at: Schema.Number.annotate({
          description: 'The timestamp for when the API key was created, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        updated_at: Schema.Number.annotate({
          description: 'The timestamp for when the API key was last updated, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'object',
            'id',
            'type',
            'subject',
            'name',
            'description',
            'claims',
            'scopes',
            'revoked',
            'revocation_reason',
            'expired',
            'expiration',
            'created_by',
            'last_used_at',
            'created_at',
            'updated_at',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const deleteApiKeysApiKeyIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
      object: Schema.Literal('api_key'),
      deleted: Schema.Literal(true),
    }),
  ),
})

export const patchApiKeysApiKeyIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        claims: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
        scopes: Schema.optionalKey(Schema.Array(Schema.String)),
        description: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
        ),
        subject: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^(user|org|mch|scim)_\w{27}$/)),
        ),
        seconds_until_expiration: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(2147483647)),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['claims', 'scopes', 'description', 'subject', 'seconds_until_expiration'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        object: Schema.Literal('api_key'),
        id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
          jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
        }),
        type: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['api_key'] }),
        subject: Schema.String.check(Schema.isPattern(/^(user|org|mch)_\w{27}$/)).annotate({
          jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
        description: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
        ),
        claims: Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [{ foo: 'bar' }] }),
        scopes: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['read', 'write']] }),
        revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        revocation_reason: Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Revoked by user'],
        }),
        expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        expiration: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the API key will expire, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        created_by: Schema.NullOr(Schema.String.check(Schema.isPattern(/^user_\w{27}$/))).annotate({
          jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        last_used_at: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the API key was last used, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        created_at: Schema.Number.annotate({
          description: 'The timestamp for when the API key was created, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        updated_at: Schema.Number.annotate({
          description: 'The timestamp for when the API key was last updated, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'object',
            'id',
            'type',
            'subject',
            'name',
            'description',
            'claims',
            'scopes',
            'revoked',
            'revocation_reason',
            'expired',
            'expiration',
            'created_by',
            'last_used_at',
            'created_at',
            'updated_at',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getApiKeysApiKeyIDSecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ secret: Schema.String })),
})

export const postApiKeysApiKeyIDRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ revocation_reason: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['revocation_reason'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        object: Schema.Literal('api_key'),
        id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
          jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
        }),
        type: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['api_key'] }),
        subject: Schema.String.check(Schema.isPattern(/^(user|org|mch)_\w{27}$/)).annotate({
          jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
        description: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
        ),
        claims: Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [{ foo: 'bar' }] }),
        scopes: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['read', 'write']] }),
        revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        revocation_reason: Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Revoked by user'],
        }),
        expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        expiration: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the API key will expire, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        created_by: Schema.NullOr(Schema.String.check(Schema.isPattern(/^user_\w{27}$/))).annotate({
          jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        last_used_at: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the API key was last used, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        created_at: Schema.Number.annotate({
          description: 'The timestamp for when the API key was created, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        updated_at: Schema.Number.annotate({
          description: 'The timestamp for when the API key was last updated, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'object',
            'id',
            'type',
            'subject',
            'name',
            'description',
            'claims',
            'scopes',
            'revoked',
            'revocation_reason',
            'expired',
            'expiration',
            'created_by',
            'last_used_at',
            'created_at',
            'updated_at',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postApiKeysVerifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ secret: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['secret'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        object: Schema.Literal('api_key'),
        id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
          jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
        }),
        type: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['api_key'] }),
        subject: Schema.String.check(Schema.isPattern(/^(user|org|mch)_\w{27}$/)).annotate({
          jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
        description: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
        ),
        claims: Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [{ foo: 'bar' }] }),
        scopes: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['read', 'write']] }),
        revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        revocation_reason: Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Revoked by user'],
        }),
        expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        expiration: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the API key will expire, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        created_by: Schema.NullOr(Schema.String.check(Schema.isPattern(/^user_\w{27}$/))).annotate({
          jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        last_used_at: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the API key was last used, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        created_at: Schema.Number.annotate({
          description: 'The timestamp for when the API key was created, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
        updated_at: Schema.Number.annotate({
          description: 'The timestamp for when the API key was last updated, in milliseconds',
          jsonSchemaExamples: [1716883200],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'object',
            'id',
            'type',
            'subject',
            'name',
            'description',
            'claims',
            'scopes',
            'revoked',
            'revocation_reason',
            'expired',
            'expiration',
            'created_by',
            'last_used_at',
            'created_at',
            'updated_at',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getM2mTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)),
      revoked: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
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
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      expired: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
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
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      offset: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(0)),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        m2m_tokens: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              object: Schema.Literal('machine_to_machine_token'),
              id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)).annotate({
                jsonSchemaExamples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
              }),
              subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)).annotate({
                jsonSchemaExamples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
              }),
              claims: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({
                  jsonSchemaExamples: [{ important_metadata: 'Some useful data' }],
                }),
              ),
              scopes: Schema.Array(Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)))
                .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                .annotate({
                  jsonSchemaExamples: [
                    ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                  ],
                }),
              revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              revocation_reason: Schema.NullOr(Schema.String).annotate({
                jsonSchemaExamples: ['Revoked by user'],
              }),
              expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              expiration: Schema.NullOr(Schema.Number).annotate({
                description: 'The timestamp for when the token will expire, in milliseconds',
                jsonSchemaExamples: [1716883200000],
              }),
              last_used_at: Schema.NullOr(Schema.Number).annotate({
                description: 'The timestamp for when the token was last used, in milliseconds',
                jsonSchemaExamples: [1716883200000],
              }),
              created_at: Schema.Number.annotate({
                description: 'The timestamp for when the token was created, in milliseconds',
                jsonSchemaExamples: [1716883200000],
              }),
              updated_at: Schema.Number.annotate({
                description: 'The timestamp for when the token was last updated, in milliseconds',
                jsonSchemaExamples: [1716883200000],
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'object',
                  'id',
                  'subject',
                  'claims',
                  'scopes',
                  'revoked',
                  'revocation_reason',
                  'expired',
                  'expiration',
                  'last_used_at',
                  'created_at',
                  'updated_at',
                ].includes(key),
              ),
            ),
          ),
        ),
        total_count: Schema.Number,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['m2m_tokens', 'total_count'].includes(key)),
      ),
    ),
  ),
})

export const postM2mTokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        token_format: Schema.Literals(['opaque', 'jwt']).pipe(
          Schema.withDecodingDefault(Effect.succeed('opaque')),
        ),
        seconds_until_expiration: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(2147483647)),
          ),
        ),
        claims: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
        min_remaining_ttl_seconds: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
            jsonSchemaExamples: [240],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'token_format',
            'seconds_until_expiration',
            'claims',
            'min_remaining_ttl_seconds',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        object: Schema.Literal('machine_to_machine_token'),
        id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)).annotate({
          jsonSchemaExamples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
        }),
        subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)).annotate({
          jsonSchemaExamples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        claims: Schema.optionalKey(
          Schema.NullOr(Schema.Unknown).annotate({
            jsonSchemaExamples: [{ important_metadata: 'Some useful data' }],
          }),
        ),
        scopes: Schema.Array(Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)))
          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
          .annotate({
            jsonSchemaExamples: [
              ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
            ],
          }),
        token: Schema.String.annotate({
          jsonSchemaExamples: ['mt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'],
        }),
        revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        revocation_reason: Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Revoked by user'],
        }),
        expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        expiration: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the token will expire, in milliseconds',
          jsonSchemaExamples: [1716883200000],
        }),
        last_used_at: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the token was last used, in milliseconds',
          jsonSchemaExamples: [1716883200000],
        }),
        created_at: Schema.Number.annotate({
          description: 'The timestamp for when the token was created, in milliseconds',
          jsonSchemaExamples: [1716883200000],
        }),
        updated_at: Schema.Number.annotate({
          description: 'The timestamp for when the token was last updated, in milliseconds',
          jsonSchemaExamples: [1716883200000],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'object',
            'id',
            'subject',
            'claims',
            'scopes',
            'token',
            'revoked',
            'revocation_reason',
            'expired',
            'expiration',
            'last_used_at',
            'created_at',
            'updated_at',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postM2mTokensM2mTokenIdRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ m2m_token_id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ revocation_reason: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['revocation_reason'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        object: Schema.Literal('machine_to_machine_token'),
        id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)).annotate({
          jsonSchemaExamples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
        }),
        subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)).annotate({
          jsonSchemaExamples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        claims: Schema.optionalKey(
          Schema.NullOr(Schema.Unknown).annotate({
            jsonSchemaExamples: [{ important_metadata: 'Some useful data' }],
          }),
        ),
        scopes: Schema.Array(Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)))
          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
          .annotate({
            jsonSchemaExamples: [
              ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
            ],
          }),
        revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        revocation_reason: Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Revoked by user'],
        }),
        expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        expiration: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the token will expire, in milliseconds',
          jsonSchemaExamples: [1716883200000],
        }),
        last_used_at: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the token was last used, in milliseconds',
          jsonSchemaExamples: [1716883200000],
        }),
        created_at: Schema.Number.annotate({
          description: 'The timestamp for when the token was created, in milliseconds',
          jsonSchemaExamples: [1716883200000],
        }),
        updated_at: Schema.Number.annotate({
          description: 'The timestamp for when the token was last updated, in milliseconds',
          jsonSchemaExamples: [1716883200000],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'object',
            'id',
            'subject',
            'claims',
            'scopes',
            'revoked',
            'revocation_reason',
            'expired',
            'expiration',
            'last_used_at',
            'created_at',
            'updated_at',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postM2mTokensVerifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ token: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['token'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        object: Schema.Literal('machine_to_machine_token'),
        id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)).annotate({
          jsonSchemaExamples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
        }),
        subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)).annotate({
          jsonSchemaExamples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
        }),
        claims: Schema.optionalKey(
          Schema.NullOr(Schema.Unknown).annotate({
            jsonSchemaExamples: [{ important_metadata: 'Some useful data' }],
          }),
        ),
        scopes: Schema.Array(Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)))
          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
          .annotate({
            jsonSchemaExamples: [
              ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
            ],
          }),
        revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        revocation_reason: Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Revoked by user'],
        }),
        expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        expiration: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the token will expire, in milliseconds',
          jsonSchemaExamples: [1716883200000],
        }),
        last_used_at: Schema.NullOr(Schema.Number).annotate({
          description: 'The timestamp for when the token was last used, in milliseconds',
          jsonSchemaExamples: [1716883200000],
        }),
        created_at: Schema.Number.annotate({
          description: 'The timestamp for when the token was created, in milliseconds',
          jsonSchemaExamples: [1716883200000],
        }),
        updated_at: Schema.Number.annotate({
          description: 'The timestamp for when the token was last updated, in milliseconds',
          jsonSchemaExamples: [1716883200000],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'object',
            'id',
            'subject',
            'claims',
            'scopes',
            'revoked',
            'revocation_reason',
            'expired',
            'expiration',
            'last_used_at',
            'created_at',
            'updated_at',
          ].includes(key),
        ),
      ),
    ),
  ),
})
