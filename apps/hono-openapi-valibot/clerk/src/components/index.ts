import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const JWKSEd25519PublicKeySchema = v.pipe(
  v.object({
    kid: v.string(),
    alg: v.string(),
    use: v.string(),
    kty: v.literal('OKP'),
    crv: v.literal('Ed25519'),
    x: v.string(),
    x5c: v.optional(v.array(v.string())),
    x5t: v.optional(v.string()),
    'x5t#S256': v.optional(v.string()),
    x5u: v.optional(v.string()),
  }),
  v.metadata({ ref: 'JWKS.ed25519.PublicKey' }),
)

export type JWKSEd25519PublicKey = v.InferOutput<typeof JWKSEd25519PublicKeySchema>

export const JWKSEcdsaPublicKeySchema = v.pipe(
  v.object({
    kid: v.string(),
    alg: v.string(),
    use: v.string(),
    kty: v.literal('EC'),
    crv: v.string(),
    x: v.string(),
    y: v.string(),
    x5c: v.optional(v.array(v.string())),
    x5t: v.optional(v.string()),
    'x5t#S256': v.optional(v.string()),
    x5u: v.optional(v.string()),
  }),
  v.metadata({ ref: 'JWKS.ecdsa.PublicKey' }),
)

export type JWKSEcdsaPublicKey = v.InferOutput<typeof JWKSEcdsaPublicKeySchema>

export const JWKSRsaPublicKeySchema = v.pipe(
  v.object({
    kid: v.string(),
    alg: v.string(),
    use: v.string(),
    kty: v.literal('RSA'),
    n: v.string(),
    e: v.string(),
    x5c: v.optional(v.array(v.string())),
    x5t: v.optional(v.string()),
    'x5t#S256': v.optional(v.string()),
    x5u: v.optional(v.string()),
  }),
  v.metadata({ ref: 'JWKS.rsa.PublicKey' }),
)

export type JWKSRsaPublicKey = v.InferOutput<typeof JWKSRsaPublicKeySchema>

export const JWKSEd25519PrivateKeySchema = v.pipe(
  v.object({
    kid: v.string(),
    alg: v.string(),
    use: v.string(),
    kty: v.literal('OKP'),
    crv: v.literal('Ed25519'),
    x: v.string(),
    d: v.string(),
    x5c: v.optional(v.array(v.string())),
    x5t: v.optional(v.string()),
    'x5t#S256': v.optional(v.string()),
    x5u: v.optional(v.string()),
  }),
  v.metadata({ ref: 'JWKS.ed25519.PrivateKey' }),
)

export type JWKSEd25519PrivateKey = v.InferOutput<typeof JWKSEd25519PrivateKeySchema>

export const JWKSEcdsaPrivateKeySchema = v.pipe(
  v.object({
    kid: v.string(),
    alg: v.string(),
    use: v.string(),
    kty: v.literal('EC'),
    crv: v.string(),
    x: v.string(),
    y: v.string(),
    d: v.string(),
    x5c: v.optional(v.array(v.string())),
    x5t: v.optional(v.string()),
    'x5t#S256': v.optional(v.string()),
    x5u: v.optional(v.string()),
  }),
  v.metadata({ ref: 'JWKS.ecdsa.PrivateKey' }),
)

export type JWKSEcdsaPrivateKey = v.InferOutput<typeof JWKSEcdsaPrivateKeySchema>

export const JWKSRsaPrivateKeySchema = v.pipe(
  v.pipe(
    v.looseObject({
      kid: v.string(),
      alg: v.string(),
      use: v.string(),
      kty: v.literal('RSA'),
      n: v.string(),
      e: v.string(),
      d: v.string(),
      p: v.string(),
      q: v.string(),
      dp: v.optional(v.string()),
      dq: v.optional(v.string()),
      qi: v.optional(v.string()),
      x5c: v.optional(v.array(v.string())),
      x5t: v.optional(v.string()),
      'x5t#S256': v.optional(v.string()),
      x5u: v.optional(v.string()),
    }),
    v.check((input) => ['crv'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'JWKS.rsa.PrivateKey' }),
)

export type JWKSRsaPrivateKey = v.InferOutput<typeof JWKSRsaPrivateKeySchema>

export const JWKSSymmetricKeySchema = v.pipe(
  v.object({
    kid: v.string(),
    alg: v.string(),
    use: v.string(),
    kty: v.literal('oct'),
    k: v.string(),
    x5c: v.optional(v.array(v.string())),
    x5t: v.optional(v.string()),
    'x5t#S256': v.optional(v.string()),
    x5u: v.optional(v.string()),
  }),
  v.metadata({ ref: 'JWKS.symmetric.Key' }),
)

export type JWKSSymmetricKey = v.InferOutput<typeof JWKSSymmetricKeySchema>

export const JWKSSchema = v.pipe(
  v.partial(
    v.strictObject({
      keys: v.array(
        v.union([
          JWKSEd25519PublicKeySchema,
          JWKSEcdsaPublicKeySchema,
          JWKSRsaPublicKeySchema,
          JWKSEd25519PrivateKeySchema,
          JWKSEcdsaPrivateKeySchema,
          JWKSRsaPrivateKeySchema,
          JWKSSymmetricKeySchema,
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'JWKS' }),
)

export type JWKS = v.InferOutput<typeof JWKSSchema>

export const SessionActivityResponseSchema = v.pipe(
  v.nullable(
    v.object({
      object: v.string(),
      id: v.string(),
      device_type: v.optional(v.string()),
      is_mobile: v.boolean(),
      browser_name: v.optional(v.string()),
      browser_version: v.optional(v.string()),
      ip_address: v.optional(v.string()),
      city: v.optional(v.string()),
      country: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'SessionActivityResponse' }),
)

export type SessionActivityResponse = v.InferOutput<typeof SessionActivityResponseSchema>

export const SessionTaskSchema = v.pipe(
  v.object({ key: v.string() }),
  v.metadata({ ref: 'SessionTask' }),
)

export type SessionTask = v.InferOutput<typeof SessionTaskSchema>

export const SessionSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('session'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    id: v.string(),
    user_id: v.string(),
    client_id: v.string(),
    actor: v.optional(v.nullable(v.object({}))),
    status: v.picklist([
      'active',
      'revoked',
      'ended',
      'expired',
      'removed',
      'abandoned',
      'replaced',
      'pending',
    ]),
    last_active_organization_id: v.optional(v.nullable(v.string())),
    last_active_at: v.pipe(v.number(), v.integer()),
    latest_activity: v.optional(SessionActivityResponseSchema),
    expire_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp in milliseconds of expiration.\n'),
    ),
    abandon_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp in milliseconds of abandonment.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    tasks: v.optional(v.nullable(v.array(SessionTaskSchema))),
  }),
  v.metadata({ ref: 'Session' }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const ClientSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('client'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    id: v.pipe(v.string(), v.description('String representing the identifier of the session.\n')),
    revoked_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp in milliseconds when this client was revoked.'),
      ),
    ),
    session_ids: v.array(v.string()),
    sessions: v.array(SessionSchema),
    sign_in_id: v.nullable(v.string()),
    sign_up_id: v.nullable(v.string()),
    last_active_session_id: v.pipe(
      v.nullable(v.string()),
      v.description('Last active session_id.\n'),
    ),
    last_authentication_strategy: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The authentication strategy that was last used to authenticate the user on this client.\n',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
  }),
  v.metadata({ ref: 'Client' }),
)

export type Client = v.InferOutput<typeof ClientSchema>

export const ClerkErrorSchema = v.pipe(
  v.object({
    message: v.string(),
    long_message: v.string(),
    code: v.string(),
    meta: v.optional(v.any()),
  }),
  v.metadata({ ref: 'ClerkError' }),
)

export type ClerkError = v.InferOutput<typeof ClerkErrorSchema>

export const ClerkErrorsSchema = v.pipe(
  v.object({
    errors: v.array(ClerkErrorSchema),
    meta: v.optional(v.any()),
    clerk_trace_id: v.optional(v.string()),
  }),
  v.metadata({ ref: 'ClerkErrors' }),
)

export type ClerkErrors = v.InferOutput<typeof ClerkErrorsSchema>

export const Session2Schema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('session'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    id: v.string(),
    user_id: v.string(),
    client_id: v.string(),
    actor: v.optional(v.nullable(v.object({}))),
    status: v.picklist([
      'active',
      'revoked',
      'ended',
      'expired',
      'removed',
      'abandoned',
      'replaced',
    ]),
    last_active_organization_id: v.optional(v.nullable(v.string())),
    last_active_at: v.pipe(v.number(), v.integer()),
    latest_activity: v.optional(SessionActivityResponseSchema),
    expire_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp in milliseconds of expiration.\n'),
    ),
    abandon_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp in milliseconds of abandonment.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
  }),
  v.metadata({ ref: 'Session-2' }),
)

export type Session2 = v.InferOutput<typeof Session2Schema>

export const Client2Schema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('client'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    id: v.pipe(v.string(), v.description('String representing the identifier of the session.\n')),
    revoked_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp in milliseconds when this client was revoked.'),
      ),
    ),
    session_ids: v.array(v.string()),
    sessions: v.array(Session2Schema),
    sign_in_id: v.nullable(v.string()),
    sign_up_id: v.nullable(v.string()),
    last_active_session_id: v.pipe(
      v.nullable(v.string()),
      v.description('Last active session_id.\n'),
    ),
    last_authentication_strategy: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The authentication strategy that was last used to authenticate the user on this client.\n',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
  }),
  v.metadata({ ref: 'Client-2' }),
)

export type Client2 = v.InferOutput<typeof Client2Schema>

export const VerificationOtpSchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('verification_otp')),
    status: v.picklist(['unverified', 'verified', 'failed', 'expired']),
    strategy: v.picklist(['phone_code', 'email_code', 'reset_password_email_code']),
    attempts: v.nullable(v.pipe(v.number(), v.integer())),
    expire_at: v.nullable(v.pipe(v.number(), v.integer())),
    channel: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The delivery channel of the code (phone codes only).'),
      ),
    ),
    verified_at_client: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'verification_otp' }),
)

export type VerificationOtp = v.InferOutput<typeof VerificationOtpSchema>

export const VerificationAdminSchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('verification_admin')),
    status: v.literal('verified'),
    strategy: v.literal('admin'),
    attempts: v.nullable(v.pipe(v.number(), v.integer())),
    expire_at: v.nullable(v.pipe(v.number(), v.integer())),
    verified_at_client: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'verification_admin' }),
)

export type VerificationAdmin = v.InferOutput<typeof VerificationAdminSchema>

export const VerificationFromOauthSchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('verification_from_oauth')),
    status: v.picklist(['unverified', 'verified']),
    strategy: v.pipe(v.string(), v.regex(/^from_oauth_(?:(?:token_)|(?:custom_))?[a-z]+$/)),
    error: v.optional(v.nullable(v.union([ClerkErrorSchema]))),
    expire_at: v.nullable(v.pipe(v.number(), v.integer())),
    attempts: v.nullable(v.pipe(v.number(), v.integer())),
    verified_at_client: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'verification_from_oauth' }),
)

export type VerificationFromOauth = v.InferOutput<typeof VerificationFromOauthSchema>

export const VerificationTicketSchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('verification_ticket')),
    status: v.picklist(['unverified', 'verified', 'expired']),
    strategy: v.literal('ticket'),
    attempts: v.nullable(v.pipe(v.number(), v.integer())),
    expire_at: v.nullable(v.pipe(v.number(), v.integer())),
    verified_at_client: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'verification_ticket' }),
)

export type VerificationTicket = v.InferOutput<typeof VerificationTicketSchema>

export const VerificationSamlSchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('verification_saml')),
    status: v.picklist(['unverified', 'verified', 'failed', 'expired', 'transferable']),
    strategy: v.literal('saml'),
    external_verification_redirect_url: v.optional(v.nullable(v.string())),
    error: v.optional(v.nullable(v.union([ClerkErrorSchema]))),
    expire_at: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    attempts: v.nullable(v.pipe(v.number(), v.integer())),
    verified_at_client: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'verification_saml' }),
)

export type VerificationSaml = v.InferOutput<typeof VerificationSamlSchema>

export const VerificationEmailLinkSchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('verification_email_link')),
    status: v.picklist(['unverified', 'verified', 'failed', 'expired']),
    strategy: v.literal('email_link'),
    attempts: v.nullable(v.pipe(v.number(), v.integer())),
    expire_at: v.nullable(v.pipe(v.number(), v.integer())),
    verified_at_client: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'verification_email_link' }),
)

export type VerificationEmailLink = v.InferOutput<typeof VerificationEmailLinkSchema>

export const VerificationScimSchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('verification_scim')),
    status: v.literal('verified'),
    strategy: v.literal('scim'),
    attempts: v.nullable(v.pipe(v.number(), v.integer())),
    expire_at: v.nullable(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'verification_scim' }),
)

export type VerificationScim = v.InferOutput<typeof VerificationScimSchema>

export const IdentificationLinkSchema = v.pipe(
  v.strictObject({ type: v.pipe(v.string(), v.regex(/^oauth_[a-z]+$/)), id: v.string() }),
  v.metadata({ ref: 'IdentificationLink' }),
)

export type IdentificationLink = v.InferOutput<typeof IdentificationLinkSchema>

export const EmailAddressSchema = v.pipe(
  v.strictObject({
    id: v.optional(v.string()),
    object: v.pipe(
      v.literal('email_address'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    email_address: v.string(),
    reserved: v.boolean(),
    verification: v.nullable(
      v.union([
        v.intersect([VerificationOtpSchema, v.object({ object: v.literal('verification_otp') })]),
        v.intersect([
          VerificationAdminSchema,
          v.object({ object: v.literal('verification_admin') }),
        ]),
        v.intersect([
          VerificationFromOauthSchema,
          v.object({ object: v.literal('verification_from_oauth') }),
        ]),
        v.intersect([
          VerificationTicketSchema,
          v.object({ object: v.literal('verification_ticket') }),
        ]),
        v.intersect([VerificationSamlSchema, v.object({ object: v.literal('verification_saml') })]),
        v.intersect([
          VerificationEmailLinkSchema,
          v.object({ object: v.literal('verification_email_link') }),
        ]),
        v.intersect([VerificationScimSchema, v.object({ object: v.literal('verification_scim') })]),
      ]),
    ),
    linked_to: v.array(IdentificationLinkSchema),
    matches_sso_connection: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether this email address domain matches an active enterprise connection.\n',
        ),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation\n'),
    ),
  }),
  v.metadata({ ref: 'EmailAddress' }),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const DeletedObjectSchema = v.pipe(
  v.strictObject({
    object: v.string(),
    id: v.optional(v.string()),
    slug: v.optional(v.string()),
    deleted: v.boolean(),
    external_id: v.optional(v.string()),
  }),
  v.metadata({ ref: 'DeletedObject' }),
)

export type DeletedObject = v.InferOutput<typeof DeletedObjectSchema>

export const PhoneNumberSchema = v.pipe(
  v.strictObject({
    id: v.optional(v.string()),
    object: v.pipe(
      v.literal('phone_number'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    phone_number: v.string(),
    reserved_for_second_factor: v.optional(v.boolean()),
    default_second_factor: v.optional(v.boolean()),
    reserved: v.boolean(),
    verification: v.nullable(
      v.union([
        v.intersect([VerificationOtpSchema, v.object({ object: v.literal('verification_otp') })]),
        v.intersect([
          VerificationAdminSchema,
          v.object({ object: v.literal('verification_admin') }),
        ]),
      ]),
    ),
    linked_to: v.array(IdentificationLinkSchema),
    backup_codes: v.optional(v.nullable(v.array(v.string()))),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation\n'),
    ),
  }),
  v.metadata({ ref: 'PhoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const TokenSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('token'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    jwt: v.pipe(
      v.string(),
      v.description('String representing the encoded JSON Web Token (JWT) value.\n'),
    ),
  }),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const CookiesSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('cookies'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    cookies: v.pipe(v.array(v.string()), v.description('Array of cookie directives.')),
  }),
  v.metadata({ ref: 'Cookies' }),
)

export type Cookies = v.InferOutput<typeof CookiesSchema>

export const SessionRefreshSchema = v.pipe(
  v.union([TokenSchema, CookiesSchema]),
  v.metadata({ ref: 'SessionRefresh' }),
)

export type SessionRefresh = v.InferOutput<typeof SessionRefreshSchema>

export const ReverificationSchema = v.pipe(
  v.pipe(
    v.strictObject({
      object: v.pipe(
        v.literal('reverification'),
        v.description(
          "String representing the object's type. Objects of the same type share the same value.\n",
        ),
      ),
      id: v.string(),
      session_id: v.string(),
      user_id: v.string(),
      level: v.pipe(
        v.picklist(['first_factor', 'second_factor', 'multi_factor']),
        v.description('The level used for the reverification'),
      ),
      status: v.picklist(['needs_first_factor', 'needs_second_factor', 'complete']),
      first_factor_verified_at: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'Unix timestamp (ms) of the first factor verification, or null if not verified.\n',
        ),
      ),
      second_factor_verified_at: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'Unix timestamp (ms) of the second factor verification, or null if not verified.\n',
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of creation.\n'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of last update.\n'),
      ),
    }),
    v.description(
      'A reverification scoped to a session. Returned so a resource server can validate a reverification id received from its client.\n',
    ),
  ),
  v.metadata({ ref: 'Reverification' }),
)

export type Reverification = v.InferOutput<typeof ReverificationSchema>

export const TemplateSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.string(),
      object: v.pipe(
        v.literal('template'),
        v.description(
          "String representing the object's type. Objects of the same type share the same value.\n",
        ),
      ),
      instance_id: v.pipe(
        v.nullable(v.string()),
        v.description('The ID of the instance to which the template belongs'),
      ),
      resource_type: v.pipe(
        v.string(),
        v.description('whether this is a system (default) or user overridden) template'),
      ),
      template_type: v.pipe(v.string(), v.description('whether this is an email or SMS template')),
      name: v.pipe(v.string(), v.description('user-friendly name of the template')),
      slug: v.pipe(v.string(), v.description('machine-friendly name of the template')),
      position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('position with the listing of templates'),
      ),
      can_revert: v.pipe(
        v.boolean(),
        v.description('whether this template can be reverted to the corresponding system default'),
      ),
      can_delete: v.pipe(v.boolean(), v.description('whether this template can be deleted')),
      can_edit_body: v.pipe(
        v.boolean(),
        v.description('whether the body of this template can be edited'),
      ),
      can_toggle: v.pipe(
        v.boolean(),
        v.description(
          'whether this template can be enabled or disabled, true only for notification SMS templates',
        ),
      ),
      subject: v.pipe(v.nullable(v.string()), v.description('email subject')),
      markup: v.pipe(
        v.string(),
        v.description('the editor markup used to generate the body of the template'),
      ),
      body: v.pipe(v.string(), v.description('the template body before variable interpolation')),
      available_variables: v.pipe(
        v.array(v.string()),
        v.description('list of variables that are available for use in the template body'),
      ),
      required_variables: v.pipe(
        v.array(v.string()),
        v.description('list of variables that must be contained in the template body'),
      ),
      from_email_name: v.string(),
      reply_to_email_name: v.string(),
      delivered_by_clerk: v.boolean(),
      enabled: v.boolean(),
      flagged_as_suspicious: v.boolean(),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of last update.\n'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of creation.\n'),
      ),
    }),
  ),
  v.metadata({ ref: 'Template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const VerificationWeb3Schema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('verification_web3')),
    status: v.picklist(['unverified', 'verified', 'failed', 'expired']),
    strategy: v.picklist([
      'web3_metamask_signature',
      'web3_base_signature',
      'web3_coinbase_wallet_signature',
      'web3_okx_wallet_signature',
      'web3_solana_signature',
    ]),
    nonce: v.optional(v.nullable(v.string())),
    message: v.optional(v.nullable(v.string())),
    attempts: v.nullable(v.pipe(v.number(), v.integer())),
    expire_at: v.nullable(v.pipe(v.number(), v.integer())),
    verified_at_client: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'verification_web3' }),
)

export type VerificationWeb3 = v.InferOutput<typeof VerificationWeb3Schema>

export const Web3WalletSchema = v.pipe(
  v.strictObject({
    id: v.optional(v.string()),
    object: v.pipe(
      v.literal('web3_wallet'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    web3_wallet: v.string(),
    verification: v.nullable(
      v.union([
        v.intersect([VerificationWeb3Schema, v.object({ object: v.literal('verification_web3') })]),
        v.intersect([
          VerificationAdminSchema,
          v.object({ object: v.literal('verification_admin') }),
        ]),
      ]),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation\n'),
    ),
  }),
  v.metadata({ ref: 'Web3Wallet' }),
)

export type Web3Wallet = v.InferOutput<typeof Web3WalletSchema>

export const VerificationPasskeySchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('verification_passkey')),
    status: v.literal('verified'),
    strategy: v.literal('passkey'),
    nonce: v.optional(v.literal('nonce')),
    message: v.optional(v.nullable(v.string())),
    attempts: v.nullable(v.pipe(v.number(), v.integer())),
    expire_at: v.nullable(v.pipe(v.number(), v.integer())),
    verified_at_client: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'verification_passkey' }),
)

export type VerificationPasskey = v.InferOutput<typeof VerificationPasskeySchema>

export const PasskeySchema = v.pipe(
  v.strictObject({
    id: v.optional(v.string()),
    object: v.pipe(
      v.literal('passkey'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    name: v.string(),
    last_used_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of when the passkey was last used.\n'),
    ),
    verification: v.nullable(
      v.union([
        v.intersect([
          VerificationPasskeySchema,
          v.object({ object: v.literal('verification_passkey') }),
        ]),
      ]),
    ),
  }),
  v.metadata({ ref: 'Passkey' }),
)

export type Passkey = v.InferOutput<typeof PasskeySchema>

export const VerificationOauthSchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('verification_oauth')),
    status: v.picklist(['unverified', 'verified', 'failed', 'expired', 'transferable']),
    strategy: v.pipe(v.string(), v.regex(/^oauth_(?:(?:token_)|(?:custom_))?[a-z]+$/)),
    external_verification_redirect_url: v.optional(v.string()),
    error: v.optional(v.nullable(v.union([ClerkErrorSchema]))),
    expire_at: v.pipe(v.number(), v.integer()),
    attempts: v.nullable(v.pipe(v.number(), v.integer())),
    verified_at_client: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'verification_oauth' }),
)

export type VerificationOauth = v.InferOutput<typeof VerificationOauthSchema>

export const VerificationGoogleOneTapSchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('verification_google_one_tap')),
    status: v.picklist(['unverified', 'verified']),
    strategy: v.literal('google_one_tap'),
    expire_at: v.nullable(v.pipe(v.number(), v.integer())),
    attempts: v.nullable(v.pipe(v.number(), v.integer())),
    verified_at_client: v.optional(v.nullable(v.string())),
    error: v.optional(v.nullable(v.union([ClerkErrorSchema]))),
  }),
  v.metadata({ ref: 'verification_google_one_tap' }),
)

export type VerificationGoogleOneTap = v.InferOutput<typeof VerificationGoogleOneTapSchema>

export const ExternalAccountWithVerificationSchema = v.pipe(
  v.looseObject({
    object: v.pipe(
      v.picklist(['external_account', 'facebook_account', 'google_account']),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    id: v.string(),
    provider: v.string(),
    identification_id: v.string(),
    provider_user_id: v.pipe(
      v.string(),
      v.description("The unique ID of the user in the external provider's system"),
    ),
    approved_scopes: v.string(),
    email_address: v.string(),
    email_address_verified: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether the email was verified by the OAuth provider at creation time. null = unknown (pre-migration data or custom OAuth providers), true = provider confirmed email was verified, false = provider confirmed email was NOT verified\n',
        ),
      ),
    ),
    first_name: v.string(),
    last_name: v.string(),
    avatar_url: v.optional(
      v.pipe(
        v.string(),
        v.description('Please use `image_url` instead'),
        v.metadata({ deprecated: true }),
      ),
    ),
    image_url: v.optional(v.nullable(v.string())),
    username: v.optional(v.nullable(v.string())),
    phone_number: v.optional(v.nullable(v.string())),
    public_metadata: v.any(),
    label: v.optional(v.nullable(v.string())),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation\n'),
    ),
    verification: v.nullable(
      v.union([
        v.intersect([
          VerificationOauthSchema,
          v.object({ object: v.literal('verification_oauth') }),
        ]),
        v.intersect([
          VerificationGoogleOneTapSchema,
          v.object({ object: v.literal('verification_google_one_tap') }),
        ]),
      ]),
    ),
  }),
  v.metadata({ ref: 'ExternalAccountWithVerification' }),
)

export type ExternalAccountWithVerification = v.InferOutput<
  typeof ExternalAccountWithVerificationSchema
>

export const SAMLAccountConnectionSchema = v.pipe(
  v.union([v.any(), v.any()]),
  v.metadata({ ref: 'SAMLAccountConnection' }),
)

export type SAMLAccountConnection = v.InferOutput<typeof SAMLAccountConnectionSchema>

export const SAMLAccountSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    object: v.pipe(
      v.literal('saml_account'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    provider: v.string(),
    active: v.boolean(),
    email_address: v.string(),
    first_name: v.optional(v.nullable(v.string())),
    last_name: v.optional(v.nullable(v.string())),
    provider_user_id: v.optional(v.nullable(v.string())),
    last_authenticated_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp of last authentication.\n'),
      ),
    ),
    public_metadata: v.optional(v.any()),
    verification: v.nullable(
      v.union([
        v.intersect([VerificationSamlSchema, v.object({ object: v.literal('verification_saml') })]),
        v.intersect([
          VerificationTicketSchema,
          v.object({ object: v.literal('verification_ticket') }),
        ]),
      ]),
    ),
    saml_connection: v.optional(v.nullable(v.union([SAMLAccountConnectionSchema]))),
  }),
  v.metadata({ ref: 'SAMLAccount' }),
)

export type SAMLAccount = v.InferOutput<typeof SAMLAccountSchema>

export const EnterpriseAccountConnectionSchema = v.pipe(
  v.union([v.any(), v.any()]),
  v.metadata({ ref: 'EnterpriseAccountConnection' }),
)

export type EnterpriseAccountConnection = v.InferOutput<typeof EnterpriseAccountConnectionSchema>

export const EnterpriseAccountSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    object: v.pipe(
      v.literal('enterprise_account'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    protocol: v.optional(
      v.pipe(
        v.picklist(['oauth', 'saml']),
        v.description('The authentication protocol used to sign in.\n'),
      ),
    ),
    provider: v.string(),
    active: v.boolean(),
    email_address: v.string(),
    first_name: v.optional(v.nullable(v.string())),
    last_name: v.optional(v.nullable(v.string())),
    provider_user_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("The unique ID of the user in the external provider's system"),
      ),
    ),
    enterprise_connection_id: v.optional(v.nullable(v.string())),
    public_metadata: v.optional(v.any()),
    verification: v.nullable(
      v.union([
        v.intersect([
          VerificationTicketSchema,
          v.object({ object: v.literal('verification_ticket') }),
        ]),
        v.intersect([VerificationSamlSchema, v.object({ object: v.literal('verification_saml') })]),
        v.intersect([
          VerificationOauthSchema,
          v.object({ object: v.literal('verification_oauth') }),
        ]),
      ]),
    ),
    enterprise_connection: v.optional(v.nullable(v.union([EnterpriseAccountConnectionSchema]))),
    last_authenticated_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp of last authentication.\n'),
      ),
    ),
  }),
  v.metadata({ ref: 'EnterpriseAccount' }),
)

export type EnterpriseAccount = v.InferOutput<typeof EnterpriseAccountSchema>

export const OrganizationSchema = v.pipe(
  v.object({
    object: v.literal('organization'),
    id: v.string(),
    name: v.string(),
    slug: v.string(),
    image_url: v.optional(v.string()),
    has_image: v.boolean(),
    members_count: v.optional(v.pipe(v.number(), v.integer())),
    missing_member_with_elevated_permissions: v.optional(v.boolean()),
    pending_invitations_count: v.optional(v.pipe(v.number(), v.integer())),
    max_allowed_memberships: v.pipe(v.number(), v.integer()),
    admin_delete_enabled: v.boolean(),
    self_serve_sso_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether this organization can configure self-serve enterprise SSO.\n'),
      ),
    ),
    self_serve_directory_sync_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether this organization can configure self-serve Directory Sync (SCIM).\n',
        ),
      ),
    ),
    public_metadata: v.any(),
    private_metadata: v.optional(v.any()),
    created_by: v.optional(v.string()),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
    last_active_at: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of last activity.\n'),
      ),
    ),
    role_set_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) assigned to this organization.\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Organization' }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const OrganizationMembershipPublicUserDataSchema = v.pipe(
  v.pipe(
    v.strictObject({
      user_id: v.string(),
      first_name: v.nullable(v.string()),
      last_name: v.nullable(v.string()),
      profile_image_url: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      image_url: v.string(),
      has_image: v.boolean(),
      identifier: v.optional(v.nullable(v.string())),
      username: v.optional(v.nullable(v.string())),
      banned: v.optional(v.boolean()),
      deprovisioned: v.optional(v.boolean()),
    }),
    v.description('An organization membership with public user data populated'),
  ),
  v.metadata({ ref: 'OrganizationMembershipPublicUserData' }),
)

export type OrganizationMembershipPublicUserData = v.InferOutput<
  typeof OrganizationMembershipPublicUserDataSchema
>

export const OrganizationMembershipSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.string(),
      object: v.pipe(
        v.literal('organization_membership'),
        v.description(
          "String representing the object's type. Objects of the same type share the same value.\n",
        ),
      ),
      role: v.string(),
      role_name: v.optional(v.string()),
      permissions: v.array(v.string()),
      public_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the organization membership, accessible from both Frontend and Backend APIs',
        ),
      ),
      private_metadata: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'Metadata saved on the organization membership, accessible only from the Backend API',
          ),
        ),
      ),
      organization: OrganizationSchema,
      public_user_data: v.optional(OrganizationMembershipPublicUserDataSchema),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of creation.'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of last update.'),
      ),
    }),
    v.description("A user's membership in an organization"),
  ),
  v.metadata({ ref: 'OrganizationMembership' }),
)

export type OrganizationMembership = v.InferOutput<typeof OrganizationMembershipSchema>

export const SCIMUserMetadataSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(v.string(), v.description("The user's resource ID in this directory.")),
      directory_name: v.string(),
      provider: v.string(),
      enterprise_connection_id: v.nullable(v.string()),
      groups: v.optional(
        v.pipe(
          v.array(v.strictObject({ id: v.string(), display_name: v.string() })),
          v.description(
            'Omitted when groups were not loaded; an empty array means no group memberships.',
          ),
        ),
      ),
      directory_id: v.pipe(
        v.string(),
        v.description('The ID of the directory the user is provisioned from.\n'),
      ),
      directory_enabled: v.pipe(
        v.boolean(),
        v.description('Whether the directory is currently enabled.\n'),
      ),
      external_id: v.pipe(
        v.nullable(v.string()),
        v.description("The user's external ID as reported by the directory, if any.\n"),
      ),
    }),
    v.description(
      "Metadata describing a user's linkage to a directory. Included in user responses when directory data is requested, and in directory-triggered user webhooks. Its absence does not necessarily mean the user is not managed by a directory.\n",
    ),
  ),
  v.metadata({ ref: 'SCIMUserMetadata' }),
)

export type SCIMUserMetadata = v.InferOutput<typeof SCIMUserMetadataSchema>

export const UserSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    object: v.pipe(
      v.literal('user'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    external_id: v.nullable(v.string()),
    primary_email_address_id: v.nullable(v.string()),
    primary_phone_number_id: v.nullable(v.string()),
    primary_web3_wallet_id: v.nullable(v.string()),
    username: v.nullable(v.string()),
    first_name: v.nullable(v.string()),
    last_name: v.nullable(v.string()),
    locale: v.optional(v.nullable(v.string())),
    timezone: v.optional(v.nullable(v.string())),
    profile_image_url: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
    image_url: v.optional(v.string()),
    has_image: v.boolean(),
    public_metadata: v.any(),
    private_metadata: v.optional(v.nullable(v.any())),
    unsafe_metadata: v.optional(v.any()),
    email_addresses: v.array(EmailAddressSchema),
    phone_numbers: v.array(PhoneNumberSchema),
    web3_wallets: v.array(Web3WalletSchema),
    passkeys: v.array(PasskeySchema),
    password_enabled: v.boolean(),
    two_factor_enabled: v.boolean(),
    totp_enabled: v.boolean(),
    backup_code_enabled: v.boolean(),
    mfa_enabled_at: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'Unix timestamp of when MFA was last enabled for this user. It should be noted that this field is not nullified if MFA is disabled.\n',
      ),
    ),
    mfa_disabled_at: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'Unix timestamp of when MFA was last disabled for this user. It should be noted that this field is not nullified if MFA is enabled again.\n',
      ),
    ),
    password_last_updated_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description("Unix timestamp of when the user's password was last updated.\n"),
      ),
    ),
    external_accounts: v.array(ExternalAccountWithVerificationSchema),
    saml_accounts: v.array(SAMLAccountSchema),
    enterprise_accounts: v.array(EnterpriseAccountSchema),
    organization_memberships: v.optional(v.array(OrganizationMembershipSchema)),
    last_sign_in_at: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Unix timestamp of last sign-in.\n'),
    ),
    banned: v.pipe(v.boolean(), v.description('Flag to denote whether user is banned or not.\n')),
    locked: v.pipe(
      v.boolean(),
      v.description(
        'Flag to denote whether user is currently locked, i.e. restricted from signing in or not.\n',
      ),
    ),
    deprovisioned: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Flag to denote whether user has been deprovisioned and is restricted from signing in.\n',
        ),
      ),
    ),
    lockout_expires_in_seconds: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'The number of seconds remaining until the lockout period expires for a locked user. A null value for a locked user indicates that lockout never expires.\n',
      ),
    ),
    verification_attempts_remaining: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'The number of verification attempts remaining until the user is locked. Null if account lockout is not enabled. Note: if a user is locked explicitly via the Backend API, they may still have verification attempts remaining.\n',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    delete_self_enabled: v.pipe(
      v.boolean(),
      v.description('If enabled, user can delete themselves via FAPI.\n'),
    ),
    create_organization_enabled: v.pipe(
      v.boolean(),
      v.description('If enabled, user can create organizations via FAPI.\n'),
    ),
    create_organizations_limit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The maximum number of organizations the user can create. 0 means unlimited.\n',
        ),
      ),
    ),
    last_active_at: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Unix timestamp of the latest session activity, with day precision.\n'),
      v.metadata({ examples: [1700690400000] }),
    ),
    legal_accepted_at: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Unix timestamp of when the user accepted the legal requirements.\n'),
      v.metadata({ examples: [1700690400000] }),
    ),
    bypass_client_trust: v.pipe(
      v.optional(v.boolean(), false),
      v.description('When set to `true`, the user will bypass Device Trust checks during sign-in.'),
    ),
    directories: v.optional(
      v.pipe(
        v.array(SCIMUserMetadataSchema),
        v.description(
          'All loaded directory links. Omitted when links were not loaded; an empty array means the user has no directory links.\n',
        ),
      ),
    ),
    directory: v.optional(
      v.pipe(
        SCIMUserMetadataSchema,
        v.description('The most recently updated directory link. Use directories for all links.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    scim: v.optional(
      v.pipe(
        v.nullable(SCIMUserMetadataSchema),
        v.description('Alias of directory. Use directories for all links.'),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserCursorPageSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.array(UserSchema),
      cursor: v.pipe(
        v.object({
          starting_after: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor to fetch the next page of results. Pass it back as `starting_after` on the next request. Null on the last page.',
            ),
          ),
          ending_before: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor to fetch the previous page of results. Pass it back as `ending_before` on the next request. Null on the first page.',
            ),
          ),
          has_next_page: v.pipe(
            v.boolean(),
            v.description('Whether more results can be fetched using the `starting_after` cursor.'),
          ),
          remaining_count_exact: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The number of users from the start of this page onward, this page included. Present when `remaining_count` was `exact`, or was a number and there are fewer users than it.',
              ),
            ),
          ),
          remaining_count_at_least: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'A lower bound on the number of users from the start of this page onward, this page included. Present when `remaining_count` was a number and the count stopped at it.',
              ),
            ),
          ),
        }),
        v.description('Cursor information for pagination.'),
      ),
    }),
    v.description('A page of users from `GET /v1/users` with `pagination=cursor`.'),
  ),
  v.metadata({ ref: 'UserCursorPage' }),
)

export type UserCursorPage = v.InferOutput<typeof UserCursorPageSchema>

export const PasswordHasherSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The hashing algorithm that was used to generate the password digest.\n\nThe algorithms we support at the moment are [`bcrypt`](https://en.wikipedia.org/wiki/Bcrypt), [`bcrypt_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/), [`md5`](https://en.wikipedia.org/wiki/MD5), `pbkdf2_sha1`, `pbkdf2_sha256`, [`pbkdf2_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/),\n`pbkdf2_sha512`, [`phpass`](https://www.openwall.com/phpass/), `md5_phpass`, [`scrypt_firebase`](https://firebaseopensource.com/projects/firebase/scrypt/),\n[`scrypt_werkzeug`](https://werkzeug.palletsprojects.com/en/3.0.x/utils/#werkzeug.security.generate_password_hash), [`sha256`](https://en.wikipedia.org/wiki/SHA-2),\n[`ldap_ssha`](https://www.openldap.org/faq/data/cache/347.html), the [`argon2`](https://argon2.online/) variants: `argon2i` and `argon2id`, `sha512_symfony`, the SHA-512 variant of the [Symfony](https://symfony.com/doc/current/security/passwords.html) legacy hasher,\nand `pbkdf2_sha512_hex`, a variant of `pbkdf2_sha512` that accepts hex-encoded salt and hash.\n\nEach of the supported hashers expects the incoming digest to be in a particular format. See the [Clerk docs](https://clerk.com/docs/references/backend/user/create-user) for more information.',
    ),
  ),
  v.metadata({ ref: 'PasswordHasher' }),
)

export type PasswordHasher = v.InferOutput<typeof PasswordHasherSchema>

export const TotalCountSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('total_count'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.\n",
      ),
    ),
    total_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({ ref: 'TotalCount' }),
)

export type TotalCount = v.InferOutput<typeof TotalCountSchema>

export const CommerceMoneyResponseSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount in cents.'),
    ),
    amount_formatted: v.pipe(
      v.string(),
      v.description('The formatted amount as a string (e.g., "$49.99").'),
    ),
    currency: v.pipe(v.string(), v.description('The currency code (e.g., "USD").')),
    currency_symbol: v.pipe(v.string(), v.description('The currency symbol (e.g., "$").')),
  }),
  v.metadata({ ref: 'CommerceMoneyResponse' }),
)

export type CommerceMoneyResponse = v.InferOutput<typeof CommerceMoneyResponseSchema>

export const CommerceSubscriptionCreditResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(v.nullable(CommerceMoneyResponseSchema), v.description('Credit amount.')),
      cycle_remaining_percent: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Percentage of the billing cycle remaining.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CommerceSubscriptionCreditResponse' }),
)

export type CommerceSubscriptionCreditResponse = v.InferOutput<
  typeof CommerceSubscriptionCreditResponseSchema
>

export const FeatureResponseSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('feature'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the feature.')),
    name: v.pipe(v.string(), v.description('The name of the feature.')),
    description: v.pipe(v.string(), v.description('The description of the feature.')),
    slug: v.pipe(v.string(), v.description('The URL-friendly slug for the feature.')),
    avatar_url: v.pipe(v.string(), v.description("The URL of the feature's avatar image.")),
  }),
  v.metadata({ ref: 'FeatureResponse' }),
)

export type FeatureResponse = v.InferOutput<typeof FeatureResponseSchema>

export const CommercePlanSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('commerce_plan'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the commerce plan.')),
    name: v.pipe(v.string(), v.description('The name of the commerce plan.')),
    fee: v.nullable(CommerceMoneyResponseSchema),
    annual_monthly_fee: v.nullable(CommerceMoneyResponseSchema),
    annual_fee: v.nullable(CommerceMoneyResponseSchema),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount in cents for the plan.'),
    ),
    amount_formatted: v.pipe(
      v.string(),
      v.description('The formatted amount as a string (e.g., "$49.99").'),
    ),
    annual_monthly_amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The monthly amount in cents when billed annually.'),
    ),
    annual_monthly_amount_formatted: v.pipe(
      v.string(),
      v.description('The formatted annual monthly amount as a string.'),
    ),
    annual_amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The total annual amount in cents.'),
    ),
    annual_amount_formatted: v.pipe(
      v.string(),
      v.description('The formatted annual amount as a string.'),
    ),
    currency_symbol: v.pipe(v.string(), v.description('The currency symbol (e.g., "$").')),
    currency: v.pipe(v.string(), v.description('The currency code (e.g., "USD").')),
    description: v.pipe(v.string(), v.description('The description of the commerce plan.')),
    product_id: v.pipe(v.string(), v.description('The ID of the product this plan belongs to.')),
    is_default: v.pipe(v.boolean(), v.description('Whether this is the default plan.')),
    is_recurring: v.pipe(v.boolean(), v.description('Whether this is a recurring plan.')),
    publicly_visible: v.pipe(v.boolean(), v.description('Whether this plan is publicly visible.')),
    has_base_fee: v.pipe(v.boolean(), v.description('Whether this plan has a base fee.')),
    payer_type: v.pipe(
      v.array(v.string()),
      v.description('The types of payers that can use this plan.'),
    ),
    for_payer_type: v.pipe(v.string(), v.description('The payer type this plan is designed for.')),
    slug: v.pipe(v.string(), v.description('The URL-friendly slug for the plan.')),
    avatar_url: v.pipe(v.string(), v.description("The URL of the plan's avatar image.")),
    period: v.optional(v.pipe(v.string(), v.description('The billing period for the plan.'))),
    interval: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The billing interval.'),
      ),
    ),
    features: v.pipe(
      v.array(FeatureResponseSchema),
      v.description('The features included in this plan.'),
    ),
    free_trial_enabled: v.optional(
      v.pipe(v.boolean(), v.description('Whether free trial is enabled for this plan.')),
    ),
    free_trial_days: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Number of free trial days for this plan.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CommercePlan' }),
)

export type CommercePlan = v.InferOutput<typeof CommercePlanSchema>

export const CommercePaymentSourceResponseSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('commerce_source'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the payment source.')),
    payer_id: v.pipe(v.string(), v.description('Unique identifier for the payer.')),
    payment_method: v.pipe(
      v.picklist(['card', 'apple_pay', 'google_pay']),
      v.description('The payment method type.'),
    ),
    is_default: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether this is the default payment source for the payer.'),
      ),
    ),
    gateway: v.pipe(v.string(), v.description('The payment gateway.')),
    gateway_external_id: v.pipe(v.string(), v.description('External ID in the payment gateway.')),
    gateway_external_account_id: v.optional(
      v.pipe(v.nullable(v.string()), v.description('External account ID in the payment gateway.')),
    ),
    last4: v.pipe(
      v.string(),
      v.description('Last 4 digits of the card (for card payment sources).'),
    ),
    status: v.pipe(
      v.picklist(['active', 'disconnected']),
      v.description('Status of the payment source.'),
    ),
    wallet_type: v.pipe(v.string(), v.description('Type of wallet (if applicable).')),
    card_type: v.pipe(v.string(), v.description('Type of card (if applicable).')),
    expiry_year: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Card expiration year (for card payment sources).'),
      ),
    ),
    expiry_month: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Card expiration month (for card payment sources).'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (in milliseconds) when the payment source was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (in milliseconds) when the payment source was last updated.'),
    ),
    is_removable: v.optional(
      v.pipe(v.nullable(v.boolean()), v.description('Whether this payment source can be removed.')),
    ),
  }),
  v.metadata({ ref: 'CommercePaymentSourceResponse' }),
)

export type CommercePaymentSourceResponse = v.InferOutput<
  typeof CommercePaymentSourceResponseSchema
>

export const CommercePerUnitTotalTierSchema = v.pipe(
  v.strictObject({
    quantity: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Units billed in this tier; null means unlimited.'),
      ),
    ),
    fee_per_block: v.pipe(
      CommerceMoneyResponseSchema,
      v.description('Price charged per block in this tier.'),
    ),
    total: v.pipe(CommerceMoneyResponseSchema, v.description('Total charge for this tier.')),
  }),
  v.metadata({ ref: 'CommercePerUnitTotalTier' }),
)

export type CommercePerUnitTotalTier = v.InferOutput<typeof CommercePerUnitTotalTierSchema>

export const CommercePerUnitTotalSchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.string(), v.description('Name of the billable unit (for example, `seats`).')),
    block_size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of units included in each pricing block.'),
    ),
    tiers: v.pipe(
      v.array(CommercePerUnitTotalTierSchema),
      v.description('Computed totals for each pricing tier.'),
    ),
  }),
  v.metadata({ ref: 'CommercePerUnitTotal' }),
)

export type CommercePerUnitTotal = v.InferOutput<typeof CommercePerUnitTotalSchema>

export const CommerceProrationCreditDetailResponseSchema = v.pipe(
  v.strictObject({
    amount: CommerceMoneyResponseSchema,
    cycle_days_remaining: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    cycle_days_total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    cycle_remaining_percent: v.number(),
  }),
  v.metadata({ ref: 'CommerceProrationCreditDetailResponse' }),
)

export type CommerceProrationCreditDetailResponse = v.InferOutput<
  typeof CommerceProrationCreditDetailResponseSchema
>

export const CommercePayerCreditResponseSchema = v.pipe(
  v.strictObject({
    remaining_balance: CommerceMoneyResponseSchema,
    applied_amount: CommerceMoneyResponseSchema,
  }),
  v.metadata({ ref: 'CommercePayerCreditResponse' }),
)

export type CommercePayerCreditResponse = v.InferOutput<typeof CommercePayerCreditResponseSchema>

export const CommerceCreditsResponseSchema = v.pipe(
  v.strictObject({
    proration: v.nullable(CommerceProrationCreditDetailResponseSchema),
    payer: v.nullable(CommercePayerCreditResponseSchema),
    total: CommerceMoneyResponseSchema,
  }),
  v.metadata({ ref: 'CommerceCreditsResponse' }),
)

export type CommerceCreditsResponse = v.InferOutput<typeof CommerceCreditsResponseSchema>

export const CommerceProrationDiscountResponseSchema = v.pipe(
  v.strictObject({
    amount: CommerceMoneyResponseSchema,
    cycle_days_passed: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    cycle_days_total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    cycle_passed_percent: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  v.metadata({ ref: 'CommerceProrationDiscountResponse' }),
)

export type CommerceProrationDiscountResponse = v.InferOutput<
  typeof CommerceProrationDiscountResponseSchema
>

export const CommerceDiscountsResponseSchema = v.pipe(
  v.strictObject({
    proration: v.nullable(CommerceProrationDiscountResponseSchema),
    total: CommerceMoneyResponseSchema,
  }),
  v.metadata({ ref: 'CommerceDiscountsResponse' }),
)

export type CommerceDiscountsResponse = v.InferOutput<typeof CommerceDiscountsResponseSchema>

export const CommerceTotalsResponseSchema = v.pipe(
  v.strictObject({
    subtotal: CommerceMoneyResponseSchema,
    base_fee: CommerceMoneyResponseSchema,
    tax_total: CommerceMoneyResponseSchema,
    grand_total: CommerceMoneyResponseSchema,
    per_unit_totals: v.optional(v.array(CommercePerUnitTotalSchema)),
    credits: v.optional(v.nullable(CommerceCreditsResponseSchema)),
    discounts: v.optional(v.nullable(CommerceDiscountsResponseSchema)),
  }),
  v.metadata({ ref: 'CommerceTotalsResponse' }),
)

export type CommerceTotalsResponse = v.InferOutput<typeof CommerceTotalsResponseSchema>

export const CommerceSubscriptionItemNextPaymentResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(
        v.nullable(CommerceMoneyResponseSchema),
        v.description(
          'Base plan fee for the next payment. Does not include per-unit (e.g. seat) charges; see `totals.grand_total` for the full amount.',
        ),
      ),
      date: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp (in milliseconds) for the next payment date.'),
      ),
      per_unit_totals: v.pipe(
        v.array(CommercePerUnitTotalSchema),
        v.description('Per-unit total breakdown (for example, seats) for the next payment.'),
      ),
      totals: v.pipe(
        v.nullable(CommerceTotalsResponseSchema),
        v.description(
          'Breakdown of the recurring amount that will be billed at renewal (base fee + per-unit charges). Tax and credits are not previewed.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CommerceSubscriptionItemNextPaymentResponse' }),
)

export type CommerceSubscriptionItemNextPaymentResponse = v.InferOutput<
  typeof CommerceSubscriptionItemNextPaymentResponseSchema
>

export const CommercePayerResponseSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('commerce_payer'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the payer.')),
    instance_id: v.pipe(v.string(), v.description('Unique identifier for the Clerk instance.')),
    user_id: v.optional(v.pipe(v.string(), v.description('User ID for user-type payers.'))),
    first_name: v.pipe(v.string(), v.description('First name of the payer.')),
    last_name: v.pipe(v.string(), v.description('Last name of the payer.')),
    email: v.pipe(v.string(), v.description('Email address of the payer.')),
    organization_id: v.optional(
      v.pipe(v.string(), v.description('Organization ID for org-type payers.')),
    ),
    organization_name: v.optional(
      v.pipe(v.string(), v.description('Organization name for org-type payers.')),
    ),
    image_url: v.pipe(v.string(), v.description("URL of the payer's image/avatar.")),
    credits_balance: v.optional(
      v.pipe(CommerceMoneyResponseSchema, v.description('Current credits balance for the payer.')),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (in milliseconds) when the payer was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (in milliseconds) when the payer was last updated.'),
    ),
  }),
  v.metadata({ ref: 'CommercePayerResponse' }),
)

export type CommercePayerResponse = v.InferOutput<typeof CommercePayerResponseSchema>

export const CommerceSubscriptionItemSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('commerce_subscription_item'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the subscription item.')),
    instance_id: v.pipe(v.string(), v.description('Unique identifier for the Clerk instance.')),
    status: v.pipe(
      v.picklist(['active', 'ended', 'past_due', 'upcoming', 'incomplete', 'abandoned']),
      v.description('Current status of the subscription item.'),
    ),
    credit: v.optional(
      v.pipe(
        v.nullable(CommerceSubscriptionCreditResponseSchema),
        v.description('Credit information (only available in PaymentAttempt events).'),
      ),
    ),
    plan_id: v.pipe(v.string(), v.description('Unique identifier for the associated plan.')),
    price_id: v.optional(
      v.pipe(v.string(), v.description('Unique identifier for the associated price')),
    ),
    plan: v.pipe(v.nullable(CommercePlanSchema), v.description('The associated commerce plan.')),
    plan_period: v.pipe(
      v.picklist(['month', 'annual']),
      v.description('The billing period for this subscription.'),
    ),
    payment_source_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the payment source.'),
    ),
    payment_source: v.optional(
      v.pipe(
        v.nullable(CommercePaymentSourceResponseSchema),
        v.description('The payment source associated with this subscription.'),
      ),
    ),
    lifetime_paid: v.optional(
      v.pipe(
        v.nullable(CommerceMoneyResponseSchema),
        v.description('Total amount paid over the lifetime of this subscription.'),
      ),
    ),
    amount: v.optional(
      v.pipe(
        v.nullable(CommerceMoneyResponseSchema),
        v.description('Current amount for this subscription.'),
      ),
    ),
    next_invoice: v.optional(
      v.pipe(
        v.nullable(CommerceSubscriptionItemNextPaymentResponseSchema),
        v.description('Information about the next invoice.'),
      ),
    ),
    next_payment: v.optional(
      v.pipe(
        v.nullable(CommerceSubscriptionItemNextPaymentResponseSchema),
        v.description('Information about the next payment.'),
      ),
    ),
    payer_id: v.pipe(v.string(), v.description('Unique identifier for the payer.')),
    payer: v.optional(
      v.pipe(
        v.nullable(CommercePayerResponseSchema),
        v.description('The payer associated with this subscription.'),
      ),
    ),
    is_free_trial: v.pipe(
      v.boolean(),
      v.description('Whether this subscription is currently on a free trial.'),
    ),
    period_start: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp (in milliseconds) when the current period started.'),
      ),
    ),
    period_end: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp (in milliseconds) when the current period ends.'),
      ),
    ),
    proration_date: v.pipe(v.string(), v.description('Date used for proration calculations.')),
    canceled_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp (in milliseconds) when the subscription was canceled.'),
      ),
    ),
    past_due_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp (in milliseconds) when the subscription became past due.'),
      ),
    ),
    ended_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp (in milliseconds) when the subscription ended.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (in milliseconds) when the subscription was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (in milliseconds) when the subscription was last updated.'),
    ),
  }),
  v.metadata({ ref: 'CommerceSubscriptionItem' }),
)

export type CommerceSubscriptionItem = v.InferOutput<typeof CommerceSubscriptionItemSchema>

export const CommerceSubscriptionNextPaymentSchema = v.pipe(
  v.strictObject({
    time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (milliseconds) of the next payment.'),
    ),
    date: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (milliseconds) of the next payment date.'),
    ),
    amount: v.pipe(
      CommerceMoneyResponseSchema,
      v.description(
        'Base plan fee for the next payment. Does not include per-unit (e.g. seat) charges; see `totals.grand_total` for the full amount.',
      ),
    ),
    per_unit_totals: v.optional(
      v.pipe(
        v.array(CommercePerUnitTotalSchema),
        v.description('Per-unit total breakdown (for example, seats) for the next payment.'),
      ),
    ),
    totals: v.optional(
      v.pipe(
        v.nullable(CommerceTotalsResponseSchema),
        v.description(
          'Breakdown of the recurring amount that will be billed at renewal for the earliest upcoming item (base fee + per-unit charges). Tax and credits are not previewed.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CommerceSubscriptionNextPayment' }),
)

export type CommerceSubscriptionNextPayment = v.InferOutput<
  typeof CommerceSubscriptionNextPaymentSchema
>

export const CommerceSubscriptionSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('commerce_subscription'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the commerce subscription.')),
    instance_id: v.pipe(
      v.string(),
      v.description('The ID of the instance this subscription belongs to.'),
    ),
    status: v.pipe(
      v.picklist(['active', 'past_due', 'canceled', 'ended', 'abandoned', 'incomplete']),
      v.description('The current status of the subscription.'),
    ),
    payer_id: v.pipe(v.string(), v.description('The ID of the payer for this subscription.')),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (milliseconds) of creation.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (milliseconds) of last update.'),
    ),
    active_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp (milliseconds) when the subscription became active.'),
      ),
    ),
    past_due_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp (milliseconds) when the subscription became past due.'),
      ),
    ),
    subscription_items: v.pipe(
      v.array(CommerceSubscriptionItemSchema),
      v.description('Array of subscription items in this subscription.'),
    ),
    next_payment: v.optional(
      v.pipe(
        v.nullable(CommerceSubscriptionNextPaymentSchema),
        v.description('Information about the next scheduled payment.'),
      ),
    ),
    eligible_for_free_trial: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether the payer is eligible for a free trial.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CommerceSubscription' }),
)

export type CommerceSubscription = v.InferOutput<typeof CommerceSubscriptionSchema>

export const CommerceCreditBalanceResponseSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.string(),
      v.description('String representing the object\'s type. Always "commerce_credit_balance".'),
    ),
    balance: v.pipe(
      v.nullable(CommerceMoneyResponseSchema),
      v.description('The current credit balance. Null when the payer has never had credits.'),
    ),
  }),
  v.metadata({ ref: 'CommerceCreditBalanceResponse' }),
)

export type CommerceCreditBalanceResponse = v.InferOutput<
  typeof CommerceCreditBalanceResponseSchema
>

export const AdjustCreditBalanceRequestSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The credit amount in cents. Must be greater than zero.'),
    ),
    action: v.pipe(
      v.picklist(['increase', 'decrease']),
      v.description('Whether to increase or decrease the credit balance.'),
    ),
    currency: v.optional(
      v.pipe(
        v.string(),
        v.description('The currency code (e.g. "USD"). Defaults to USD if not provided.'),
      ),
    ),
    idempotency_key: v.pipe(
      v.string(),
      v.description(
        'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
      ),
    ),
    note: v.optional(
      v.pipe(v.string(), v.description('An optional note to attach to the ledger entry.')),
    ),
  }),
  v.metadata({ ref: 'AdjustCreditBalanceRequest' }),
)

export type AdjustCreditBalanceRequest = v.InferOutput<typeof AdjustCreditBalanceRequestSchema>

export const CommerceCreditLedgerResponseSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.string(),
      v.description('String representing the object\'s type. Always "commerce_credit_ledger".'),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the ledger entry.')),
    payer_id: v.pipe(v.string(), v.description('The ID of the payer whose balance was adjusted.')),
    amount: v.pipe(
      CommerceMoneyResponseSchema,
      v.description(
        'The credit amount with formatting. Positive for increases, negative for decreases.',
      ),
    ),
    source_type: v.pipe(
      v.string(),
      v.description('The type of source that originated the adjustment (e.g. "grant").'),
    ),
    source_id: v.pipe(
      v.string(),
      v.description('The ID of the source that originated the adjustment.'),
    ),
    note: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional note attached to the ledger entry.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the ledger entry was created.'),
    ),
  }),
  v.metadata({ ref: 'CommerceCreditLedgerResponse' }),
)

export type CommerceCreditLedgerResponse = v.InferOutput<typeof CommerceCreditLedgerResponseSchema>

export const OAuthAccessTokenSchema = v.pipe(
  v.array(
    v.strictObject({
      object: v.literal('oauth_access_token'),
      external_account_id: v.pipe(v.string(), v.description('External account ID')),
      provider_user_id: v.pipe(
        v.string(),
        v.description("The unique ID of the user in the external provider's system"),
      ),
      token: v.pipe(v.string(), v.description('The access token')),
      expires_at: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp of the access token expiration.'),
      ),
      provider: v.pipe(v.string(), v.description('The ID of the provider')),
      public_metadata: v.any(),
      label: v.nullable(v.string()),
      scopes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The list of scopes that the token is valid for. Only present for OAuth 2.0 tokens.',
          ),
        ),
      ),
      id_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID token retrieved from the OIDC provider. Only present for OIDC-compliant OAuth 2.0 providers when available.',
          ),
        ),
      ),
      token_secret: v.optional(
        v.pipe(v.string(), v.description('The token secret. Only present for OAuth 1.0 tokens.')),
      ),
    }),
  ),
  v.metadata({ ref: 'OAuthAccessToken' }),
)

export type OAuthAccessToken = v.InferOutput<typeof OAuthAccessTokenSchema>

export const OrganizationMembershipsSchema = v.pipe(
  v.strictObject({
    data: v.array(OrganizationMembershipSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of organization memberships\n'),
    ),
  }),
  v.metadata({ ref: 'OrganizationMemberships' }),
)

export type OrganizationMemberships = v.InferOutput<typeof OrganizationMembershipsSchema>

export const OrganizationInvitationPublicUserDataSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.strictObject({
        user_id: v.string(),
        first_name: v.nullable(v.string()),
        last_name: v.nullable(v.string()),
        image_url: v.string(),
        has_image: v.boolean(),
        identifier: v.string(),
      }),
    ),
    v.description("An organization inviter's public user data"),
  ),
  v.metadata({ ref: 'OrganizationInvitationPublicUserData' }),
)

export type OrganizationInvitationPublicUserData = v.InferOutput<
  typeof OrganizationInvitationPublicUserDataSchema
>

export const OrganizationInvitationPublicOrganizationDataSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    name: v.string(),
    slug: v.string(),
    image_url: v.optional(v.string()),
    has_image: v.boolean(),
  }),
  v.metadata({ ref: 'OrganizationInvitationPublicOrganizationData' }),
)

export type OrganizationInvitationPublicOrganizationData = v.InferOutput<
  typeof OrganizationInvitationPublicOrganizationDataSchema
>

export const OrganizationInvitationWithPublicOrganizationDataSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          object: v.pipe(
            v.literal('organization_invitation'),
            v.description(
              "String representing the object's type. Objects of the same type share the same value.\n",
            ),
          ),
          id: v.string(),
          email_address: v.string(),
          role: v.string(),
          role_name: v.string(),
          organization_id: v.string(),
          inviter_id: v.nullable(v.string()),
          public_inviter_data: OrganizationInvitationPublicUserDataSchema,
          status: v.string(),
          public_metadata: v.any(),
          private_metadata: v.any(),
          url: v.nullable(v.string()),
          expires_at: v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Unix timestamp of expiration.'),
          ),
          created_at: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix timestamp of creation.'),
          ),
          updated_at: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix timestamp of last update.'),
          ),
        }),
      ),
      v.partial(
        v.object({ public_organization_data: OrganizationInvitationPublicOrganizationDataSchema }),
      ),
    ]),
    v.description('An organization invitation with public organization data populated'),
  ),
  v.metadata({ ref: 'OrganizationInvitationWithPublicOrganizationData' }),
)

export type OrganizationInvitationWithPublicOrganizationData = v.InferOutput<
  typeof OrganizationInvitationWithPublicOrganizationDataSchema
>

export const OrganizationInvitationsWithPublicOrganizationDataSchema = v.pipe(
  v.strictObject({
    data: v.array(OrganizationInvitationWithPublicOrganizationDataSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of organization invitations\n'),
    ),
  }),
  v.metadata({ ref: 'OrganizationInvitationsWithPublicOrganizationData' }),
)

export type OrganizationInvitationsWithPublicOrganizationData = v.InferOutput<
  typeof OrganizationInvitationsWithPublicOrganizationDataSchema
>

export const TrustedDeviceSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('trusted_device'),
      v.description("String representing the object's type."),
    ),
    id: v.string(),
    platform: v.picklist(['ios', 'android']),
    app_identifier: v.string(),
    name: v.optional(v.nullable(v.string())),
    algorithm: v.literal('ES256'),
    status: v.picklist(['active', 'revoked']),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation in milliseconds.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of the last update in milliseconds.'),
    ),
    last_used_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp of the last use in milliseconds.'),
      ),
    ),
    revoked_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp of revocation in milliseconds.'),
      ),
    ),
  }),
  v.metadata({ ref: 'TrustedDevice' }),
)

export type TrustedDevice = v.InferOutput<typeof TrustedDeviceSchema>

export const InvitationSchema = v.pipe(
  v.strictObject({
    object: v.literal('invitation'),
    id: v.string(),
    email_address: v.pipe(v.string(), v.email()),
    public_metadata: v.any(),
    revoked: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
    status: v.pipe(
      v.picklist(['pending', 'accepted', 'revoked', 'expired']),
      v.metadata({ examples: ['pending'] }),
    ),
    url: v.optional(v.string()),
    expires_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp of expiration.\n'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
  }),
  v.metadata({ ref: 'Invitation' }),
)

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const AllowlistIdentifierSchema = v.pipe(
  v.partial(
    v.strictObject({
      object: v.pipe(
        v.literal('allowlist_identifier'),
        v.description(
          "String representing the object's type. Objects of the same type share the same value.\n",
        ),
      ),
      id: v.string(),
      invitation_id: v.string(),
      identifier: v.pipe(v.string(), v.description('An email address or a phone number.\n')),
      identifier_type: v.picklist(['email_address', 'phone_number', 'web3_wallet']),
      instance_id: v.string(),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of creation\n'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of last update.\n'),
      ),
    }),
  ),
  v.metadata({ ref: 'AllowlistIdentifier' }),
)

export type AllowlistIdentifier = v.InferOutput<typeof AllowlistIdentifierSchema>

export const BlocklistIdentifierSchema = v.pipe(
  v.partial(
    v.strictObject({
      object: v.pipe(
        v.literal('blocklist_identifier'),
        v.description(
          "String representing the object's type. Objects of the same type share the same value.\n",
        ),
      ),
      id: v.string(),
      identifier: v.pipe(
        v.string(),
        v.description('An email address, email domain, phone number or web3 wallet.\n'),
      ),
      identifier_type: v.picklist(['email_address', 'phone_number', 'web3_wallet']),
      instance_id: v.string(),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of creation\n'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of last update.\n'),
      ),
    }),
  ),
  v.metadata({ ref: 'BlocklistIdentifier' }),
)

export type BlocklistIdentifier = v.InferOutput<typeof BlocklistIdentifierSchema>

export const BlocklistIdentifiersSchema = v.pipe(
  v.strictObject({
    data: v.array(BlocklistIdentifierSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of blocklist identifiers\n'),
    ),
  }),
  v.metadata({ ref: 'BlocklistIdentifiers' }),
)

export type BlocklistIdentifiers = v.InferOutput<typeof BlocklistIdentifiersSchema>

export const ActorTokenSchema = v.pipe(
  v.strictObject({
    object: v.literal('actor_token'),
    id: v.string(),
    status: v.picklist(['pending', 'accepted', 'revoked']),
    user_id: v.string(),
    actor: v.object({}),
    token: v.optional(v.string()),
    url: v.optional(v.string()),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
  }),
  v.metadata({ ref: 'ActorToken' }),
)

export type ActorToken = v.InferOutput<typeof ActorTokenSchema>

export const CNameTargetSchema = v.pipe(
  v.strictObject({
    host: v.string(),
    value: v.string(),
    required: v.pipe(
      v.boolean(),
      v.description(
        'Denotes whether this CNAME target is required to be set in order for the domain to be considered deployed.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'CNameTarget' }),
)

export type CNameTarget = v.InferOutput<typeof CNameTargetSchema>

export const DNSTargetSchema = v.pipe(
  v.strictObject({
    host: v.string(),
    value: v.string(),
    record_type: v.picklist(['CNAME', 'TXT']),
    automation_disposition: v.optional(
      v.picklist(['already_satisfied', 'safe_to_create', 'manual_resolution_required']),
    ),
    required: v.pipe(
      v.boolean(),
      v.description(
        'Denotes whether this DNS target is required to be set in order for the domain to be considered deployed.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'DNSTarget' }),
)

export type DNSTarget = v.InferOutput<typeof DNSTargetSchema>

export const DomainSchema = v.pipe(
  v.object({
    object: v.literal('domain'),
    id: v.string(),
    name: v.string(),
    is_satellite: v.boolean(),
    frontend_api_url: v.string(),
    accounts_portal_url: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Null for satellite domains.\n')),
    ),
    proxy_url: v.optional(v.nullable(v.string())),
    development_origin: v.string(),
    cname_targets: v.optional(
      v.pipe(
        v.nullable(v.array(CNameTargetSchema)),
        v.description('Legacy CNAME-only DNS targets. Prefer `dns_targets` when present.'),
      ),
    ),
    dns_targets: v.optional(
      v.pipe(
        v.nullable(v.array(DNSTargetSchema)),
        v.description(
          'The complete typed DNS contract. Consumers should use this field instead of merging it with `cname_targets`.\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Domain' }),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const DomainsSchema = v.pipe(
  v.strictObject({
    data: v.array(DomainSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of domains\n'),
    ),
  }),
  v.metadata({ ref: 'Domains' }),
)

export type Domains = v.InferOutput<typeof DomainsSchema>

export const InstanceSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.literal('instance'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    id: v.string(),
    environment_type: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
    allowed_origins: v.pipe(
      v.nullable(v.array(v.string())),
      v.metadata({ examples: [['http://localhost:3000', 'https://some-domain']] }),
    ),
    allowed_subdomains: v.pipe(
      v.array(v.string()),
      v.description(
        "Subdomains of the instance's own domains that may originate requests, when the subdomain allowlist is enabled. Production instances only; always empty on a development instance.",
      ),
      v.metadata({ examples: [['app.example.com', '*.preview.example.com']] }),
    ),
    subdomain_allowlist_enabled: v.pipe(
      v.boolean(),
      v.description(
        "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only; always false on a development instance.",
      ),
    ),
    workspace_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The ID of the Clerk workspace that owns the instance's application. It is null when the application has no owner.",
      ),
      v.metadata({ examples: ['org_2abc123def456'] }),
    ),
    max_allowed_users: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The maximum number of users the instance can hold. Creating a user fails with a `user_quota_exceeded` error once the instance's total user count, as returned by `GET /v1/users/count` without filters, reaches this value. It is null when the instance has no user limit.",
      ),
      v.metadata({ examples: [100] }),
    ),
  }),
  v.metadata({ ref: 'Instance' }),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const InstanceRestrictionsSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.literal('instance_restrictions'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    allowlist: v.boolean(),
    blocklist: v.boolean(),
    allowlist_blocklist_disabled_on_sign_in: v.boolean(),
    block_email_subaddresses: v.boolean(),
    block_disposable_email_domains: v.boolean(),
  }),
  v.metadata({ ref: 'InstanceRestrictions' }),
)

export type InstanceRestrictions = v.InferOutput<typeof InstanceRestrictionsSchema>

export const InstanceProtectSchema = v.pipe(
  v.object({
    object: v.literal('instance_protect'),
    rules_enabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether Protect rules are enforced on this instance. False does not mean the instance is outside Protect — by default it is still evaluated in shadow, where rules are scored and recorded but never block.',
      ),
    ),
    specter_enabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether Device Intelligence is enabled. Managed automatically or by Clerk support.',
      ),
      v.metadata({ readOnly: true }),
    ),
    checks_bypassed: v.pipe(
      v.boolean(),
      v.description(
        'Whether the instance has opted out of the Protect prerequisite checks, asserting its setup already meets the requirements.',
      ),
    ),
    checks_verified: v.pipe(
      v.boolean(),
      v.description(
        "Whether the Protect system has verified the instance's prerequisite checks. Protect rules are gated on checks being verified, bypassed or exempt.",
      ),
    ),
    checks_exempt: v.pipe(
      v.boolean(),
      v.description(
        'Whether the instance was created into Protect and so was never subject to the prerequisite checks at all.',
      ),
    ),
  }),
  v.metadata({ ref: 'InstanceProtect' }),
)

export type InstanceProtect = v.InferOutput<typeof InstanceProtectSchema>

export const InstanceCommunicationSchema = v.pipe(
  v.pipe(
    v.object({
      object: v.literal('instance_communication'),
      blocked_country_codes: v.pipe(
        v.array(v.string()),
        v.description(
          "ISO 3166-1 alpha-2 country codes that are blocked for SMS delivery on this instance. Codes that aren't recognized are silently dropped.",
        ),
      ),
    }),
    v.description('Per-instance SMS communication settings, including the SMS country blocklist.'),
  ),
  v.metadata({ ref: 'InstanceCommunication' }),
)

export type InstanceCommunication = v.InferOutput<typeof InstanceCommunicationSchema>

export const OAuthApplicationSettingsSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.literal('oauth_application_settings'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    dynamic_oauth_client_registration: v.pipe(
      v.boolean(),
      v.description(
        'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
      ),
    ),
    dynamic_client_allowed_scopes: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
        ),
      ),
    ),
    default_scopes: v.pipe(
      v.nullable(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.description(
        'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Contains built-in keys and custom catalog keys. Null means Clerk-provided defaults. `advertised` does not affect eligibility. An empty input array is stored and returned as null.\n',
      ),
    ),
    oauth_jwt_access_tokens: v.pipe(
      v.boolean(),
      v.description(
        'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
      ),
    ),
    aud_claim_enabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
      ),
    ),
    aud_claim_refresh_backfill_enabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
      ),
    ),
    pkce_required: v.pipe(
      v.boolean(),
      v.description(
        'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
      ),
    ),
    revoke_oauth_grants_on_session_end: v.pipe(
      v.boolean(),
      v.description(
        "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
      ),
    ),
    client_id_metadata_documents_advertised: v.pipe(
      v.boolean(),
      v.description(
        'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
      ),
    ),
    client_id_metadata_documents_only_allow_pre_registered_clients: v.pipe(
      v.boolean(),
      v.description(
        'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
      ),
    ),
    client_id_metadata_documents_block_implicitly_allowed_clients: v.pipe(
      v.boolean(),
      v.description(
        'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
      ),
    ),
  }),
  v.metadata({ ref: 'OAuthApplicationSettings' }),
)

export type OAuthApplicationSettings = v.InferOutput<typeof OAuthApplicationSettingsSchema>

export const OrganizationSettingsSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('organization_settings'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    enabled: v.boolean(),
    max_allowed_memberships: v.pipe(v.number(), v.integer()),
    max_allowed_roles: v.pipe(v.number(), v.integer()),
    max_role_sets_allowed: v.optional(v.pipe(v.number(), v.integer())),
    max_allowed_domains: v.pipe(v.number(), v.integer()),
    max_allowed_permissions: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('max_allowed_permissions is now a no-op, as permissions are now unlimited'),
        v.metadata({ deprecated: true }),
      ),
    ),
    creator_role: v.pipe(
      v.string(),
      v.description('The role key that a user will be assigned after creating an organization.'),
    ),
    admin_delete_enabled: v.pipe(
      v.boolean(),
      v.description(
        'The default for whether an admin can delete an organization with the Frontend API.',
      ),
    ),
    domains_enabled: v.boolean(),
    slug_disabled: v.optional(v.boolean()),
    domains_enrollment_modes: v.array(
      v.picklist(['manual_invitation', 'automatic_invitation', 'automatic_suggestion']),
    ),
    domains_default_role: v.pipe(
      v.string(),
      v.description(
        'The role key that it will be used in order to create an organization invitation or suggestion.',
      ),
    ),
    initial_role_set_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The role set key that it will be used to create new organizations.'),
      ),
    ),
  }),
  v.metadata({ ref: 'OrganizationSettings' }),
)

export type OrganizationSettings = v.InferOutput<typeof OrganizationSettingsSchema>

export const SvixURLSchema = v.pipe(
  v.strictObject({ svix_url: v.string() }),
  v.metadata({ ref: 'SvixURL' }),
)

export type SvixURL = v.InferOutput<typeof SvixURLSchema>

export const JWTTemplateSchema = v.pipe(
  v.strictObject({
    object: v.literal('jwt_template'),
    id: v.string(),
    name: v.string(),
    claims: v.object({}),
    lifetime: v.pipe(v.number(), v.integer()),
    allowed_clock_skew: v.pipe(v.number(), v.integer()),
    custom_signing_key: v.boolean(),
    signing_algorithm: v.string(),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
  }),
  v.metadata({ ref: 'JWTTemplate' }),
)

export type JWTTemplate = v.InferOutput<typeof JWTTemplateSchema>

export const MachineWithoutScopedMachinesSchema = v.pipe(
  v.object({
    object: v.literal('machine'),
    id: v.pipe(v.string(), v.description('Unique identifier for the machine.')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of the machine.'),
    ),
    instance_id: v.pipe(
      v.string(),
      v.description('The ID of the instance this machine belongs to.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.'),
    ),
    default_token_ttl: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 3600),
      v.description(
        'The default time-to-live (TTL) in seconds for tokens created by this machine.',
      ),
    ),
  }),
  v.metadata({ ref: 'MachineWithoutScopedMachines' }),
)

export type MachineWithoutScopedMachines = v.InferOutput<typeof MachineWithoutScopedMachinesSchema>

export const MachineSchema = v.pipe(
  v.intersect([
    MachineWithoutScopedMachinesSchema,
    v.object({
      scoped_machines: v.pipe(
        v.array(MachineWithoutScopedMachinesSchema),
        v.description('Array of machines this machine has access to.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'Machine' }),
)

export type Machine = v.InferOutput<typeof MachineSchema>

export const MachineScopeSchema = v.pipe(
  v.object({
    object: v.literal('machine_scope'),
    from_machine_id: v.pipe(
      v.string(),
      v.description('The ID of the machine that has access to the target machine.'),
    ),
    to_machine_id: v.pipe(
      v.string(),
      v.description('The ID of the machine that is being accessed.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.'),
    ),
  }),
  v.metadata({ ref: 'MachineScope' }),
)

export type MachineScope = v.InferOutput<typeof MachineScopeSchema>

export const OrganizationsSchema = v.pipe(
  v.strictObject({
    data: v.array(OrganizationSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of organizations\n'),
    ),
  }),
  v.metadata({ ref: 'Organizations' }),
)

export type Organizations = v.InferOutput<typeof OrganizationsSchema>

export const ReassignmentMappingsSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.string()),
    v.description('Mappings from source role keys to destination role keys for role reassignment'),
  ),
  v.metadata({ ref: 'ReassignmentMappings' }),
)

export type ReassignmentMappings = v.InferOutput<typeof ReassignmentMappingsSchema>

export const OrganizationWithLogoSchema = v.pipe(
  v.intersect([
    OrganizationSchema,
    v.object({
      logo_url: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      image_url: v.string(),
      has_image: v.boolean(),
    }),
  ]),
  v.metadata({ ref: 'OrganizationWithLogo' }),
)

export type OrganizationWithLogo = v.InferOutput<typeof OrganizationWithLogoSchema>

export const OrganizationInvitationSchema = v.pipe(
  v.pipe(
    v.strictObject({
      object: v.pipe(
        v.literal('organization_invitation'),
        v.description(
          "String representing the object's type. Objects of the same type share the same value.\n",
        ),
      ),
      id: v.string(),
      email_address: v.string(),
      role: v.string(),
      role_name: v.string(),
      organization_id: v.optional(v.string()),
      inviter_id: v.nullable(v.string()),
      public_inviter_data: OrganizationInvitationPublicUserDataSchema,
      status: v.optional(v.string()),
      public_metadata: v.any(),
      private_metadata: v.optional(v.any()),
      url: v.nullable(v.string()),
      expires_at: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp of expiration.'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of creation.'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of last update.'),
      ),
    }),
    v.description('An organization invitation'),
  ),
  v.metadata({ ref: 'OrganizationInvitation' }),
)

export type OrganizationInvitation = v.InferOutput<typeof OrganizationInvitationSchema>

export const OrganizationInvitationsSchema = v.pipe(
  v.strictObject({
    data: v.array(OrganizationInvitationSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of organization invitations\n'),
    ),
  }),
  v.metadata({ ref: 'OrganizationInvitations' }),
)

export type OrganizationInvitations = v.InferOutput<typeof OrganizationInvitationsSchema>

export const PermissionSchema = v.pipe(
  v.object({
    object: v.literal('permission'),
    id: v.string(),
    name: v.string(),
    key: v.string(),
    description: v.string(),
    type: v.string(),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
  }),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const RoleSchema = v.pipe(
  v.strictObject({
    object: v.literal('role'),
    id: v.string(),
    name: v.string(),
    key: v.string(),
    description: v.nullable(v.string()),
    is_creator_eligible: v.pipe(
      v.boolean(),
      v.description('Whether this role is eligible to be an organization creator role'),
    ),
    permissions: v.array(PermissionSchema),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
  }),
  v.metadata({ ref: 'Role' }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const RolesSchema = v.pipe(
  v.strictObject({
    data: v.array(RoleSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of roles\n'),
    ),
  }),
  v.metadata({ ref: 'Roles' }),
)

export type Roles = v.InferOutput<typeof RolesSchema>

export const OrganizationDomainVerificationSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.pipe(
        v.string(),
        v.description(
          'Status of the verification. It can be `unverified`, `verified`, `failed`, or `expired`.',
        ),
      ),
      strategy: v.pipe(v.string(), v.description('Name of the strategy used to verify the domain')),
      attempts: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('How many attempts have been made to verify the domain'),
      ),
      expire_at: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp of when the verification will expire'),
      ),
      verified_at: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'Unix timestamp of when ownership was verified. Only populated on `ownership_verification`; null on `affiliation_verification`.\n',
        ),
      ),
    }),
    v.description('The verification object from an organization domain'),
  ),
  v.metadata({ ref: 'OrganizationDomainVerification' }),
)

export type OrganizationDomainVerification = v.InferOutput<
  typeof OrganizationDomainVerificationSchema
>

export const OrganizationDomainSchema = v.pipe(
  v.pipe(
    v.object({
      object: v.pipe(
        v.literal('organization_domain'),
        v.description(
          "String representing the object's type. Objects of the same type share the same value. Always `organization_domain`\n",
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for the organization domain')),
      organization_id: v.pipe(v.string(), v.description('Unique identifier for the organization')),
      name: v.pipe(v.string(), v.description('Name of the organization domain')),
      enrollment_mode: v.pipe(
        v.picklist([
          'manual_invitation',
          'automatic_invitation',
          'automatic_suggestion',
          'enterprise_sso',
        ]),
        v.description('Mode of enrollment for the domain'),
      ),
      affiliation_email_address: v.pipe(
        v.nullable(v.string()),
        v.description('Affiliation email address for the domain, if available.'),
      ),
      affiliation_verification: v.pipe(
        v.nullable(OrganizationDomainVerificationSchema),
        v.description(
          'Verification details for the user-facing affiliation between the domain and the organization (e.g. affiliation_email_code).\n',
        ),
      ),
      ownership_verification: v.pipe(
        v.nullable(OrganizationDomainVerificationSchema),
        v.description(
          'Verification details for the underlying DNS domain ownership proof (TXT challenge or dashboard override). Null until ownership has been attempted.\n',
        ),
      ),
      verification: v.pipe(
        v.nullable(OrganizationDomainVerificationSchema),
        v.description(
          'Deprecated alias for `affiliation_verification`. Kept for backward compatibility on the current API version; will be removed in the next API version. Prefer `affiliation_verification`.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
      total_pending_invitations: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of pending invitations associated with this domain'),
      ),
      total_pending_suggestions: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of pending suggestions associated with this domain'),
      ),
      public_organization_data: v.optional(
        v.pipe(
          v.nullable(OrganizationInvitationPublicOrganizationDataSchema),
          v.description('Public organization data associated with this domain'),
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp when the domain was created'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of the last update to the domain'),
      ),
    }),
    v.description('An organization domain'),
  ),
  v.metadata({ ref: 'OrganizationDomain' }),
)

export type OrganizationDomain = v.InferOutput<typeof OrganizationDomainSchema>

export const OrganizationDomainsSchema = v.pipe(
  v.strictObject({
    data: v.array(OrganizationDomainSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of organization domains\n'),
    ),
  }),
  v.metadata({ ref: 'OrganizationDomains' }),
)

export type OrganizationDomains = v.InferOutput<typeof OrganizationDomainsSchema>

export const ProxyCheckSchema = v.pipe(
  v.strictObject({
    object: v.literal('proxy_check'),
    id: v.string(),
    domain_id: v.string(),
    last_run_at: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Unix timestamp of last run.\n'),
    ),
    proxy_url: v.string(),
    successful: v.boolean(),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
  }),
  v.metadata({ ref: 'ProxyCheck' }),
)

export type ProxyCheck = v.InferOutput<typeof ProxyCheckSchema>

export const RedirectURLSchema = v.pipe(
  v.strictObject({
    object: v.literal('redirect_url'),
    id: v.string(),
    url: v.string(),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
  }),
  v.metadata({ ref: 'RedirectURL' }),
)

export type RedirectURL = v.InferOutput<typeof RedirectURLSchema>

export const SignInTokenSchema = v.pipe(
  v.strictObject({
    object: v.literal('sign_in_token'),
    id: v.string(),
    status: v.picklist(['pending', 'accepted', 'revoked']),
    user_id: v.string(),
    token: v.optional(v.string()),
    url: v.optional(v.nullable(v.string())),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
  }),
  v.metadata({ ref: 'SignInToken' }),
)

export type SignInToken = v.InferOutput<typeof SignInTokenSchema>

export const SignUpVerificationSchema = v.pipe(
  v.nullable(
    v.partial(
      v.looseObject({
        next_action: v.picklist(['needs_prepare', 'needs_attempt', '']),
        supported_strategies: v.array(v.string()),
      }),
    ),
  ),
  v.metadata({ ref: 'SignUpVerification' }),
)

export type SignUpVerification = v.InferOutput<typeof SignUpVerificationSchema>

export const SignUpVerificationsSchema = v.pipe(
  v.strictObject({
    email_address: SignUpVerificationSchema,
    phone_number: SignUpVerificationSchema,
    web3_wallet: SignUpVerificationSchema,
    external_account: v.nullable(v.object({})),
  }),
  v.metadata({ ref: 'SignUpVerifications' }),
)

export type SignUpVerifications = v.InferOutput<typeof SignUpVerificationsSchema>

export const SignUpSchema = v.pipe(
  v.strictObject({
    object: v.literal('sign_up_attempt'),
    id: v.string(),
    status: v.picklist(['missing_requirements', 'complete', 'abandoned']),
    required_fields: v.array(v.string()),
    optional_fields: v.array(v.string()),
    missing_fields: v.array(v.string()),
    unverified_fields: v.array(v.string()),
    verifications: SignUpVerificationsSchema,
    username: v.nullable(v.string()),
    email_address: v.nullable(v.string()),
    phone_number: v.nullable(v.string()),
    web3_wallet: v.nullable(v.string()),
    password_enabled: v.boolean(),
    first_name: v.nullable(v.string()),
    last_name: v.nullable(v.string()),
    unsafe_metadata: v.optional(v.any()),
    public_metadata: v.optional(v.any()),
    custom_action: v.boolean(),
    external_id: v.nullable(v.string()),
    created_session_id: v.nullable(v.string()),
    created_user_id: v.nullable(v.string()),
    abandon_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp at which the user abandoned the sign up attempt.\n'),
      v.metadata({ examples: [1700690400000] }),
    ),
    legal_accepted_at: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Unix timestamp at which the user accepted the legal requirements.\n'),
      v.metadata({ examples: [1700690400000] }),
    ),
    timezone: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The IANA timezone associated with the sign-up attempt.'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    ),
    locale: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The user locale preference for the sign-up specified as a BCP-47 language tag.',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
    ),
    external_account: v.optional(v.pipe(v.object({}), v.metadata({ deprecated: true }))),
  }),
  v.metadata({ ref: 'SignUp' }),
)

export type SignUp = v.InferOutput<typeof SignUpSchema>

export const OAuthApplicationClientIDMetadataDocumentDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      pre_registered: v.pipe(
        v.boolean(),
        v.description(
          "True when the client was pre-registered through the Dashboard or the Backend API. False when Clerk provisioned it on the client's first OAuth flow.\n",
        ),
      ),
      status: v.pipe(
        v.picklist(['explicitly_allowed', 'implicitly_allowed', 'blocked']),
        v.description(
          'Whether the instance currently admits the client. Pre-registered clients are `explicitly_allowed`. Other clients are `blocked` when the instance blocks implicitly allowed clients, and `implicitly_allowed` otherwise.\n',
        ),
      ),
      metadata_status: v.pipe(
        v.picklist(['ok', 'error', 'metadata_unavailable']),
        v.description(
          'The outcome of the last metadata document fetch, or `metadata_unavailable` when no fetched document backs the client.\n',
        ),
      ),
      metadata_fetched_at: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'Unix timestamp in milliseconds of the last successful metadata document fetch.\n',
        ),
      ),
      metadata_error: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Why the last metadata document fetch failed, when `metadata_status` is `error`.\n',
        ),
      ),
    }),
    v.description(
      'The admission and metadata state of a client identified by a Client ID Metadata Document. Null unless `client_id_metadata_document` is true.\n',
    ),
  ),
  v.metadata({ ref: 'OAuthApplicationClientIDMetadataDocumentDetails' }),
)

export type OAuthApplicationClientIDMetadataDocumentDetails = v.InferOutput<
  typeof OAuthApplicationClientIDMetadataDocumentDetailsSchema
>

export const OAuthApplicationSchema = v.pipe(
  v.object({
    object: v.literal('oauth_application'),
    id: v.string(),
    instance_id: v.string(),
    name: v.string(),
    client_id: v.string(),
    client_uri: v.nullable(v.string()),
    client_image_url: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The URL of the application's logo. For a client identified by a Client ID Metadata Document, this is the copy of the document's `logo_uri` that Clerk imports and hosts. Clerk starts the import when the client is registered or first starts an OAuth flow, and this is null until the import finishes.\n",
      ),
    ),
    dynamically_registered: v.boolean(),
    client_id_metadata_document: v.pipe(
      v.boolean(),
      v.description(
        "True when `client_id` is the HTTPS URL of the client's Client ID Metadata Document (CIMD) rather than an identifier Clerk generated. The metadata document defines the client's redirect URIs. Clerk always makes these clients public, with PKCE and the consent screen required.\n",
      ),
    ),
    client_id_metadata_document_details: v.nullable(
      OAuthApplicationClientIDMetadataDocumentDetailsSchema,
    ),
    consent_screen_enabled: v.boolean(),
    pkce_required: v.boolean(),
    audience_uri: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The active application audience URI, whose registry identity is permanently reserved to this application.',
      ),
    ),
    token_exchange_enabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether this confidential application accepts token exchanges from its active audience.',
      ),
    ),
    device_authorization_grant_enabled: v.boolean(),
    public: v.boolean(),
    scopes: v.pipe(
      v.string(),
      v.description(
        'The complete scope ceiling for the OAuth application, as a space-delimited list of built-in and assigned custom scope keys.\n',
      ),
    ),
    redirect_uris: v.array(v.string()),
    callback_url: v.pipe(
      v.string(),
      v.description('Deprecated: Use redirect_uris instead.\n'),
      v.metadata({ deprecated: true }),
    ),
    authorize_url: v.string(),
    token_fetch_url: v.string(),
    user_info_url: v.string(),
    discovery_url: v.string(),
    token_introspection_url: v.string(),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
  }),
  v.metadata({ ref: 'OAuthApplication' }),
)

export type OAuthApplication = v.InferOutput<typeof OAuthApplicationSchema>

export const OAuthApplicationsSchema = v.pipe(
  v.strictObject({
    data: v.array(OAuthApplicationSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of OAuth applications\n'),
    ),
  }),
  v.metadata({ ref: 'OAuthApplications' }),
)

export type OAuthApplications = v.InferOutput<typeof OAuthApplicationsSchema>

export const OAuthApplicationWithSecretSchema = v.pipe(
  v.intersect([
    OAuthApplicationSchema,
    v.partial(
      v.object({ client_secret: v.pipe(v.string(), v.description('Empty if public client.\n')) }),
    ),
  ]),
  v.metadata({ ref: 'OAuthApplicationWithSecret' }),
)

export type OAuthApplicationWithSecret = v.InferOutput<typeof OAuthApplicationWithSecretSchema>

export const SAMLConnectionAttributeMappingSchema = v.pipe(
  v.strictObject({
    user_id: v.string(),
    email_address: v.string(),
    first_name: v.string(),
    last_name: v.string(),
  }),
  v.metadata({ ref: 'SAMLConnectionAttributeMapping' }),
)

export type SAMLConnectionAttributeMapping = v.InferOutput<
  typeof SAMLConnectionAttributeMappingSchema
>

export const SAMLConnectionLoginHintSchema = v.pipe(
  v.pipe(
    v.strictObject({
      mode: v.pipe(
        v.picklist(['email_address', 'custom_attribute', 'off']),
        v.description('Controls the login_hint sent to the IdP on SSO sign-in'),
      ),
      source: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
          ),
        ),
      ),
    }),
    v.description('Configuration for the login_hint sent to the IdP on SSO sign-in'),
  ),
  v.metadata({ ref: 'SAMLConnectionLoginHint' }),
)

export type SAMLConnectionLoginHint = v.InferOutput<typeof SAMLConnectionLoginHintSchema>

export const SAMLConnectionSchema = v.pipe(
  v.union([v.any(), v.any()]),
  v.metadata({ ref: 'SAMLConnection' }),
)

export type SAMLConnection = v.InferOutput<typeof SAMLConnectionSchema>

export const SAMLConnectionsSchema = v.pipe(
  v.strictObject({
    data: v.array(SAMLConnectionSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of SAML Connections\n'),
    ),
  }),
  v.metadata({ ref: 'SAMLConnections' }),
)

export type SAMLConnections = v.InferOutput<typeof SAMLConnectionsSchema>

export const EnterpriseConnectionSchema = v.pipe(
  v.object({
    object: v.literal('enterprise_connection'),
    id: v.pipe(v.string(), v.description('The enterprise connection ID')),
    name: v.pipe(v.string(), v.description('The display name of the connection')),
    provider: v.string(),
    logo_public_url: v.optional(v.nullable(v.string())),
    active: v.pipe(v.boolean(), v.description('Whether the enterprise connection is active')),
    domains: v.pipe(
      v.array(v.string()),
      v.description('Domains associated with the enterprise connection'),
    ),
    organization_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Organization ID when the connection is linked to an organization'),
      ),
    ),
    sync_user_attributes: v.optional(
      v.pipe(
        v.boolean(),
        v.description("Controls whether to update the user's attributes on each sign-in"),
      ),
    ),
    disable_additional_identifications: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, users cannot add additional identifications when using this connection',
        ),
      ),
    ),
    allow_organization_account_linking: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether this connection supports account linking via organization membership',
        ),
      ),
    ),
    custom_attributes: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            name: v.pipe(v.string(), v.description('Display name for the custom attribute')),
            key: v.pipe(
              v.string(),
              v.description(
                "Key used to store the attribute in the user's public/private/unsafe metadata",
              ),
            ),
            sso_path: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Path to extract the attribute value from SSO claims (SAML assertions or OIDC claims)',
                ),
              ),
            ),
            scim_path: v.optional(
              v.pipe(
                v.string(),
                v.description('GJSON path to extract the attribute value from SCIM user resources'),
              ),
            ),
            directory_path: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'GJSON path to extract the attribute value from directory sync user resources. Same value as `scim_path`.',
                ),
              ),
            ),
            multi_valued: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
                ),
              ),
            ),
          }),
        ),
        v.description(
          "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning",
        ),
      ),
    ),
    saml_connection: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('SAML connection ID')),
              name: v.pipe(v.string(), v.description('SAML connection display name')),
              idp_entity_id: v.pipe(
                v.nullable(v.string()),
                v.description('IdP entity ID (optional, when connection details are loaded)'),
              ),
              idp_sso_url: v.pipe(
                v.nullable(v.string()),
                v.description('IdP SSO URL (optional, when connection details are loaded)'),
              ),
              idp_certificate: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Primary IdP X.509 signing certificate (optional, when connection details are loaded)',
                ),
              ),
              idp_certificate_issued_at: v.pipe(
                v.nullable(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
                v.description(
                  "Unix timestamp (milliseconds) of the primary certificate's X.509 NotBefore",
                ),
              ),
              idp_certificate_expires_at: v.pipe(
                v.nullable(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
                v.description(
                  "Unix timestamp (milliseconds) of the primary certificate's X.509 NotAfter",
                ),
              ),
              idp_certificates: v.pipe(
                v.array(
                  v.object({
                    certificate: v.pipe(
                      v.string(),
                      v.description('The X.509 certificate, base64 DER without PEM armor'),
                    ),
                    issued_at: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                      ),
                      v.description('Unix timestamp (milliseconds) of the X.509 NotBefore'),
                    ),
                    expires_at: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                      ),
                      v.description('Unix timestamp (milliseconds) of the X.509 NotAfter'),
                    ),
                  }),
                ),
                v.description(
                  'Every IdP signing certificate the connection trusts, primary first. A SAML response verifies against any of them.\n',
                ),
              ),
              idp_metadata_url: v.pipe(
                v.nullable(v.string()),
                v.description('IdP metadata URL (optional, when connection details are loaded)'),
              ),
              acs_url: v.pipe(
                v.nullable(v.string()),
                v.description('Assertion Consumer Service URL'),
              ),
              sp_entity_id: v.pipe(
                v.nullable(v.string()),
                v.description('Service Provider entity ID'),
              ),
              sp_metadata_url: v.pipe(
                v.nullable(v.string()),
                v.description('Service Provider metadata URL'),
              ),
              active: v.pipe(v.boolean(), v.description('Whether the SAML connection is active')),
              allow_idp_initiated: v.pipe(
                v.boolean(),
                v.description('Whether IdP-initiated SSO is allowed'),
              ),
              allow_subdomains: v.pipe(
                v.boolean(),
                v.description('Whether subdomains are allowed for domain matching'),
              ),
              force_authn: v.pipe(v.boolean(), v.description('Whether to force re-authentication')),
              login_hint: v.pipe(
                v.object({
                  mode: v.pipe(
                    v.picklist(['email_address', 'custom_attribute', 'off']),
                    v.description('Controls the login_hint sent to the IdP on SSO sign-in'),
                  ),
                  source: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                      ),
                    ),
                  ),
                }),
                v.description('Configuration for the login_hint sent to the IdP on SSO sign-in'),
              ),
            }),
          ),
        ),
        v.description('Present when the enterprise connection uses SAML'),
      ),
    ),
    oauth_config: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('OAuth config ID')),
              name: v.pipe(v.string(), v.description('Custom OIDC provider display name')),
              provider_key: v.pipe(
                v.string(),
                v.description(
                  'OAuth provider key (e.g. oidc_custom, oidc_ghe_*, oidc_gitlab_ent_*)',
                ),
              ),
              client_id: v.pipe(v.nullable(v.string()), v.description('OAuth client ID')),
              discovery_url: v.pipe(v.nullable(v.string()), v.description('OIDC discovery URL')),
              auth_url: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'OAuth authorization endpoint URL (present when configured or resolved from discovery)',
                ),
              ),
              token_url: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'OAuth token endpoint URL (present when configured or resolved from discovery)',
                ),
              ),
              user_info_url: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'OIDC userinfo endpoint URL (present when configured or resolved from discovery)',
                ),
              ),
              requires_pkce: v.pipe(
                v.boolean(),
                v.description('Whether PKCE is required for this OAuth client'),
              ),
              logo_public_url: v.pipe(
                v.nullable(v.string()),
                v.description('Logo URL for the provider'),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Unix timestamp in milliseconds when the config was created'),
              ),
              updated_at: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Unix timestamp in milliseconds when the config was last updated'),
              ),
            }),
          ),
        ),
        v.description('Present when the enterprise connection uses OIDC or EASIE'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp in milliseconds when the connection was created'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp in milliseconds when the connection was last updated'),
    ),
  }),
  v.metadata({ ref: 'EnterpriseConnection' }),
)

export type EnterpriseConnection = v.InferOutput<typeof EnterpriseConnectionSchema>

export const EnterpriseConnectionsSchema = v.pipe(
  v.strictObject({
    data: v.array(EnterpriseConnectionSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of enterprise connections'),
    ),
  }),
  v.metadata({ ref: 'EnterpriseConnections' }),
)

export type EnterpriseConnections = v.InferOutput<typeof EnterpriseConnectionsSchema>

export const EnterpriseConnectionTestRunSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The test run ID')),
    status: v.pipe(
      v.picklist(['pending', 'success', 'failed']),
      v.description('The status of the test run'),
    ),
    connection_type: v.pipe(
      v.picklist(['saml', 'oauth']),
      v.description('The type of enterprise connection the test run was performed against'),
    ),
    parsed_user_info: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.strictObject({
              email_address: v.string(),
              first_name: v.string(),
              last_name: v.string(),
              user_id: v.string(),
            }),
          ),
        ),
        v.description('The user information parsed from the IdP response'),
      ),
    ),
    logs: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            level: v.string(),
            code: v.optional(v.string()),
            short_message: v.optional(v.string()),
            message: v.string(),
          }),
        ),
        v.description('Log entries captured during the test run'),
      ),
    ),
    saml: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.strictObject({
              saml_request: v.string(),
              saml_response: v.string(),
              relay_state: v.string(),
            }),
          ),
        ),
        v.description('SAML-specific metadata, present for SAML connections'),
      ),
    ),
    oauth: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.strictObject({
              id_token: v.string(),
              access_token: v.string(),
              user_info: v.string(),
            }),
          ),
        ),
        v.description('OAuth-specific metadata, present for OIDC connections'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp in milliseconds when the test run was created'),
    ),
  }),
  v.metadata({ ref: 'EnterpriseConnectionTestRun' }),
)

export type EnterpriseConnectionTestRun = v.InferOutput<typeof EnterpriseConnectionTestRunSchema>

export const EnterpriseConnectionTestRunsSchema = v.pipe(
  v.strictObject({
    data: v.array(EnterpriseConnectionTestRunSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of test runs'),
    ),
  }),
  v.metadata({ ref: 'EnterpriseConnectionTestRuns' }),
)

export type EnterpriseConnectionTestRuns = v.InferOutput<typeof EnterpriseConnectionTestRunsSchema>

export const EnterpriseConnectionTestRunResponseSchema = v.pipe(
  v.strictObject({
    url: v.pipe(
      v.string(),
      v.description('A short-lived URL that can be used to initiate the test run flow'),
    ),
  }),
  v.metadata({ ref: 'EnterpriseConnectionTestRunResponse' }),
)

export type EnterpriseConnectionTestRunResponse = v.InferOutput<
  typeof EnterpriseConnectionTestRunResponseSchema
>

export const TestingTokenSchema = v.pipe(
  v.object({
    object: v.literal('testing_token'),
    token: v.pipe(
      v.string(),
      v.description(
        'The actual token. This value is meant to be passed in the `__clerk_testing_token` query parameter with requests to the Frontend API.',
      ),
      v.metadata({ examples: ['1713877200-c_2J2MvPu9PnXcuhbPZNao0LOXqK9A7YrnBn0HmIWxy'] }),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description("Unix timestamp of the token's expiration time.\n"),
      v.metadata({ examples: [1713880800] }),
    ),
  }),
  v.metadata({ ref: 'TestingToken' }),
)

export type TestingToken = v.InferOutput<typeof TestingTokenSchema>

export const WaitlistEntrySchema = v.pipe(
  v.strictObject({
    object: v.literal('waitlist_entry'),
    id: v.string(),
    email_address: v.pipe(v.string(), v.email()),
    status: v.pipe(
      v.picklist(['pending', 'invited', 'rejected', 'completed']),
      v.metadata({ examples: ['pending'] }),
    ),
    is_locked: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the waitlist entry is locked. Locked entries are being processed in a batch action and are unavailable for other actions.\n',
        ),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of creation.\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of last update.\n'),
    ),
    invitation: v.optional(v.nullable(InvitationSchema)),
  }),
  v.metadata({ ref: 'WaitlistEntry' }),
)

export type WaitlistEntry = v.InferOutput<typeof WaitlistEntrySchema>

export const PaginatedCommercePlanResponseSchema = v.pipe(
  v.strictObject({
    data: v.pipe(v.array(CommercePlanSchema), v.description('Array of commerce plans.')),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of commerce plans.'),
    ),
  }),
  v.metadata({ ref: 'PaginatedCommercePlanResponse' }),
)

export type PaginatedCommercePlanResponse = v.InferOutput<
  typeof PaginatedCommercePlanResponseSchema
>

export const PaginatedCommerceSubscriptionItemResponseSchema = v.pipe(
  v.strictObject({
    data: v.pipe(
      v.array(CommerceSubscriptionItemSchema),
      v.description('Array of commerce subscription items.'),
    ),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of commerce subscription items.'),
    ),
  }),
  v.metadata({ ref: 'PaginatedCommerceSubscriptionItemResponse' }),
)

export type PaginatedCommerceSubscriptionItemResponse = v.InferOutput<
  typeof PaginatedCommerceSubscriptionItemResponseSchema
>

export const ExtendFreeTrialRequestSchema = v.pipe(
  v.strictObject({
    extend_to: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'RFC3339 timestamp to extend the free trial to.\nMust be in the future and not more than 365 days from now.',
      ),
      v.metadata({ examples: ['2026-01-08T00:00:00Z'] }),
    ),
  }),
  v.metadata({ ref: 'ExtendFreeTrialRequest' }),
)

export type ExtendFreeTrialRequest = v.InferOutput<typeof ExtendFreeTrialRequestSchema>

export const PriceTransitionRequestSchema = v.pipe(
  v.strictObject({
    from_price_id: v.pipe(
      v.string(),
      v.description('The current price ID of the subscription item.'),
    ),
    to_price_id: v.pipe(v.string(), v.description('The target price ID to transition to.')),
  }),
  v.metadata({ ref: 'PriceTransitionRequest' }),
)

export type PriceTransitionRequest = v.InferOutput<typeof PriceTransitionRequestSchema>

export const BillingPriceResponseSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('commerce_price'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the price.')),
    plan_id: v.pipe(v.string(), v.description('Unique identifier for the associated plan.')),
    instance_id: v.pipe(v.string(), v.description('Unique identifier for the instance.')),
    currency: v.pipe(v.string(), v.description('The currency code (e.g., "USD").')),
    currency_symbol: v.pipe(v.string(), v.description('The currency symbol (e.g., "$").')),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount in cents for the price.'),
    ),
    annual_monthly_amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The monthly amount in cents when billed annually.'),
    ),
    fee: v.nullable(CommerceMoneyResponseSchema),
    annual_monthly_fee: v.nullable(CommerceMoneyResponseSchema),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The description of the price.')),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Whether this price is the default price for its plan.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (milliseconds) of creation.'),
    ),
    supported_billing_periods: v.pipe(
      v.picklist(['month', 'annual', 'both']),
      v.description('Which billing periods this price supports.'),
    ),
  }),
  v.metadata({ ref: 'BillingPriceResponse' }),
)

export type BillingPriceResponse = v.InferOutput<typeof BillingPriceResponseSchema>

export const CommercePriceTransitionDetailsSchema = v.pipe(
  v.strictObject({
    previous_plan: CommercePlanSchema,
    previous_price: BillingPriceResponseSchema,
    effective_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (milliseconds) when the new price takes effect.'),
    ),
    effective_mode: v.pipe(
      v.picklist(['immediate', 'end_of_period']),
      v.description('When the new price takes effect.'),
    ),
    next_billing_date: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Unix timestamp (milliseconds) for the next billing date.'),
      ),
    ),
    charged_immediately: v.pipe(
      v.boolean(),
      v.description('Whether an immediate charge was made.'),
    ),
    immediate_charge: v.optional(
      v.pipe(
        v.nullable(CommerceMoneyResponseSchema),
        v.description('Amount charged immediately, if any.'),
      ),
    ),
    previous_subscription_item_status: v.pipe(
      v.picklist(['canceled', 'ended', 'abandoned']),
      v.description('The status of the previous subscription item after transition.'),
    ),
    previous_subscription_item_id: v.pipe(
      v.string(),
      v.description('The ID of the previous subscription item.'),
    ),
  }),
  v.metadata({ ref: 'CommercePriceTransitionDetails' }),
)

export type CommercePriceTransitionDetails = v.InferOutput<
  typeof CommercePriceTransitionDetailsSchema
>

export const CommercePriceTransitionResponseSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('commerce_price_transition'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    subscription_item: CommerceSubscriptionItemSchema,
    transition: CommercePriceTransitionDetailsSchema,
  }),
  v.metadata({ ref: 'CommercePriceTransitionResponse' }),
)

export type CommercePriceTransitionResponse = v.InferOutput<
  typeof CommercePriceTransitionResponseSchema
>

export const ApplyCommerceDiscountRequestSchema = v.pipe(
  v.strictObject({
    discount_id: v.pipe(
      v.string(),
      v.description('The ID of the discount to apply to the subscription item.'),
    ),
  }),
  v.metadata({ ref: 'ApplyCommerceDiscountRequest' }),
)

export type ApplyCommerceDiscountRequest = v.InferOutput<typeof ApplyCommerceDiscountRequestSchema>

export const CommerceDiscountRedemptionResponseSchema = v.pipe(
  v.strictObject({
    object: v.pipe(
      v.literal('commerce_discount_redemption'),
      v.description(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the discount redemption.')),
    subscription_item_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the subscription item the discount was applied to.'),
    ),
    discount_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the discount that was applied.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('The display name of the discount.'))),
    source: v.pipe(
      v.picklist(['promotion', 'manual', 'promo_code']),
      v.description('How the discount was applied to the subscription item.'),
    ),
    promo_code: v.optional(
      v.pipe(
        v.string(),
        v.description('The promo code used to redeem the discount, when applicable.'),
      ),
    ),
    effect: v.optional(
      v.pipe(
        v.picklist(['percentage', 'fixed_amount']),
        v.description('The snapshotted discount effect.'),
      ),
    ),
    percent_off: v.optional(
      v.pipe(v.nullable(v.number()), v.description('Percent off when the effect is percentage.')),
    ),
    amount_off: v.optional(
      v.pipe(
        v.nullable(CommerceMoneyResponseSchema),
        v.description('Fixed amount off when the effect is fixed_amount.'),
      ),
    ),
    amount: v.optional(
      v.pipe(
        v.nullable(CommerceMoneyResponseSchema),
        v.description(
          "How much this discount takes off the subscription item's next renewal charge.\nPresent for either effect when next-payment data is available.",
        ),
      ),
    ),
    cycles_remaining: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Remaining billing cycles the discount applies to. Null means the discount lasts forever.',
      ),
    ),
    cycles_applied: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of billing cycles the discount has already been applied to.'),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['active', 'exhausted', 'removed']),
        v.description('Current status of the discount redemption.'),
      ),
    ),
    redeemed_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp (in milliseconds) when the discount was redeemed.'),
    ),
    redeemed_by: v.pipe(
      v.nullable(v.string()),
      v.description('Identifier of the actor that redeemed the discount, when available.'),
    ),
  }),
  v.metadata({ ref: 'CommerceDiscountRedemptionResponse' }),
)

export type CommerceDiscountRedemptionResponse = v.InferOutput<
  typeof CommerceDiscountRedemptionResponseSchema
>

export const PermissionsSchema = v.pipe(
  v.strictObject({
    data: v.array(PermissionSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of permissions\n'),
    ),
  }),
  v.metadata({ ref: 'Permissions' }),
)

export type Permissions = v.InferOutput<typeof PermissionsSchema>

export const RoleSetItemSchema = v.pipe(
  v.pipe(
    v.strictObject({
      object: v.literal('role_set_item'),
      id: v.pipe(v.string(), v.description('The unique identifier of the role')),
      name: v.pipe(v.string(), v.description('The name of the role')),
      key: v.pipe(
        v.string(),
        v.description('The key of the role (e.g., "org:admin", "org:member")'),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('Optional description of the role'),
      ),
      members_count: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The number of members assigned to this role within the role set'),
        ),
      ),
      has_members: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether this role has any members assigned within the role set'),
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of role creation'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of last role update'),
      ),
    }),
    v.description('A role within a role set'),
  ),
  v.metadata({ ref: 'RoleSetItem' }),
)

export type RoleSetItem = v.InferOutput<typeof RoleSetItemSchema>

export const RoleSetMigrationSchema = v.pipe(
  v.pipe(
    v.strictObject({
      object: v.literal('role_set_migration'),
      id: v.pipe(v.string(), v.description('The unique identifier of the migration')),
      organization_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The organization ID if the migration is scoped to a specific organization',
          ),
        ),
      ),
      instance_id: v.pipe(v.string(), v.description('The instance ID this migration belongs to')),
      source_role_set_id: v.pipe(
        v.string(),
        v.description('The ID of the source role set being migrated from'),
      ),
      dest_role_set_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The ID of the destination role set being migrated to'),
        ),
      ),
      trigger_type: v.pipe(
        v.string(),
        v.description('What triggered this migration (e.g., "role_set_deletion", "role_removal")'),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'Current status of the migration (e.g., "enqueued", "in_progress", "completed")',
        ),
      ),
      migrated_members: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of members that have been migrated so far'),
      ),
      mappings: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), v.string())),
          v.description('Role key mappings from source to destination roles'),
        ),
      ),
      started_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Unix timestamp when the migration started'),
        ),
      ),
      completed_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Unix timestamp when the migration completed'),
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of migration creation'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of last migration update'),
      ),
    }),
    v.description('Information about an ongoing role set migration'),
  ),
  v.metadata({ ref: 'RoleSetMigration' }),
)

export type RoleSetMigration = v.InferOutput<typeof RoleSetMigrationSchema>

export const RoleSetSchema = v.pipe(
  v.pipe(
    v.strictObject({
      object: v.literal('role_set'),
      id: v.pipe(v.string(), v.description('The unique identifier of the role set')),
      name: v.pipe(v.string(), v.description('The name of the role set')),
      key: v.pipe(
        v.string(),
        v.description('A unique key for the role set (e.g., "role_set:default")'),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('Optional description of the role set'),
      ),
      roles: v.pipe(
        v.array(RoleSetItemSchema),
        v.description('The list of roles in this role set'),
      ),
      default_role: v.optional(
        v.pipe(
          v.nullable(RoleSetItemSchema),
          v.description('The default role assigned to new organization members'),
        ),
      ),
      creator_role: v.optional(
        v.pipe(
          v.nullable(RoleSetItemSchema),
          v.description('The role assigned to the creator of an organization'),
        ),
      ),
      type: v.pipe(
        v.picklist(['initial', 'custom']),
        v.description('The type of the role set ("initial" or "custom")'),
      ),
      role_set_migration: v.optional(
        v.pipe(
          v.nullable(RoleSetMigrationSchema),
          v.description(
            'Active migration information, only present when status is "enqueued" or "in_progress"',
          ),
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of role set creation'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of last role set update'),
      ),
    }),
    v.description(
      'A role set defines a collection of roles that can be assigned to organization members',
    ),
  ),
  v.metadata({ ref: 'RoleSet' }),
)

export type RoleSet = v.InferOutput<typeof RoleSetSchema>

export const RoleSetsSchema = v.pipe(
  v.strictObject({
    data: v.array(RoleSetSchema),
    total_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of role sets'),
    ),
  }),
  v.metadata({ ref: 'RoleSets' }),
)

export type RoleSets = v.InferOutput<typeof RoleSetsSchema>

export const LogApplicationContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('The application ID.')),
        name: v.pipe(v.nullable(v.string()), v.description('The application name.')),
      }),
    ),
    v.description('Application context information.'),
  ),
  v.metadata({ ref: 'LogApplicationContext' }),
)

export type LogApplicationContext = v.InferOutput<typeof LogApplicationContextSchema>

export const LogDomainContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('The domain ID.')),
        name: v.pipe(v.nullable(v.string()), v.description('The domain name.')),
      }),
    ),
    v.description('Domain context information.'),
  ),
  v.metadata({ ref: 'LogDomainContext' }),
)

export type LogDomainContext = v.InferOutput<typeof LogDomainContextSchema>

export const LogEnvironmentContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.nullable(v.string()),
          v.description('The environment type (e.g., "development", "production").'),
        ),
        application: LogApplicationContextSchema,
        domain: LogDomainContextSchema,
        primary_domain: LogDomainContextSchema,
      }),
    ),
    v.description('Environment context for the log event.'),
  ),
  v.metadata({ ref: 'LogEnvironmentContext' }),
)

export type LogEnvironmentContext = v.InferOutput<typeof LogEnvironmentContextSchema>

export const LogBrowserContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.nullable(v.string()), v.description('The browser name.')),
        version: v.pipe(v.nullable(v.string()), v.description('The browser version.')),
      }),
    ),
    v.description('Browser information.'),
  ),
  v.metadata({ ref: 'LogBrowserContext' }),
)

export type LogBrowserContext = v.InferOutput<typeof LogBrowserContextSchema>

export const LogLocationContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        city: v.pipe(v.nullable(v.string()), v.description('The city name.')),
        country: v.pipe(
          v.nullable(v.string()),
          v.description('The country, as recorded for the event.'),
        ),
        country_code: v.pipe(
          v.string(),
          v.description(
            'The ISO 3166-1 alpha-2 code of `country`. Omitted when the\ncountry cannot be resolved to a known code.',
          ),
          v.metadata({ examples: ['US'] }),
        ),
      }),
    ),
    v.description('Geographic location information.'),
  ),
  v.metadata({ ref: 'LogLocationContext' }),
)

export type LogLocationContext = v.InferOutput<typeof LogLocationContextSchema>

export const LogDeviceContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ip_address: v.pipe(v.nullable(v.string()), v.description('The IP address of the client.')),
        user_agent: v.pipe(
          v.nullable(v.string()),
          v.description('The user agent string of the client.'),
        ),
        browser: LogBrowserContextSchema,
        device_type: v.pipe(
          v.nullable(v.string()),
          v.description('The type of device (e.g., "desktop", "mobile", "tablet").'),
        ),
        is_mobile: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether the device is a mobile device.'),
        ),
        location: LogLocationContextSchema,
        clerk_js_version: v.pipe(
          v.nullable(v.string()),
          v.description('The version of Clerk.js used by the client.'),
        ),
        is_native: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether the client is a native application.'),
        ),
      }),
    ),
    v.description('Device information for the log event.'),
  ),
  v.metadata({ ref: 'LogDeviceContext' }),
)

export type LogDeviceContext = v.InferOutput<typeof LogDeviceContextSchema>

export const LogContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        environment: LogEnvironmentContextSchema,
        device: v.nullable(LogDeviceContextSchema),
      }),
    ),
    v.description('Context information about the environment and device where the event occurred.'),
  ),
  v.metadata({ ref: 'LogContext' }),
)

export type LogContext = v.InferOutput<typeof LogContextSchema>

export const LogSchema = v.pipe(
  v.pipe(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('String representing the object\'s type. Always "log".'),
        v.metadata({ examples: ['log'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the log event.'),
      ),
      event_time: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The timestamp when the event occurred (Unix timestamp in milliseconds).'),
      ),
      actor: v.pipe(
        v.string(),
        v.description(
          'The ID of whoever triggered the event. `actor_type` says what kind\nof principal it is: an end user, a Clerk Dashboard user, an\ninstance key, an API key, an integration, or Clerk itself. In an\nimpersonated session, it is the impersonated user and\n`impersonator` holds whoever started the impersonation.',
        ),
      ),
      actor_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The kind of principal the `actor` identifies, classified when the\nevent was recorded: `user` (an end user of your application),\n`dashboard_user` (a member of your Clerk Dashboard workspace),\n`instance_key`, `api_key`, `integration`, or `clerk_system`.',
          ),
          v.metadata({ examples: ['dashboard_user'] }),
        ),
      ),
      impersonator: v.optional(
        v.pipe(
          v.nullable(
            v.partial(
              v.object({
                user_id: v.pipe(
                  v.nullable(v.string()),
                  v.description('The user ID of the impersonator.'),
                ),
              }),
            ),
          ),
          v.description('The impersonator that performed the action.'),
        ),
      ),
      subject: v.pipe(
        v.string(),
        v.description(
          "The ID of the resource the event is about, such as a user or an\norganization. A change to a child record, such as an email address\nor a membership, uses the ID of its parent user or organization.\nEvents that affect several resources use their lowest common\nparent, and side effects use the primary resource's subject. The\ninstance ID is used when nothing more specific applies.\nEvents in the same flow can have different subjects; use\n`group_id` to follow a flow.",
        ),
      ),
      type: v.pipe(v.string(), v.description('The type of the log event.')),
      client_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The client ID of the request. Set on FAPI requests, unset on BAPI requests.',
          ),
        ),
      ),
      source: v.pipe(
        v.nullable(v.string()),
        v.description('The source service that generated the event.'),
      ),
      session_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The ID of the session the event occurred in, if any.'),
        ),
      ),
      trace_id: v.pipe(
        v.string(),
        v.description('Trace ID for distributed tracing (32 hex characters).'),
      ),
      span_id: v.pipe(
        v.string(),
        v.description('Span ID for distributed tracing (16 hex characters).'),
      ),
      parent_span_id: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Parent span ID for hierarchical tracing.')),
      ),
      event_context: LogContextSchema,
      group_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ID of the event group (a flow such as a sign-in) the event\nbelongs to, e.g. a sign-in ID. Null for an event outside any group.',
          ),
        ),
      ),
      group_type: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The kind of event group the event belongs to, e.g. `sign_in`. Null for an event outside any group.',
          ),
        ),
      ),
      group_started_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description(
            "When the event's group started (Unix timestamp in milliseconds). Null for an event outside any group.",
          ),
        ),
      ),
      payload: v.optional(
        v.pipe(
          v.any(),
          v.description(
            "Present only when the request selected payload fields via\n`payload_fields`. Partial by construction: contains just the\nrequested fields, keyed by their dot-paths, with fields absent\nfrom this event's payload omitted (an empty object when the\nevent carries none of them). Use the single-event endpoint for\nthe full payload.",
          ),
        ),
      ),
    }),
    v.description('A log entry representing a recorded event.'),
  ),
  v.metadata({ ref: 'Log' }),
)

export type Log = v.InferOutput<typeof LogSchema>

export const LogGroupSchema = v.pipe(
  v.pipe(
    v.object({
      object: v.pipe(
        v.literal('log_group'),
        v.description('String representing the object\'s type. Always "log_group".'),
      ),
      group_id: v.pipe(v.string(), v.description("The group's ID, e.g. a sign-in ID.")),
      group_type: v.pipe(
        v.string(),
        v.description('The kind of flow the group collects, e.g. `sign_in`.'),
      ),
      started_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'When the flow started (Unix timestamp in milliseconds). The list sorts groups by it.',
        ),
      ),
      event_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of events in the group.'),
      ),
      matched_event_count: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            "How many of the group's events matched the request's event filters. Present only when event filters were applied.",
          ),
        ),
      ),
      status: v.pipe(
        v.nullable(v.string()),
        v.description(
          'How the flow ended: `completed`, `failed`, or `abandoned` when\nnothing concluded it before its abandon deadline passed (a\nsign-in or sign-up nobody finished). Null while the flow is still\ngoing.',
        ),
      ),
      status_label: v.pipe(
        v.nullable(v.string()),
        v.description('A display label for `status`. Null when `status` is.'),
      ),
      subject: v.pipe(
        v.string(),
        v.description(
          "Who the flow is about: the user ID of the latest event in the\ngroup whose subject is a user, or, when the flow never\nidentified a user, the first event's subject (usually the\ninstance ID). Unlike `first_event.subject`, it names the user\neven when the flow started before the user was known.",
        ),
      ),
      first_event: v.pipe(
        v.nullable(LogSchema),
        v.description(
          "The group's first log, even when event filters left it out of\n`events`, for showing how the flow started (subject, IP,\nlocation).",
        ),
      ),
      events: v.pipe(
        v.array(LogSchema),
        v.description(
          "The group's first events, oldest first. Only events matching the request's event filters when any were applied.",
        ),
      ),
      has_more_events: v.pipe(
        v.boolean(),
        v.description(
          'Whether the group has more events than `events` holds. Load them from the group events endpoint.',
        ),
      ),
      events_cursor: v.pipe(
        v.nullable(v.string()),
        v.description(
          'When `has_more_events` is true, the `starting_after` to pass to the group events endpoint to load the rest. Null otherwise.',
        ),
      ),
    }),
    v.description(
      'An event group in the grouped log list: the events of one flow, such\nas a sign-in, shown as a single item.',
    ),
  ),
  v.metadata({ ref: 'LogGroup' }),
)

export type LogGroup = v.InferOutput<typeof LogGroupSchema>

export const LogSchemaFieldSchema = v.pipe(
  v.pipe(
    v.object({
      path: v.pipe(
        v.string(),
        v.description(
          "The field's dot-path (nested fields use dots, e.g.\n`captcha_attempt_payload.provider`) — the exact string\n`payload_filter` and `payload_fields` accept.",
        ),
        v.metadata({ examples: ['user_id'] }),
      ),
      type: v.pipe(
        v.picklist(['string', 'boolean', 'integer', 'number']),
        v.description("The field's data type."),
      ),
      optional: v.pipe(
        v.boolean(),
        v.description(
          'Whether the field is optional in the payload. Note that even\nnon-optional fields can be absent from a stored event when they\nheld their zero value at record time.',
        ),
      ),
      enum: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The accepted values, present for enum-backed fields (which have\ntype `string`).',
          ),
        ),
      ),
    }),
    v.description('One payload field, addressed by dot-path.'),
  ),
  v.metadata({ ref: 'LogSchemaField' }),
)

export type LogSchemaField = v.InferOutput<typeof LogSchemaFieldSchema>

export const LogSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('String representing the object\'s type. Always "log_schema".'),
        v.metadata({ examples: ['log_schema'] }),
      ),
      event_type: v.pipe(
        v.string(),
        v.description(
          'The event type this schema describes: a concrete type\n(`sign_in.completed`) or a trailing-`*` wildcard (`sign_in.*`).\nA bare family name in the request (`sign_in`) is normalized to\nits wildcard form here.',
        ),
        v.metadata({ examples: ['sign_in.completed'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Human-readable description of the event type. Present only for\nconcrete types.',
          ),
          v.metadata({ examples: ['Sign in was completed'] }),
        ),
      ),
      severity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Severity of the event type (e.g. `info`, `success`,\n`warning_external`). Present only for concrete types.',
          ),
          v.metadata({ examples: ['success'] }),
        ),
      ),
      docs_group: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The documentation group the event type belongs to. Present only\nfor concrete types.',
          ),
          v.metadata({ examples: ['Sign-in events'] }),
        ),
      ),
      matched_event_types: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The concrete event types a wildcard expanded to. Present only\nfor wildcard lookups, whose `fields` are the intersection across\nthese types.',
          ),
        ),
      ),
      fields: v.array(LogSchemaFieldSchema),
    }),
    v.description(
      'The payload schema of a log event type: the fields its payload\ncarries, addressed by the dot-paths that `payload_filter` and\n`payload_fields` accept. Field entries use JSON Schema vocabulary\n(`type` is the data type, `enum` the accepted values); the event\ntype identifier lives in `event_type`.',
    ),
  ),
  v.metadata({ ref: 'LogSchema' }),
)

export type LogSchema = v.InferOutput<typeof LogSchemaSchema>

export const LogSchemaListSchema = v.pipe(
  v.pipe(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('String representing the object\'s type. Always "list".'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(LogSchemaSchema),
        v.description(
          'One schema per concrete event type, each the same as the\nresponse to a lookup by that type.',
        ),
      ),
      total_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Total number of event type schemas in the list.'),
      ),
    }),
    v.description(
      'The schema of every log event type the instance can see, sorted by\n`event_type`. Not paginated.',
    ),
  ),
  v.metadata({ ref: 'LogSchemaList' }),
)

export type LogSchemaList = v.InferOutput<typeof LogSchemaListSchema>

export const LogWithPayloadSchema = v.pipe(
  v.pipe(
    v.intersect([
      LogSchema,
      v.object({ payload: v.pipe(v.any(), v.description('Additional event-specific data.')) }),
    ]),
    v.description(
      'A log entry with the full event payload. Returned by the\nsingle-event endpoint. List responses use Log, whose payload is\nabsent unless specific fields were requested via `payload_fields`.',
    ),
  ),
  v.metadata({ ref: 'LogWithPayload' }),
)

export type LogWithPayload = v.InferOutput<typeof LogWithPayloadSchema>

export const PaginatedParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const LimitParameterParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
      '10',
    ),
    v.metadata({ default: 10 }),
  ),
)
export const OffsetParameterParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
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
  content: { 'application/json': { schema: resolver(JWKSSchema) } },
}
export const ClientListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(v.array(ClientSchema)) } },
}
export const ClerkErrorsResponse = {
  description: 'Request was not successful',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const AuthenticationInvalidResponse = {
  description: 'Authentication invalid',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const DeprecatedEndpointResponse = {
  description: 'The endpoint is considered deprecated and is pending removal.',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const UnprocessableEntityResponse = {
  description: 'Invalid request parameters',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const ClientResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(ClientSchema) } },
}
export const ResourceNotFoundResponse = {
  description: 'Resource not found',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const Client2Response = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Client2Schema) } },
}
export const EmailAddressResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(EmailAddressSchema) } },
}
export const AuthorizationInvalidResponse = {
  description: 'Authorization invalid',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const ConflictResponse = {
  description: 'Conflict',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const DeletedObjectResponse = {
  description: 'Deleted Object',
  content: { 'application/json': { schema: resolver(DeletedObjectSchema) } },
}
export const VerificationResponseResponse = {
  description:
    'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.strictObject({
            object: v.pipe(v.string(), v.description('The type of the verification object.')),
            id: v.pipe(
              v.string(),
              v.description('The ID of the verification. Pass this to attempt_verification.'),
            ),
            status: v.pipe(
              v.string(),
              v.description(
                'The status of the verification (unverified, verified, expired, or failed).',
              ),
            ),
            strategy: v.pipe(
              v.string(),
              v.description('The verification strategy (email_code or phone_code).'),
            ),
            attempts: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The number of attempts made against this verification.'),
            ),
            expire_at: v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
              v.description('Unix timestamp (milliseconds) at which the code expires.'),
            ),
            channel: v.pipe(
              v.nullable(v.string()),
              v.description('The channel the code was sent over (phone numbers only).'),
            ),
          }),
        ),
      ),
    },
  },
}
export const PhoneNumberResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(PhoneNumberSchema) } },
}
export const SessionListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(v.array(SessionSchema)) } },
}
export const SessionResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(SessionSchema) } },
}
export const PaymentRequiredResponse = {
  description: 'Payment required',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const SessionRefreshResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(SessionRefreshSchema) } },
}
export const ReverificationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(ReverificationSchema) } },
}
export const TemplateListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(v.array(TemplateSchema)) } },
}
export const TemplateResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(TemplateSchema) } },
}
export const LockedResponse = {
  description: 'Locked',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const TooManyRequestsResponse = {
  description: 'Too many requests',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const UserListOrCursorPageResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(v.union([v.array(UserSchema), UserCursorPageSchema])) },
  },
}
export const FeatureNotEnabledResponse = {
  description: 'Feature not enabled',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const UserResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(UserSchema) } },
}
export const UserCountResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(TotalCountSchema) } },
}
export const UserListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(v.array(UserSchema)) } },
}
export const CommerceSubscriptionResponse = {
  description: 'A commerce subscription.',
  content: { 'application/json': { schema: resolver(CommerceSubscriptionSchema) } },
}
export const CommerceCreditBalanceResponse = {
  description: "A payer's credit balance.",
  content: { 'application/json': { schema: resolver(CommerceCreditBalanceResponseSchema) } },
}
export const CommerceCreditLedgerResponse = {
  description: 'A credit ledger entry.',
  content: { 'application/json': { schema: resolver(CommerceCreditLedgerResponseSchema) } },
}
export const OAuthAccessTokenResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(OAuthAccessTokenSchema) } },
}
export const OrganizationMembershipsResponse = {
  description: 'A list of organization memberships',
  content: { 'application/json': { schema: resolver(OrganizationMembershipsSchema) } },
}
export const OrganizationInvitationsWithPublicOrganizationDataResponse = {
  description: 'A list of organization invitations with public organization data',
  content: {
    'application/json': {
      schema: resolver(OrganizationInvitationsWithPublicOrganizationDataSchema),
    },
  },
}
export const TrustedDeviceListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          data: v.array(TrustedDeviceSchema),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Total number of trusted devices'),
          ),
        }),
      ),
    },
  },
}
export const TrustedDeviceResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(TrustedDeviceSchema) } },
}
export const InvitationListResponse = {
  description: 'List of invitations',
  content: { 'application/json': { schema: resolver(v.array(InvitationSchema)) } },
}
export const InvitationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(InvitationSchema) } },
}
export const InvitationRevokedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        v.intersect([
          InvitationSchema,
          v.partial(
            v.object({
              revoked: v.pipe(v.literal(true), v.metadata({ examples: [true] })),
              status: v.pipe(v.literal('revoked'), v.metadata({ examples: ['revoked'] })),
            }),
          ),
        ]),
      ),
    },
  },
}
export const AllowlistIdentifierListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(v.array(AllowlistIdentifierSchema)) } },
}
export const AllowlistIdentifierResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(AllowlistIdentifierSchema) } },
}
export const BlocklistIdentifierListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(BlocklistIdentifiersSchema) } },
}
export const BlocklistIdentifierResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(BlocklistIdentifierSchema) } },
}
export const InstanceSettingsResponse = {
  description: 'InstanceSettings Server API',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            object: v.pipe(
              v.literal('instance_settings'),
              v.description(
                "String representing the object's type. Objects of the same type share the same value.",
              ),
            ),
            id: v.string(),
            restricted_to_allowlist: v.boolean(),
            from_email_address: v.string(),
            progressive_sign_up: v.boolean(),
            enhanced_email_deliverability: v.pipe(
              v.boolean(),
              v.description(
                "Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.\n",
              ),
              v.metadata({ deprecated: true }),
            ),
          }),
        ),
      ),
    },
  },
}
export const ActorTokenResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(ActorTokenSchema) } },
}
export const DomainsResponse = {
  description: 'A list of domains',
  content: { 'application/json': { schema: resolver(DomainsSchema) } },
}
export const DomainResponse = {
  description: 'A domain',
  content: { 'application/json': { schema: resolver(DomainSchema) } },
}
export const InstanceResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(InstanceSchema) } },
}
export const InstanceRestrictionsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(InstanceRestrictionsSchema) } },
}
export const InstanceProtectResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(InstanceProtectSchema) } },
}
export const InstanceCommunicationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(InstanceCommunicationSchema) } },
}
export const InstanceOAuthApplicationSettingsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(OAuthApplicationSettingsSchema) } },
}
export const OrganizationSettingsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(OrganizationSettingsSchema) } },
}
export const SvixURLResponse = {
  description: 'Response that contains a temporary Svix URL to access management dashboard',
  content: { 'application/json': { schema: resolver(SvixURLSchema) } },
}
export const JWTTemplateListResponse = {
  description: 'List of JWT templates',
  content: { 'application/json': { schema: resolver(v.array(JWTTemplateSchema)) } },
}
export const JWTTemplateResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(JWTTemplateSchema) } },
}
export const MachineListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          data: v.array(MachineSchema),
          total_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of machines'),
          ),
        }),
      ),
    },
  },
}
export const MachineCreatedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        v.intersect([
          MachineSchema,
          v.object({
            secret_key: v.pipe(
              v.string(),
              v.description('The secret key for the machine, only returned upon creation.'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ]),
      ),
    },
  },
}
export const MachineResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(MachineSchema) } },
}
export const MachineDeletedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          object: v.pipe(
            v.literal('machine'),
            v.description("String representing the object's type."),
          ),
          id: v.pipe(v.string(), v.description('The ID of the deleted machine')),
          deleted: v.pipe(
            v.literal(true),
            v.description('Whether the machine was successfully deleted'),
          ),
        }),
      ),
    },
  },
}
export const MachineSecretKeyResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          object: v.pipe(
            v.literal('machine_secret_key'),
            v.description("String representing the object's type."),
          ),
          secret: v.pipe(
            v.string(),
            v.description('The secret key for the machine.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    },
  },
}
export const MachineScopeResponse = {
  description: 'Machine scope created successfully for a machine',
  content: { 'application/json': { schema: resolver(MachineScopeSchema) } },
}
export const MachineScopeDeletedResponse = {
  description: 'Machine scope deleted successfully for a machine',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          object: v.pipe(
            v.literal('machine_scope'),
            v.description("String representing the object's type."),
          ),
          from_machine_id: v.pipe(
            v.string(),
            v.description('The ID of the machine that had access to the target machine'),
          ),
          to_machine_id: v.pipe(
            v.string(),
            v.description('The ID of the machine that was being accessed'),
          ),
          deleted: v.pipe(
            v.literal(true),
            v.description('Whether the machine scope was successfully deleted'),
          ),
        }),
      ),
    },
  },
}
export const OrganizationsResponse = {
  description: 'A list of organizations',
  content: { 'application/json': { schema: resolver(OrganizationsSchema) } },
}
export const OrganizationResponse = {
  description: 'An organization',
  content: { 'application/json': { schema: resolver(OrganizationSchema) } },
}
export const OrganizationWithLogoResponse = {
  description: 'An organization with a logo URL.',
  content: { 'application/json': { schema: resolver(OrganizationWithLogoSchema) } },
}
export const OrganizationInvitationsResponse = {
  description: 'A list of organization invitations',
  content: { 'application/json': { schema: resolver(OrganizationInvitationsSchema) } },
}
export const OrganizationInvitationResponse = {
  description: 'An organization invitation',
  content: { 'application/json': { schema: resolver(OrganizationInvitationSchema) } },
}
export const RolesResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(RolesSchema) } },
}
export const RoleResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(RoleSchema) } },
}
export const OrganizationMembershipResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(OrganizationMembershipSchema) } },
}
export const OrganizationDomainsResponse = {
  description: 'A list of organization domains',
  content: { 'application/json': { schema: resolver(OrganizationDomainsSchema) } },
}
export const OrganizationDomainResponse = {
  description: 'An organization domain',
  content: { 'application/json': { schema: resolver(OrganizationDomainSchema) } },
}
export const ProxyCheckResponse = {
  description: "Health check information about a domain's proxy configuration validation attempt.",
  content: { 'application/json': { schema: resolver(ProxyCheckSchema) } },
}
export const RedirectURLListResponse = {
  description: 'List of Redirect URLs',
  content: { 'application/json': { schema: resolver(v.array(RedirectURLSchema)) } },
}
export const RedirectURLResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(RedirectURLSchema) } },
}
export const SignInTokenResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(SignInTokenSchema) } },
}
export const SignUpResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(SignUpSchema) } },
}
export const OAuthApplicationsResponse = {
  description: 'A list of OAuth applications',
  content: { 'application/json': { schema: resolver(OAuthApplicationsSchema) } },
}
export const OAuthApplicationWithSecretResponse = {
  description: 'An OAuth application with client secret',
  content: { 'application/json': { schema: resolver(OAuthApplicationWithSecretSchema) } },
}
export const OAuthApplicationResponse = {
  description: 'An OAuth application',
  content: { 'application/json': { schema: resolver(OAuthApplicationSchema) } },
}
export const SAMLConnectionsResponse = {
  description: 'A list of SAML Connections',
  content: { 'application/json': { schema: resolver(SAMLConnectionsSchema) } },
}
export const SAMLConnectionResponse = {
  description: 'A SAML Connection',
  content: { 'application/json': { schema: resolver(SAMLConnectionSchema) } },
}
export const EnterpriseConnectionsResponse = {
  description: 'A list of enterprise connections',
  content: { 'application/json': { schema: resolver(EnterpriseConnectionsSchema) } },
}
export const EnterpriseConnectionResponse = {
  description: 'An enterprise connection',
  content: { 'application/json': { schema: resolver(EnterpriseConnectionSchema) } },
}
export const EnterpriseConnectionTestRunsResponse = {
  description: 'A list of enterprise connection test runs',
  content: { 'application/json': { schema: resolver(EnterpriseConnectionTestRunsSchema) } },
}
export const EnterpriseConnectionTestRunResponse = {
  description: 'A URL to initiate an enterprise connection test run',
  content: { 'application/json': { schema: resolver(EnterpriseConnectionTestRunResponseSchema) } },
}
export const TestingTokenResponse = {
  description: 'A Testing Token',
  content: { 'application/json': { schema: resolver(TestingTokenSchema) } },
}
export const WaitlistEntriesResponse = {
  description: 'List of waitlist entries',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          data: v.array(WaitlistEntrySchema),
          total_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of waitlist entries'),
          ),
        }),
      ),
    },
  },
}
export const WaitlistEntryResponse = {
  description: 'A Waitlist Entry',
  content: { 'application/json': { schema: resolver(WaitlistEntrySchema) } },
}
export const CommercePlanListResponse = {
  description: 'A list of commerce plans.',
  content: { 'application/json': { schema: resolver(PaginatedCommercePlanResponseSchema) } },
}
export const CommerceSubscriptionItemListResponse = {
  description: 'A list of commerce subscription items.',
  content: {
    'application/json': { schema: resolver(PaginatedCommerceSubscriptionItemResponseSchema) },
  },
}
export const CommerceSubscriptionItemResponse = {
  description: 'A commerce subscription item.',
  content: { 'application/json': { schema: resolver(CommerceSubscriptionItemSchema) } },
}
export const CommercePriceTransitionResponse = {
  description: 'A commerce price transition.',
  content: { 'application/json': { schema: resolver(CommercePriceTransitionResponseSchema) } },
}
export const CommerceDiscountRedemptionResponse = {
  description: 'A commerce discount redemption.',
  content: { 'application/json': { schema: resolver(CommerceDiscountRedemptionResponseSchema) } },
}
export const PermissionsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(PermissionsSchema) } },
}
export const PermissionResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(PermissionSchema) } },
}
export const RoleSetsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(RoleSetsSchema) } },
}
export const RoleSetResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(RoleSetSchema) } },
}
export const LogListResponse = {
  description: 'A list of log entries with cursor-based pagination.',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          data: v.pipe(
            v.array(
              v.union([
                v.intersect([LogSchema, v.object({ object: v.literal('log') })]),
                v.intersect([LogGroupSchema, v.object({ object: v.literal('log_group') })]),
              ]),
            ),
            v.description(
              'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
            ),
          ),
          cursor: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  starting_after: v.pipe(
                    v.nullable(v.string()),
                    v.description('Cursor to fetch the next page of results.'),
                  ),
                  ending_before: v.pipe(
                    v.nullable(v.string()),
                    v.description('Cursor to fetch the previous page of results.'),
                  ),
                  has_next_page: v.pipe(
                    v.boolean(),
                    v.description(
                      'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
                    ),
                  ),
                  next_page_status: v.pipe(
                    v.picklist(['true', 'false', 'unknown']),
                    v.description(
                      'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
                    ),
                  ),
                  retention_limit_reached: v.pipe(
                    v.boolean(),
                    v.description(
                      'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
                    ),
                  ),
                  retention_days: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
                    ),
                  ),
                  retention_floor: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
                    ),
                  ),
                  searched_from: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
                    ),
                  ),
                  searched_to: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
                    ),
                  ),
                }),
              ),
              v.description('Cursor information for pagination.'),
            ),
          ),
        }),
      ),
    },
  },
}
export const LogSchemaResponse = {
  description: 'The payload schema of a log event type.',
  content: { 'application/json': { schema: resolver(LogSchemaSchema) } },
}
export const LogTypeListResponse = {
  description: 'Every log event type the instance can see, with its payload schema.',
  content: { 'application/json': { schema: resolver(LogSchemaListSchema) } },
}
export const LogReadResponse = {
  description: 'A single log entry with full payload.',
  content: { 'application/json': { schema: resolver(LogWithPayloadSchema) } },
}
