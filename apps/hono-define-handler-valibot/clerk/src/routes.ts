import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const JWKSEd25519PublicKeySchema = v.object({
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
})

export type JWKSEd25519PublicKey = v.InferOutput<typeof JWKSEd25519PublicKeySchema>

export const JWKSEcdsaPublicKeySchema = v.object({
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
})

export type JWKSEcdsaPublicKey = v.InferOutput<typeof JWKSEcdsaPublicKeySchema>

export const JWKSRsaPublicKeySchema = v.object({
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
})

export type JWKSRsaPublicKey = v.InferOutput<typeof JWKSRsaPublicKeySchema>

export const JWKSEd25519PrivateKeySchema = v.object({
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
})

export type JWKSEd25519PrivateKey = v.InferOutput<typeof JWKSEd25519PrivateKeySchema>

export const JWKSEcdsaPrivateKeySchema = v.object({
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
})

export type JWKSEcdsaPrivateKey = v.InferOutput<typeof JWKSEcdsaPrivateKeySchema>

export const JWKSRsaPrivateKeySchema = v.pipe(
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
)

export type JWKSRsaPrivateKey = v.InferOutput<typeof JWKSRsaPrivateKeySchema>

export const JWKSSymmetricKeySchema = v.object({
  kid: v.string(),
  alg: v.string(),
  use: v.string(),
  kty: v.literal('oct'),
  k: v.string(),
  x5c: v.optional(v.array(v.string())),
  x5t: v.optional(v.string()),
  'x5t#S256': v.optional(v.string()),
  x5u: v.optional(v.string()),
})

export type JWKSSymmetricKey = v.InferOutput<typeof JWKSSymmetricKeySchema>

export const JWKSSchema = v.partial(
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
)

export type JWKS = v.InferOutput<typeof JWKSSchema>

export const SessionActivityResponseSchema = v.nullable(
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
)

export type SessionActivityResponse = v.InferOutput<typeof SessionActivityResponseSchema>

export const SessionTaskSchema = v.object({ key: v.string() })

export type SessionTask = v.InferOutput<typeof SessionTaskSchema>

export const SessionSchema = v.strictObject({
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
})

export type Session = v.InferOutput<typeof SessionSchema>

export const ClientSchema = v.strictObject({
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
})

export type Client = v.InferOutput<typeof ClientSchema>

export const ClerkErrorSchema = v.object({
  message: v.string(),
  long_message: v.string(),
  code: v.string(),
  meta: v.optional(v.any()),
})

export type ClerkError = v.InferOutput<typeof ClerkErrorSchema>

export const ClerkErrorsSchema = v.object({
  errors: v.array(ClerkErrorSchema),
  meta: v.optional(v.any()),
  clerk_trace_id: v.optional(v.string()),
})

export type ClerkErrors = v.InferOutput<typeof ClerkErrorsSchema>

export const Session2Schema = v.strictObject({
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
  status: v.picklist(['active', 'revoked', 'ended', 'expired', 'removed', 'abandoned', 'replaced']),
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
})

export type Session2 = v.InferOutput<typeof Session2Schema>

export const Client2Schema = v.strictObject({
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
})

export type Client2 = v.InferOutput<typeof Client2Schema>

export const VerificationOtpSchema = v.strictObject({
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
})

export type VerificationOtp = v.InferOutput<typeof VerificationOtpSchema>

export const VerificationAdminSchema = v.strictObject({
  object: v.optional(v.literal('verification_admin')),
  status: v.literal('verified'),
  strategy: v.literal('admin'),
  attempts: v.nullable(v.pipe(v.number(), v.integer())),
  expire_at: v.nullable(v.pipe(v.number(), v.integer())),
  verified_at_client: v.optional(v.nullable(v.string())),
})

export type VerificationAdmin = v.InferOutput<typeof VerificationAdminSchema>

export const VerificationFromOauthSchema = v.strictObject({
  object: v.optional(v.literal('verification_from_oauth')),
  status: v.picklist(['unverified', 'verified']),
  strategy: v.pipe(v.string(), v.regex(/^from_oauth_(?:(?:token_)|(?:custom_))?[a-z]+$/)),
  error: v.optional(v.nullable(v.union([ClerkErrorSchema]))),
  expire_at: v.nullable(v.pipe(v.number(), v.integer())),
  attempts: v.nullable(v.pipe(v.number(), v.integer())),
  verified_at_client: v.optional(v.nullable(v.string())),
})

export type VerificationFromOauth = v.InferOutput<typeof VerificationFromOauthSchema>

export const VerificationTicketSchema = v.strictObject({
  object: v.optional(v.literal('verification_ticket')),
  status: v.picklist(['unverified', 'verified', 'expired']),
  strategy: v.literal('ticket'),
  attempts: v.nullable(v.pipe(v.number(), v.integer())),
  expire_at: v.nullable(v.pipe(v.number(), v.integer())),
  verified_at_client: v.optional(v.nullable(v.string())),
})

export type VerificationTicket = v.InferOutput<typeof VerificationTicketSchema>

export const VerificationSamlSchema = v.strictObject({
  object: v.optional(v.literal('verification_saml')),
  status: v.picklist(['unverified', 'verified', 'failed', 'expired', 'transferable']),
  strategy: v.literal('saml'),
  external_verification_redirect_url: v.optional(v.nullable(v.string())),
  error: v.optional(v.nullable(v.union([ClerkErrorSchema]))),
  expire_at: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  attempts: v.nullable(v.pipe(v.number(), v.integer())),
  verified_at_client: v.optional(v.nullable(v.string())),
})

export type VerificationSaml = v.InferOutput<typeof VerificationSamlSchema>

export const VerificationEmailLinkSchema = v.strictObject({
  object: v.optional(v.literal('verification_email_link')),
  status: v.picklist(['unverified', 'verified', 'failed', 'expired']),
  strategy: v.literal('email_link'),
  attempts: v.nullable(v.pipe(v.number(), v.integer())),
  expire_at: v.nullable(v.pipe(v.number(), v.integer())),
  verified_at_client: v.optional(v.nullable(v.string())),
})

export type VerificationEmailLink = v.InferOutput<typeof VerificationEmailLinkSchema>

export const VerificationScimSchema = v.strictObject({
  object: v.optional(v.literal('verification_scim')),
  status: v.literal('verified'),
  strategy: v.literal('scim'),
  attempts: v.nullable(v.pipe(v.number(), v.integer())),
  expire_at: v.nullable(v.pipe(v.number(), v.integer())),
})

export type VerificationScim = v.InferOutput<typeof VerificationScimSchema>

export const IdentificationLinkSchema = v.strictObject({
  type: v.pipe(v.string(), v.regex(/^oauth_[a-z]+$/)),
  id: v.string(),
})

export type IdentificationLink = v.InferOutput<typeof IdentificationLinkSchema>

export const EmailAddressSchema = v.strictObject({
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
      v.intersect([VerificationAdminSchema, v.object({ object: v.literal('verification_admin') })]),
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
})

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const DeletedObjectSchema = v.strictObject({
  object: v.string(),
  id: v.optional(v.string()),
  slug: v.optional(v.string()),
  deleted: v.boolean(),
  external_id: v.optional(v.string()),
})

export type DeletedObject = v.InferOutput<typeof DeletedObjectSchema>

export const PhoneNumberSchema = v.strictObject({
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
      v.intersect([VerificationAdminSchema, v.object({ object: v.literal('verification_admin') })]),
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
})

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const TokenSchema = v.strictObject({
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
})

export type Token = v.InferOutput<typeof TokenSchema>

export const CookiesSchema = v.strictObject({
  object: v.pipe(
    v.literal('cookies'),
    v.description(
      "String representing the object's type. Objects of the same type share the same value.",
    ),
  ),
  cookies: v.pipe(v.array(v.string()), v.description('Array of cookie directives.')),
})

export type Cookies = v.InferOutput<typeof CookiesSchema>

export const SessionRefreshSchema = v.union([TokenSchema, CookiesSchema])

export type SessionRefresh = v.InferOutput<typeof SessionRefreshSchema>

export const ReverificationSchema = v.pipe(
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
)

export type Reverification = v.InferOutput<typeof ReverificationSchema>

export const TemplateSchema = v.partial(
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
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const VerificationWeb3Schema = v.strictObject({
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
})

export type VerificationWeb3 = v.InferOutput<typeof VerificationWeb3Schema>

export const Web3WalletSchema = v.strictObject({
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
      v.intersect([VerificationAdminSchema, v.object({ object: v.literal('verification_admin') })]),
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
})

export type Web3Wallet = v.InferOutput<typeof Web3WalletSchema>

export const VerificationPasskeySchema = v.strictObject({
  object: v.optional(v.literal('verification_passkey')),
  status: v.literal('verified'),
  strategy: v.literal('passkey'),
  nonce: v.optional(v.literal('nonce')),
  message: v.optional(v.nullable(v.string())),
  attempts: v.nullable(v.pipe(v.number(), v.integer())),
  expire_at: v.nullable(v.pipe(v.number(), v.integer())),
  verified_at_client: v.optional(v.nullable(v.string())),
})

export type VerificationPasskey = v.InferOutput<typeof VerificationPasskeySchema>

export const PasskeySchema = v.strictObject({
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
})

export type Passkey = v.InferOutput<typeof PasskeySchema>

export const VerificationOauthSchema = v.strictObject({
  object: v.optional(v.literal('verification_oauth')),
  status: v.picklist(['unverified', 'verified', 'failed', 'expired', 'transferable']),
  strategy: v.pipe(v.string(), v.regex(/^oauth_(?:(?:token_)|(?:custom_))?[a-z]+$/)),
  external_verification_redirect_url: v.optional(v.string()),
  error: v.optional(v.nullable(v.union([ClerkErrorSchema]))),
  expire_at: v.pipe(v.number(), v.integer()),
  attempts: v.nullable(v.pipe(v.number(), v.integer())),
  verified_at_client: v.optional(v.nullable(v.string())),
})

export type VerificationOauth = v.InferOutput<typeof VerificationOauthSchema>

export const VerificationGoogleOneTapSchema = v.strictObject({
  object: v.optional(v.literal('verification_google_one_tap')),
  status: v.picklist(['unverified', 'verified']),
  strategy: v.literal('google_one_tap'),
  expire_at: v.nullable(v.pipe(v.number(), v.integer())),
  attempts: v.nullable(v.pipe(v.number(), v.integer())),
  verified_at_client: v.optional(v.nullable(v.string())),
  error: v.optional(v.nullable(v.union([ClerkErrorSchema]))),
})

export type VerificationGoogleOneTap = v.InferOutput<typeof VerificationGoogleOneTapSchema>

export const ExternalAccountWithVerificationSchema = v.looseObject({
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
      v.intersect([VerificationOauthSchema, v.object({ object: v.literal('verification_oauth') })]),
      v.intersect([
        VerificationGoogleOneTapSchema,
        v.object({ object: v.literal('verification_google_one_tap') }),
      ]),
    ]),
  ),
})

export type ExternalAccountWithVerification = v.InferOutput<
  typeof ExternalAccountWithVerificationSchema
>

export const SAMLAccountConnectionSchema = v.union([v.any(), v.any()])

export type SAMLAccountConnection = v.InferOutput<typeof SAMLAccountConnectionSchema>

export const SAMLAccountSchema = v.strictObject({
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
})

export type SAMLAccount = v.InferOutput<typeof SAMLAccountSchema>

export const EnterpriseAccountConnectionSchema = v.union([v.any(), v.any()])

export type EnterpriseAccountConnection = v.InferOutput<typeof EnterpriseAccountConnectionSchema>

export const EnterpriseAccountSchema = v.strictObject({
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
      v.intersect([VerificationOauthSchema, v.object({ object: v.literal('verification_oauth') })]),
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
})

export type EnterpriseAccount = v.InferOutput<typeof EnterpriseAccountSchema>

export const OrganizationSchema = v.object({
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
      v.description('Whether this organization can configure self-serve Directory Sync (SCIM).\n'),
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
})

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const OrganizationMembershipPublicUserDataSchema = v.pipe(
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
)

export type OrganizationMembershipPublicUserData = v.InferOutput<
  typeof OrganizationMembershipPublicUserDataSchema
>

export const OrganizationMembershipSchema = v.pipe(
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
)

export type OrganizationMembership = v.InferOutput<typeof OrganizationMembershipSchema>

export const SCIMUserMetadataSchema = v.pipe(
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
)

export type SCIMUserMetadata = v.InferOutput<typeof SCIMUserMetadataSchema>

export const UserSchema = v.strictObject({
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
})

export type User = v.InferOutput<typeof UserSchema>

export const UserCursorPageSchema = v.pipe(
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
)

export type UserCursorPage = v.InferOutput<typeof UserCursorPageSchema>

export const PasswordHasherSchema = v.pipe(
  v.string(),
  v.description(
    'The hashing algorithm that was used to generate the password digest.\n\nThe algorithms we support at the moment are [`bcrypt`](https://en.wikipedia.org/wiki/Bcrypt), [`bcrypt_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/), [`md5`](https://en.wikipedia.org/wiki/MD5), `pbkdf2_sha1`, `pbkdf2_sha256`, [`pbkdf2_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/),\n`pbkdf2_sha512`, [`phpass`](https://www.openwall.com/phpass/), `md5_phpass`, [`scrypt_firebase`](https://firebaseopensource.com/projects/firebase/scrypt/),\n[`scrypt_werkzeug`](https://werkzeug.palletsprojects.com/en/3.0.x/utils/#werkzeug.security.generate_password_hash), [`sha256`](https://en.wikipedia.org/wiki/SHA-2),\n[`ldap_ssha`](https://www.openldap.org/faq/data/cache/347.html), the [`argon2`](https://argon2.online/) variants: `argon2i` and `argon2id`, `sha512_symfony`, the SHA-512 variant of the [Symfony](https://symfony.com/doc/current/security/passwords.html) legacy hasher,\nand `pbkdf2_sha512_hex`, a variant of `pbkdf2_sha512` that accepts hex-encoded salt and hash.\n\nEach of the supported hashers expects the incoming digest to be in a particular format. See the [Clerk docs](https://clerk.com/docs/references/backend/user/create-user) for more information.',
  ),
)

export type PasswordHasher = v.InferOutput<typeof PasswordHasherSchema>

export const TotalCountSchema = v.strictObject({
  object: v.pipe(
    v.literal('total_count'),
    v.description(
      "String representing the object's type. Objects of the same type share the same value.\n",
    ),
  ),
  total_count: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type TotalCount = v.InferOutput<typeof TotalCountSchema>

export const CommerceMoneyResponseSchema = v.strictObject({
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
})

export type CommerceMoneyResponse = v.InferOutput<typeof CommerceMoneyResponseSchema>

export const CommerceSubscriptionCreditResponseSchema = v.partial(
  v.strictObject({
    amount: v.pipe(v.nullable(CommerceMoneyResponseSchema), v.description('Credit amount.')),
    cycle_remaining_percent: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Percentage of the billing cycle remaining.'),
    ),
  }),
)

export type CommerceSubscriptionCreditResponse = v.InferOutput<
  typeof CommerceSubscriptionCreditResponseSchema
>

export const FeatureResponseSchema = v.strictObject({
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
})

export type FeatureResponse = v.InferOutput<typeof FeatureResponseSchema>

export const CommercePlanSchema = v.strictObject({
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
})

export type CommercePlan = v.InferOutput<typeof CommercePlanSchema>

export const CommercePaymentSourceResponseSchema = v.strictObject({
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
  last4: v.pipe(v.string(), v.description('Last 4 digits of the card (for card payment sources).')),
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
})

export type CommercePaymentSourceResponse = v.InferOutput<
  typeof CommercePaymentSourceResponseSchema
>

export const CommercePerUnitTotalTierSchema = v.strictObject({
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
})

export type CommercePerUnitTotalTier = v.InferOutput<typeof CommercePerUnitTotalTierSchema>

export const CommercePerUnitTotalSchema = v.strictObject({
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
})

export type CommercePerUnitTotal = v.InferOutput<typeof CommercePerUnitTotalSchema>

export const CommerceProrationCreditDetailResponseSchema = v.strictObject({
  amount: CommerceMoneyResponseSchema,
  cycle_days_remaining: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  cycle_days_total: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  cycle_remaining_percent: v.number(),
})

export type CommerceProrationCreditDetailResponse = v.InferOutput<
  typeof CommerceProrationCreditDetailResponseSchema
>

export const CommercePayerCreditResponseSchema = v.strictObject({
  remaining_balance: CommerceMoneyResponseSchema,
  applied_amount: CommerceMoneyResponseSchema,
})

export type CommercePayerCreditResponse = v.InferOutput<typeof CommercePayerCreditResponseSchema>

export const CommerceCreditsResponseSchema = v.strictObject({
  proration: v.nullable(CommerceProrationCreditDetailResponseSchema),
  payer: v.nullable(CommercePayerCreditResponseSchema),
  total: CommerceMoneyResponseSchema,
})

export type CommerceCreditsResponse = v.InferOutput<typeof CommerceCreditsResponseSchema>

export const CommerceProrationDiscountResponseSchema = v.strictObject({
  amount: CommerceMoneyResponseSchema,
  cycle_days_passed: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  cycle_days_total: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  cycle_passed_percent: v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
})

export type CommerceProrationDiscountResponse = v.InferOutput<
  typeof CommerceProrationDiscountResponseSchema
>

export const CommerceDiscountsResponseSchema = v.strictObject({
  proration: v.nullable(CommerceProrationDiscountResponseSchema),
  total: CommerceMoneyResponseSchema,
})

export type CommerceDiscountsResponse = v.InferOutput<typeof CommerceDiscountsResponseSchema>

export const CommerceTotalsResponseSchema = v.strictObject({
  subtotal: CommerceMoneyResponseSchema,
  base_fee: CommerceMoneyResponseSchema,
  tax_total: CommerceMoneyResponseSchema,
  grand_total: CommerceMoneyResponseSchema,
  per_unit_totals: v.optional(v.array(CommercePerUnitTotalSchema)),
  credits: v.optional(v.nullable(CommerceCreditsResponseSchema)),
  discounts: v.optional(v.nullable(CommerceDiscountsResponseSchema)),
})

export type CommerceTotalsResponse = v.InferOutput<typeof CommerceTotalsResponseSchema>

export const CommerceSubscriptionItemNextPaymentResponseSchema = v.partial(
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
)

export type CommerceSubscriptionItemNextPaymentResponse = v.InferOutput<
  typeof CommerceSubscriptionItemNextPaymentResponseSchema
>

export const CommercePayerResponseSchema = v.strictObject({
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
})

export type CommercePayerResponse = v.InferOutput<typeof CommercePayerResponseSchema>

export const CommerceSubscriptionItemSchema = v.strictObject({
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
  payment_source_id: v.pipe(v.string(), v.description('Unique identifier for the payment source.')),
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
})

export type CommerceSubscriptionItem = v.InferOutput<typeof CommerceSubscriptionItemSchema>

export const CommerceSubscriptionNextPaymentSchema = v.strictObject({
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
})

export type CommerceSubscriptionNextPayment = v.InferOutput<
  typeof CommerceSubscriptionNextPaymentSchema
>

export const CommerceSubscriptionSchema = v.strictObject({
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
})

export type CommerceSubscription = v.InferOutput<typeof CommerceSubscriptionSchema>

export const CommerceCreditBalanceResponseSchema = v.strictObject({
  object: v.pipe(
    v.string(),
    v.description('String representing the object\'s type. Always "commerce_credit_balance".'),
  ),
  balance: v.pipe(
    v.nullable(CommerceMoneyResponseSchema),
    v.description('The current credit balance. Null when the payer has never had credits.'),
  ),
})

export type CommerceCreditBalanceResponse = v.InferOutput<
  typeof CommerceCreditBalanceResponseSchema
>

export const AdjustCreditBalanceRequestSchema = v.strictObject({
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
})

export type AdjustCreditBalanceRequest = v.InferOutput<typeof AdjustCreditBalanceRequestSchema>

export const CommerceCreditLedgerResponseSchema = v.strictObject({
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
    v.pipe(v.nullable(v.string()), v.description('An optional note attached to the ledger entry.')),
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
})

export type CommerceCreditLedgerResponse = v.InferOutput<typeof CommerceCreditLedgerResponseSchema>

export const OAuthAccessTokenSchema = v.array(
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
)

export type OAuthAccessToken = v.InferOutput<typeof OAuthAccessTokenSchema>

export const OrganizationMembershipsSchema = v.strictObject({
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
})

export type OrganizationMemberships = v.InferOutput<typeof OrganizationMembershipsSchema>

export const OrganizationInvitationPublicUserDataSchema = v.pipe(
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
)

export type OrganizationInvitationPublicUserData = v.InferOutput<
  typeof OrganizationInvitationPublicUserDataSchema
>

export const OrganizationInvitationPublicOrganizationDataSchema = v.strictObject({
  id: v.string(),
  name: v.string(),
  slug: v.string(),
  image_url: v.optional(v.string()),
  has_image: v.boolean(),
})

export type OrganizationInvitationPublicOrganizationData = v.InferOutput<
  typeof OrganizationInvitationPublicOrganizationDataSchema
>

export const OrganizationInvitationWithPublicOrganizationDataSchema = v.pipe(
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
)

export type OrganizationInvitationWithPublicOrganizationData = v.InferOutput<
  typeof OrganizationInvitationWithPublicOrganizationDataSchema
>

export const OrganizationInvitationsWithPublicOrganizationDataSchema = v.strictObject({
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
})

export type OrganizationInvitationsWithPublicOrganizationData = v.InferOutput<
  typeof OrganizationInvitationsWithPublicOrganizationDataSchema
>

export const TrustedDeviceSchema = v.strictObject({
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
})

export type TrustedDevice = v.InferOutput<typeof TrustedDeviceSchema>

export const InvitationSchema = v.strictObject({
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
})

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const AllowlistIdentifierSchema = v.partial(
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
)

export type AllowlistIdentifier = v.InferOutput<typeof AllowlistIdentifierSchema>

export const BlocklistIdentifierSchema = v.partial(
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
)

export type BlocklistIdentifier = v.InferOutput<typeof BlocklistIdentifierSchema>

export const BlocklistIdentifiersSchema = v.strictObject({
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
})

export type BlocklistIdentifiers = v.InferOutput<typeof BlocklistIdentifiersSchema>

export const ActorTokenSchema = v.strictObject({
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
})

export type ActorToken = v.InferOutput<typeof ActorTokenSchema>

export const CNameTargetSchema = v.strictObject({
  host: v.string(),
  value: v.string(),
  required: v.pipe(
    v.boolean(),
    v.description(
      'Denotes whether this CNAME target is required to be set in order for the domain to be considered deployed.\n',
    ),
  ),
})

export type CNameTarget = v.InferOutput<typeof CNameTargetSchema>

export const DNSTargetSchema = v.strictObject({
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
})

export type DNSTarget = v.InferOutput<typeof DNSTargetSchema>

export const DomainSchema = v.object({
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
})

export type Domain = v.InferOutput<typeof DomainSchema>

export const DomainsSchema = v.strictObject({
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
})

export type Domains = v.InferOutput<typeof DomainsSchema>

export const InstanceSchema = v.object({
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
})

export type Instance = v.InferOutput<typeof InstanceSchema>

export const InstanceRestrictionsSchema = v.object({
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
})

export type InstanceRestrictions = v.InferOutput<typeof InstanceRestrictionsSchema>

export const InstanceProtectSchema = v.object({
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
})

export type InstanceProtect = v.InferOutput<typeof InstanceProtectSchema>

export const InstanceCommunicationSchema = v.pipe(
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
)

export type InstanceCommunication = v.InferOutput<typeof InstanceCommunicationSchema>

export const OAuthApplicationSettingsSchema = v.object({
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
})

export type OAuthApplicationSettings = v.InferOutput<typeof OAuthApplicationSettingsSchema>

export const OrganizationSettingsSchema = v.strictObject({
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
})

export type OrganizationSettings = v.InferOutput<typeof OrganizationSettingsSchema>

export const SvixURLSchema = v.strictObject({ svix_url: v.string() })

export type SvixURL = v.InferOutput<typeof SvixURLSchema>

export const JWTTemplateSchema = v.strictObject({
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
})

export type JWTTemplate = v.InferOutput<typeof JWTTemplateSchema>

export const MachineWithoutScopedMachinesSchema = v.object({
  object: v.literal('machine'),
  id: v.pipe(v.string(), v.description('Unique identifier for the machine.')),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('The name of the machine.'),
  ),
  instance_id: v.pipe(v.string(), v.description('The ID of the instance this machine belongs to.')),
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
    v.description('The default time-to-live (TTL) in seconds for tokens created by this machine.'),
  ),
})

export type MachineWithoutScopedMachines = v.InferOutput<typeof MachineWithoutScopedMachinesSchema>

export const MachineSchema = v.intersect([
  MachineWithoutScopedMachinesSchema,
  v.object({
    scoped_machines: v.pipe(
      v.array(MachineWithoutScopedMachinesSchema),
      v.description('Array of machines this machine has access to.'),
    ),
  }),
])

export type Machine = v.InferOutput<typeof MachineSchema>

export const MachineScopeSchema = v.object({
  object: v.literal('machine_scope'),
  from_machine_id: v.pipe(
    v.string(),
    v.description('The ID of the machine that has access to the target machine.'),
  ),
  to_machine_id: v.pipe(v.string(), v.description('The ID of the machine that is being accessed.')),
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
})

export type MachineScope = v.InferOutput<typeof MachineScopeSchema>

export const OrganizationsSchema = v.strictObject({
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
})

export type Organizations = v.InferOutput<typeof OrganizationsSchema>

export const ReassignmentMappingsSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description('Mappings from source role keys to destination role keys for role reassignment'),
)

export type ReassignmentMappings = v.InferOutput<typeof ReassignmentMappingsSchema>

export const OrganizationWithLogoSchema = v.intersect([
  OrganizationSchema,
  v.object({
    logo_url: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
    image_url: v.string(),
    has_image: v.boolean(),
  }),
])

export type OrganizationWithLogo = v.InferOutput<typeof OrganizationWithLogoSchema>

export const OrganizationInvitationSchema = v.pipe(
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
)

export type OrganizationInvitation = v.InferOutput<typeof OrganizationInvitationSchema>

export const OrganizationInvitationsSchema = v.strictObject({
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
})

export type OrganizationInvitations = v.InferOutput<typeof OrganizationInvitationsSchema>

export const PermissionSchema = v.object({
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
})

export type Permission = v.InferOutput<typeof PermissionSchema>

export const RoleSchema = v.strictObject({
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
})

export type Role = v.InferOutput<typeof RoleSchema>

export const RolesSchema = v.strictObject({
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
})

export type Roles = v.InferOutput<typeof RolesSchema>

export const OrganizationDomainVerificationSchema = v.pipe(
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
)

export type OrganizationDomainVerification = v.InferOutput<
  typeof OrganizationDomainVerificationSchema
>

export const OrganizationDomainSchema = v.pipe(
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
)

export type OrganizationDomain = v.InferOutput<typeof OrganizationDomainSchema>

export const OrganizationDomainsSchema = v.strictObject({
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
})

export type OrganizationDomains = v.InferOutput<typeof OrganizationDomainsSchema>

export const ProxyCheckSchema = v.strictObject({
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
})

export type ProxyCheck = v.InferOutput<typeof ProxyCheckSchema>

export const RedirectURLSchema = v.strictObject({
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
})

export type RedirectURL = v.InferOutput<typeof RedirectURLSchema>

export const SignInTokenSchema = v.strictObject({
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
})

export type SignInToken = v.InferOutput<typeof SignInTokenSchema>

export const SignUpVerificationSchema = v.nullable(
  v.partial(
    v.looseObject({
      next_action: v.picklist(['needs_prepare', 'needs_attempt', '']),
      supported_strategies: v.array(v.string()),
    }),
  ),
)

export type SignUpVerification = v.InferOutput<typeof SignUpVerificationSchema>

export const SignUpVerificationsSchema = v.strictObject({
  email_address: SignUpVerificationSchema,
  phone_number: SignUpVerificationSchema,
  web3_wallet: SignUpVerificationSchema,
  external_account: v.nullable(v.object({})),
})

export type SignUpVerifications = v.InferOutput<typeof SignUpVerificationsSchema>

export const SignUpSchema = v.strictObject({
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
})

export type SignUp = v.InferOutput<typeof SignUpSchema>

export const OAuthApplicationClientIDMetadataDocumentDetailsSchema = v.pipe(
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
)

export type OAuthApplicationClientIDMetadataDocumentDetails = v.InferOutput<
  typeof OAuthApplicationClientIDMetadataDocumentDetailsSchema
>

export const OAuthApplicationSchema = v.object({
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
})

export type OAuthApplication = v.InferOutput<typeof OAuthApplicationSchema>

export const OAuthApplicationsSchema = v.strictObject({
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
})

export type OAuthApplications = v.InferOutput<typeof OAuthApplicationsSchema>

export const OAuthApplicationWithSecretSchema = v.intersect([
  OAuthApplicationSchema,
  v.partial(
    v.object({ client_secret: v.pipe(v.string(), v.description('Empty if public client.\n')) }),
  ),
])

export type OAuthApplicationWithSecret = v.InferOutput<typeof OAuthApplicationWithSecretSchema>

export const SAMLConnectionAttributeMappingSchema = v.strictObject({
  user_id: v.string(),
  email_address: v.string(),
  first_name: v.string(),
  last_name: v.string(),
})

export type SAMLConnectionAttributeMapping = v.InferOutput<
  typeof SAMLConnectionAttributeMappingSchema
>

export const SAMLConnectionLoginHintSchema = v.pipe(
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
)

export type SAMLConnectionLoginHint = v.InferOutput<typeof SAMLConnectionLoginHintSchema>

export const SAMLConnectionSchema = v.union([v.any(), v.any()])

export type SAMLConnection = v.InferOutput<typeof SAMLConnectionSchema>

export const SAMLConnectionsSchema = v.strictObject({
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
})

export type SAMLConnections = v.InferOutput<typeof SAMLConnectionsSchema>

export const EnterpriseConnectionSchema = v.object({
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
      v.description('Whether this connection supports account linking via organization membership'),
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
              v.description('OAuth provider key (e.g. oidc_custom, oidc_ghe_*, oidc_gitlab_ent_*)'),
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
})

export type EnterpriseConnection = v.InferOutput<typeof EnterpriseConnectionSchema>

export const EnterpriseConnectionsSchema = v.strictObject({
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
})

export type EnterpriseConnections = v.InferOutput<typeof EnterpriseConnectionsSchema>

export const EnterpriseConnectionTestRunSchema = v.strictObject({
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
          v.strictObject({ id_token: v.string(), access_token: v.string(), user_info: v.string() }),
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
})

export type EnterpriseConnectionTestRun = v.InferOutput<typeof EnterpriseConnectionTestRunSchema>

export const EnterpriseConnectionTestRunsSchema = v.strictObject({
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
})

export type EnterpriseConnectionTestRuns = v.InferOutput<typeof EnterpriseConnectionTestRunsSchema>

export const EnterpriseConnectionTestRunResponseSchema = v.strictObject({
  url: v.pipe(
    v.string(),
    v.description('A short-lived URL that can be used to initiate the test run flow'),
  ),
})

export type EnterpriseConnectionTestRunResponse = v.InferOutput<
  typeof EnterpriseConnectionTestRunResponseSchema
>

export const TestingTokenSchema = v.object({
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
})

export type TestingToken = v.InferOutput<typeof TestingTokenSchema>

export const WaitlistEntrySchema = v.strictObject({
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
})

export type WaitlistEntry = v.InferOutput<typeof WaitlistEntrySchema>

export const PaginatedCommercePlanResponseSchema = v.strictObject({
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
})

export type PaginatedCommercePlanResponse = v.InferOutput<
  typeof PaginatedCommercePlanResponseSchema
>

export const PaginatedCommerceSubscriptionItemResponseSchema = v.strictObject({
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
})

export type PaginatedCommerceSubscriptionItemResponse = v.InferOutput<
  typeof PaginatedCommerceSubscriptionItemResponseSchema
>

export const ExtendFreeTrialRequestSchema = v.strictObject({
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
})

export type ExtendFreeTrialRequest = v.InferOutput<typeof ExtendFreeTrialRequestSchema>

export const PriceTransitionRequestSchema = v.strictObject({
  from_price_id: v.pipe(
    v.string(),
    v.description('The current price ID of the subscription item.'),
  ),
  to_price_id: v.pipe(v.string(), v.description('The target price ID to transition to.')),
})

export type PriceTransitionRequest = v.InferOutput<typeof PriceTransitionRequestSchema>

export const BillingPriceResponseSchema = v.strictObject({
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
})

export type BillingPriceResponse = v.InferOutput<typeof BillingPriceResponseSchema>

export const CommercePriceTransitionDetailsSchema = v.strictObject({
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
  charged_immediately: v.pipe(v.boolean(), v.description('Whether an immediate charge was made.')),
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
})

export type CommercePriceTransitionDetails = v.InferOutput<
  typeof CommercePriceTransitionDetailsSchema
>

export const CommercePriceTransitionResponseSchema = v.strictObject({
  object: v.pipe(
    v.literal('commerce_price_transition'),
    v.description(
      "String representing the object's type. Objects of the same type share the same value.",
    ),
  ),
  subscription_item: CommerceSubscriptionItemSchema,
  transition: CommercePriceTransitionDetailsSchema,
})

export type CommercePriceTransitionResponse = v.InferOutput<
  typeof CommercePriceTransitionResponseSchema
>

export const ApplyCommerceDiscountRequestSchema = v.strictObject({
  discount_id: v.pipe(
    v.string(),
    v.description('The ID of the discount to apply to the subscription item.'),
  ),
})

export type ApplyCommerceDiscountRequest = v.InferOutput<typeof ApplyCommerceDiscountRequestSchema>

export const CommerceDiscountRedemptionResponseSchema = v.strictObject({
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
})

export type CommerceDiscountRedemptionResponse = v.InferOutput<
  typeof CommerceDiscountRedemptionResponseSchema
>

export const PermissionsSchema = v.strictObject({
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
})

export type Permissions = v.InferOutput<typeof PermissionsSchema>

export const RoleSetItemSchema = v.pipe(
  v.strictObject({
    object: v.literal('role_set_item'),
    id: v.pipe(v.string(), v.description('The unique identifier of the role')),
    name: v.pipe(v.string(), v.description('The name of the role')),
    key: v.pipe(v.string(), v.description('The key of the role (e.g., "org:admin", "org:member")')),
    description: v.pipe(v.nullable(v.string()), v.description('Optional description of the role')),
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
)

export type RoleSetItem = v.InferOutput<typeof RoleSetItemSchema>

export const RoleSetMigrationSchema = v.pipe(
  v.strictObject({
    object: v.literal('role_set_migration'),
    id: v.pipe(v.string(), v.description('The unique identifier of the migration')),
    organization_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The organization ID if the migration is scoped to a specific organization'),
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
)

export type RoleSetMigration = v.InferOutput<typeof RoleSetMigrationSchema>

export const RoleSetSchema = v.pipe(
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
    roles: v.pipe(v.array(RoleSetItemSchema), v.description('The list of roles in this role set')),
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
)

export type RoleSet = v.InferOutput<typeof RoleSetSchema>

export const RoleSetsSchema = v.strictObject({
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
})

export type RoleSets = v.InferOutput<typeof RoleSetsSchema>

export const LogApplicationContextSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.nullable(v.string()), v.description('The application ID.')),
      name: v.pipe(v.nullable(v.string()), v.description('The application name.')),
    }),
  ),
  v.description('Application context information.'),
)

export type LogApplicationContext = v.InferOutput<typeof LogApplicationContextSchema>

export const LogDomainContextSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.nullable(v.string()), v.description('The domain ID.')),
      name: v.pipe(v.nullable(v.string()), v.description('The domain name.')),
    }),
  ),
  v.description('Domain context information.'),
)

export type LogDomainContext = v.InferOutput<typeof LogDomainContextSchema>

export const LogEnvironmentContextSchema = v.pipe(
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
)

export type LogEnvironmentContext = v.InferOutput<typeof LogEnvironmentContextSchema>

export const LogBrowserContextSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.nullable(v.string()), v.description('The browser name.')),
      version: v.pipe(v.nullable(v.string()), v.description('The browser version.')),
    }),
  ),
  v.description('Browser information.'),
)

export type LogBrowserContext = v.InferOutput<typeof LogBrowserContextSchema>

export const LogLocationContextSchema = v.pipe(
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
)

export type LogLocationContext = v.InferOutput<typeof LogLocationContextSchema>

export const LogDeviceContextSchema = v.pipe(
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
)

export type LogDeviceContext = v.InferOutput<typeof LogDeviceContextSchema>

export const LogContextSchema = v.pipe(
  v.partial(
    v.object({
      environment: LogEnvironmentContextSchema,
      device: v.nullable(LogDeviceContextSchema),
    }),
  ),
  v.description('Context information about the environment and device where the event occurred.'),
)

export type LogContext = v.InferOutput<typeof LogContextSchema>

export const LogSchema = v.pipe(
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
)

export type Log = v.InferOutput<typeof LogSchema>

export const LogGroupSchema = v.pipe(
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
)

export type LogGroup = v.InferOutput<typeof LogGroupSchema>

export const LogSchemaFieldSchema = v.pipe(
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
)

export type LogSchemaField = v.InferOutput<typeof LogSchemaFieldSchema>

export const LogSchemaSchema = v.pipe(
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
)

export type LogSchema = v.InferOutput<typeof LogSchemaSchema>

export const LogSchemaListSchema = v.pipe(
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
)

export type LogSchemaList = v.InferOutput<typeof LogSchemaListSchema>

export const LogWithPayloadSchema = v.pipe(
  v.intersect([
    LogSchema,
    v.object({ payload: v.pipe(v.any(), v.description('Additional event-specific data.')) }),
  ]),
  v.description(
    'A log entry with the full event payload. Returned by the\nsingle-event endpoint. List responses use Log, whose payload is\nabsent unless specific fields were requested via `payload_fields`.',
  ),
)

export type LogWithPayload = v.InferOutput<typeof LogWithPayloadSchema>

export const PaginatedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const LimitParameterParamsSchema = v.pipe(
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
)
export const OffsetParameterParamsSchema = v.pipe(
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
)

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
  content: { 'application/json': { schema: v.array(ClientSchema) } },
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
      schema: v.partial(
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
    },
  },
}
export const PhoneNumberResponse = {
  description: 'Success',
  content: { 'application/json': { schema: PhoneNumberSchema } },
}
export const SessionListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: v.array(SessionSchema) } },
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
  content: { 'application/json': { schema: v.array(TemplateSchema) } },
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
  content: { 'application/json': { schema: v.union([v.array(UserSchema), UserCursorPageSchema]) } },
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
  content: { 'application/json': { schema: v.array(UserSchema) } },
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
      schema: v.object({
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
    },
  },
}
export const TrustedDeviceResponse = {
  description: 'Success',
  content: { 'application/json': { schema: TrustedDeviceSchema } },
}
export const InvitationListResponse = {
  description: 'List of invitations',
  content: { 'application/json': { schema: v.array(InvitationSchema) } },
}
export const InvitationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: InvitationSchema } },
}
export const InvitationRevokedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: v.intersect([
        InvitationSchema,
        v.partial(
          v.object({
            revoked: v.pipe(v.literal(true), v.metadata({ examples: [true] })),
            status: v.pipe(v.literal('revoked'), v.metadata({ examples: ['revoked'] })),
          }),
        ),
      ]),
    },
  },
}
export const AllowlistIdentifierListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: v.array(AllowlistIdentifierSchema) } },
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
      schema: v.partial(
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
  content: { 'application/json': { schema: v.array(JWTTemplateSchema) } },
}
export const JWTTemplateResponse = {
  description: 'Success',
  content: { 'application/json': { schema: JWTTemplateSchema } },
}
export const MachineListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: v.object({
        data: v.array(MachineSchema),
        total_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of machines'),
        ),
      }),
    },
  },
}
export const MachineCreatedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: v.intersect([
        MachineSchema,
        v.object({
          secret_key: v.pipe(
            v.string(),
            v.description('The secret key for the machine, only returned upon creation.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ]),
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
      schema: v.object({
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
    },
  },
}
export const MachineSecretKeyResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: v.object({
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
      schema: v.object({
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
  content: { 'application/json': { schema: v.array(RedirectURLSchema) } },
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
      schema: v.object({
        data: v.array(WaitlistEntrySchema),
        total_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of waitlist entries'),
        ),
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
      schema: v.object({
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
  query: v.partial(
    v.object({
      frontendApi: v.string(),
      frontend_api: v.string(),
      publishable_key: v.string(),
      proxy_url: v.string(),
      domain: v.string(),
      sign_in_url: v.string(),
      use_domain_for_script: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getJwksHandler = defineHandler({ response: JWKSSchema })

export const getClientsHandler = defineHandler({
  query: v.object({
    paginated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: v.array(ClientSchema),
})

export const postClientsVerifyHandler = defineHandler({
  json: v.strictObject({
    token: v.pipe(v.string(), v.description('A JWT that represents the active client.')),
  }),
  response: ClientSchema,
})

export const getClientsClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  response: ClientSchema,
})

export const postClientsClientIdRevokeHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  response: Client2Schema,
})

export const postEmailAddressesHandler = defineHandler({
  json: v.object({
    user_id: v.pipe(v.string(), v.description('The ID representing the user')),
    email_address: v.pipe(
      v.string(),
      v.description(
        'The new email address. Must adhere to the RFC 5322 specification for email address format.',
      ),
    ),
    verified: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('When created, the email address will be marked as verified.'),
      ),
    ),
    primary: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
        ),
      ),
    ),
    notify_primary_email_address_changed: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.description(
        "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
      ),
    ),
  }),
  response: EmailAddressSchema,
})

export const getEmailAddressesEmailAddressIdHandler = defineHandler({
  param: v.object({ email_address_id: v.string() }),
  response: EmailAddressSchema,
})

export const deleteEmailAddressesEmailAddressIdHandler = defineHandler({
  param: v.object({ email_address_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchEmailAddressesEmailAddressIdHandler = defineHandler({
  param: v.object({ email_address_id: v.string() }),
  json: v.object({
    verified: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('The email address will be marked as verified.'),
      ),
    ),
    primary: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Set this email address as the primary email address for the user.'),
      ),
    ),
    notify_primary_email_address_changed: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.description(
        "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
      ),
    ),
  }),
  response: EmailAddressSchema,
})

export const postEmailAddressesEmailAddressIdPrepareVerificationHandler = defineHandler({
  param: v.object({ email_address_id: v.string() }),
  response: v.partial(
    v.strictObject({
      object: v.pipe(v.string(), v.description('The type of the verification object.')),
      id: v.pipe(
        v.string(),
        v.description('The ID of the verification. Pass this to attempt_verification.'),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the verification (unverified, verified, expired, or failed).'),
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
})

export const postEmailAddressesEmailAddressIdAttemptVerificationHandler = defineHandler({
  param: v.object({ email_address_id: v.string() }),
  json: v.strictObject({
    verification_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the verification to check, such as one returned by prepare_verification',
      ),
    ),
    code: v.pipe(
      v.string(),
      v.description('The verification code that was sent to the email address'),
    ),
    honor_lockout: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
      ),
    ),
  }),
  response: v.partial(
    v.strictObject({
      object: v.pipe(v.string(), v.description('The type of the verification object.')),
      id: v.pipe(
        v.string(),
        v.description('The ID of the verification. Pass this to attempt_verification.'),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the verification (unverified, verified, expired, or failed).'),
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
})

export const putUsersUserIdEmailAddressHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: v.strictObject({
    email_address: v.pipe(
      v.string(),
      v.description(
        'The new email address. Must adhere to the RFC 5322 specification for email address format.',
      ),
    ),
    identification_status: v.pipe(
      v.optional(v.picklist(['verified', 'reserved', 'unverified']), 'verified'),
      v.description(
        'Controls the status of the replacement email address. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified email\naddress cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this address.\nPrefer `reserved` unless you specifically need the address left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
      ),
    ),
    notify_primary_email_address_changed: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.description(
        "If set to `true`, the user's previous primary email address is notified that the\nprimary email address has changed. No notification is sent when the replacement\nis the user's current primary email address. By default, no notification is sent.",
      ),
    ),
  }),
  response: EmailAddressSchema,
})

export const putUsersUserIdPhoneNumberHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: v.strictObject({
    phone_number: v.pipe(
      v.string(),
      v.description(
        'The new phone number. Must adhere to the E.164 standard for phone number format.',
      ),
    ),
    identification_status: v.pipe(
      v.optional(v.picklist(['verified', 'reserved', 'unverified']), 'verified'),
      v.description(
        'Controls the status of the replacement phone number. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified phone\nnumber cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this number.\nPrefer `reserved` unless you specifically need the number left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
      ),
    ),
  }),
  response: PhoneNumberSchema,
})

export const getUsersHandler = defineHandler({
  query: v.object({
    email_address: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    phone_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    username: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    web3_wallet: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    organization_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    query: v.optional(v.string()),
    email_address_query: v.optional(v.string()),
    phone_number_query: v.optional(v.string()),
    username_query: v.optional(v.string()),
    name_query: v.optional(v.string()),
    banned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    last_active_at_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    last_active_at_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    last_active_at_since: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    created_at_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    created_at_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    last_sign_in_at_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    last_sign_in_at_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    provider: v.optional(v.string()),
    provider_user_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.maxLength(10),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
    starting_after: v.optional(v.string()),
    pagination: v.optional(v.picklist(['offset', 'cursor'])),
    ending_before: v.optional(v.string()),
    remaining_count: v.optional(v.picklist(['100', '1000', '10000', 'exact'])),
    order_by: v.optional(v.string(), '-created_at'),
  }),
  response: v.union([v.array(UserSchema), UserCursorPageSchema]),
})

export const postUsersHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      external_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
        ),
      ),
      first_name: v.pipe(
        v.nullable(v.string()),
        v.description('The first name to assign to the user'),
      ),
      last_name: v.pipe(
        v.nullable(v.string()),
        v.description('The last name to assign to the user'),
      ),
      locale: v.pipe(
        v.nullable(v.string()),
        v.description('The locale to assign to the user (e.g., "en-US", "fr-FR")'),
      ),
      timezone: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
        ),
      ),
      email_address: v.pipe(
        v.array(v.string()),
        v.description(
          "Email addresses to add to the user.\nMust be unique across your instance.\nThe first email address will be set as the user's primary email address.\nCreated verified by default; see `email_address_identification_status` to create them reserved.",
        ),
      ),
      email_address_identification_status: v.pipe(
        v.array(v.picklist(['verified', 'reserved'])),
        v.description(
          'Controls the status each email address is created with. Runs parallel to\n`email_address`: when provided, it must contain exactly one item per email\naddress, applied by position. When omitted or empty, every email address is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nemail address reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
        ),
      ),
      phone_number: v.pipe(
        v.array(v.string()),
        v.description(
          "Phone numbers to add to the user.\nMust be unique across your instance.\nThe first phone number will be set as the user's primary phone number.\nCreated verified by default; see `phone_number_identification_status` to create them reserved.",
        ),
      ),
      phone_number_identification_status: v.pipe(
        v.array(v.picklist(['verified', 'reserved'])),
        v.description(
          'Controls the status each phone number is created with. Runs parallel to\n`phone_number`: when provided, it must contain exactly one item per phone\nnumber, applied by position. When omitted or empty, every phone number is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nphone number reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
        ),
      ),
      web3_wallet: v.pipe(
        v.array(v.string()),
        v.description(
          "Web3 wallets to add to the user.\nMust be unique across your instance.\nThe first wallet will be set as the user's primary wallet.",
        ),
      ),
      username: v.pipe(
        v.nullable(v.string()),
        v.description('The username to give to the user.\nIt must be unique across your instance.'),
      ),
      password: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
        ),
      ),
      password_digest: v.pipe(
        v.nullable(v.string()),
        v.description(
          'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
        ),
      ),
      password_hasher: PasswordHasherSchema,
      skip_password_checks: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'When set to `true` all password checks are skipped.\nIt is recommended to use this method only when migrating plaintext passwords to Clerk.\nUpon migration the user base should be prompted to pick stronger password.',
        ),
      ),
      skip_password_requirement: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "When set to `true`, `password` is not required anymore when creating the user and can be omitted.\nThis is useful when you are trying to create a user that doesn't have a password, in an instance that is using passwords.\nPlease note that you cannot use this flag if password is the only way for a user to sign into your instance.",
        ),
      ),
      skip_restriction_checks: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "When set to `true`, the instance's restrictions are not applied to this user.\nThose settings are the allowlist, the blocklist, blocked disposable email domains and blocked email subaddresses, and they normally reject a matching identifier here just as they do at sign-up.\nUse this when your backend is creating a user it already trusts, such as during a migration or from an admin tool.",
        ),
      ),
      totp_secret: v.pipe(
        v.nullable(v.string()),
        v.description(
          'In case TOTP is configured on the instance, you can provide the secret to enable it on the newly created user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
        ),
      ),
      backup_codes: v.pipe(
        v.array(v.string()),
        v.description(
          'If Backup Codes are configured on the instance, you can provide them to enable it on the newly created user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
        ),
      ),
      public_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the user, that is visible to both your Frontend and Backend APIs',
        ),
      ),
      private_metadata: v.pipe(
        v.any(),
        v.description('Metadata saved on the user, that is only visible to your Backend API'),
      ),
      unsafe_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
        ),
      ),
      delete_self_enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description('If enabled, user can delete themselves via FAPI.\n'),
      ),
      legal_accepted_at: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        ),
      ),
      skip_legal_checks: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
        ),
      ),
      skip_user_requirement: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'When set to `true`, identification types are not enforced.\nAt least one identification type must be enabled and provided on your instance (email, phone, web3 wallet, or username).\nUsers created without required identification types cannot use those authentication strategies\nIt is not recommended to use this flag unless you need to allow Clerk UI components to prompt for required fields while BAPI creates users with minimal data, or for migration a user to Clerk.',
        ),
      ),
      create_organization_enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description('If enabled, user can create organizations via FAPI.\n'),
      ),
      create_organizations_limit: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The maximum number of organizations the user can create. 0 means unlimited.\n',
        ),
      ),
      created_at: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        ),
      ),
      bypass_client_trust: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'When set to `true`, the user will bypass Device Trust checks during sign-in.',
        ),
      ),
      banned: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'When set to `true`, the user is created already banned and cannot sign in.\nRequires the same plan support as the ban user endpoint.',
        ),
      ),
      locked: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'When set to `true`, the user is created already locked.\nRequires the user lockout feature to be enabled on the instance.',
        ),
      ),
    }),
  ),
  response: UserSchema,
})

export const getUsersCountHandler = defineHandler({
  query: v.partial(
    v.object({
      email_address: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      phone_number: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      external_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      username: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      web3_wallet: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      user_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      organization_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      query: v.string(),
      email_address_query: v.string(),
      phone_number_query: v.string(),
      username_query: v.string(),
      name_query: v.string(),
      banned: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      last_active_at_before: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      last_active_at_after: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      last_active_at_since: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      created_at_before: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      created_at_after: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      last_sign_in_at_before: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      last_sign_in_at_after: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      provider: v.string(),
      provider_user_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: TotalCountSchema,
})

export const getUsersUserIdHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: UserSchema,
})

export const deleteUsersUserIdHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchUsersUserIdHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: v.strictObject({
    external_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
        ),
      ),
    ),
    first_name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The first name to assign to the user')),
    ),
    last_name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The last name to assign to the user')),
    ),
    locale: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The locale to assign to the user (e.g., "en-US", "fr-FR")'),
      ),
    ),
    timezone: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
        ),
      ),
    ),
    primary_email_address_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the email address to set as primary.\nIt must be verified, and present on the current user.',
        ),
      ),
    ),
    notify_primary_email_address_changed: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.description(
        'If set to `true`, the user will be notified that their primary email address has changed.\nBy default, no notification is sent.',
      ),
    ),
    primary_phone_number_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the phone number to set as primary.\nIt must be verified, and present on the current user.',
        ),
      ),
    ),
    primary_web3_wallet_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the web3 wallets to set as primary.\nIt must be verified, and present on the current user.',
        ),
      ),
    ),
    username: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The username to give to the user.\nIt must be unique across your instance.'),
      ),
    ),
    profile_image_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("The ID of the image to set as the user's profile image"),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
        ),
      ),
    ),
    password_digest: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
        ),
      ),
    ),
    password_hasher: v.optional(PasswordHasherSchema),
    skip_password_checks: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "Set it to `true` if you're updating the user's password and want to skip any password policy settings check. This parameter can only be used when providing a `password`.",
        ),
      ),
    ),
    sign_out_of_other_sessions: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Set to `true` to sign out the user from all their active sessions once their password is updated. This parameter can only be used when providing a `password`.',
        ),
      ),
    ),
    reset_device_trust: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "When set to `true`, also forgets all of the user's devices.\nThe user's next sign-in on any device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nThis parameter can only be used when providing a `password` or `password_digest` and setting `sign_out_of_other_sessions` to `true`. Otherwise, a 422 is returned and the user is not updated.",
        ),
      ),
    ),
    reset_client_trust: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Use `reset_device_trust` instead. The devices are forgotten when either parameter is `true`.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    totp_secret: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'In case TOTP is configured on the instance, you can provide the secret to enable it on the specific user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
        ),
      ),
    ),
    backup_codes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'If Backup Codes are configured on the instance, you can provide them to enable it on the specific user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
        ),
      ),
    ),
    public_metadata: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Metadata saved on the user, that is visible to both your Frontend and Backend APIs.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    private_metadata: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Metadata saved on the user, that is only visible to your Backend API.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    unsafe_metadata: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    delete_self_enabled: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('If true, the user can delete themselves with the Frontend API.'),
      ),
    ),
    create_organization_enabled: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('If true, the user can create organizations with the Frontend API.'),
      ),
    ),
    legal_accepted_at: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        ),
      ),
    ),
    skip_legal_checks: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
        ),
      ),
    ),
    create_organizations_limit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The maximum number of organizations the user can create. 0 means unlimited.',
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        ),
      ),
    ),
    bypass_client_trust: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'When set to `true`, the user will bypass Device Trust checks during sign-in.',
        ),
      ),
    ),
  }),
  response: UserSchema,
})

export const postUsersUserIdBanHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: UserSchema,
})

export const postUsersUserIdUnbanHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: UserSchema,
})

export const postUsersBanHandler = defineHandler({
  json: v.object({
    user_ids: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50)),
      v.description('Array of user IDs to ban'),
    ),
  }),
  response: v.array(UserSchema),
})

export const postUsersUnbanHandler = defineHandler({
  json: v.object({
    user_ids: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50)),
      v.description('Array of user IDs to unban'),
    ),
  }),
  response: v.array(UserSchema),
})

export const postUsersUserIdLockHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: UserSchema,
})

export const postUsersUserIdUnlockHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: UserSchema,
})

export const postUsersUserIdMergeHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: v.strictObject({
    from_user_id: v.pipe(
      v.string(),
      v.description('The ID of the user to merge into the user in the path. This user is deleted.'),
    ),
    dry_run: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Return the merged user without changing anything.'),
    ),
  }),
  response: v.strictObject({ user: UserSchema, deleted_user: UserSchema }),
})

export const postUsersUserIdProfileImageHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  form: v.partial(v.object({ file: v.file() })),
  response: UserSchema,
})

export const deleteUsersUserIdProfileImageHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: UserSchema,
})

export const putUsersUserIdMetadataHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: v.partial(
    v.strictObject({
      public_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the user, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
        ),
      ),
      private_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the user that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
        ),
      ),
      unsafe_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe existing value will be replaced entirely with the new object.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
        ),
      ),
    }),
  ),
  response: UserSchema,
})

export const patchUsersUserIdMetadataHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: v.partial(
    v.strictObject({
      public_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the user, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
        ),
      ),
      private_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the user that is only visible to your backend.\nThe new object will be merged with the existing value.',
        ),
      ),
      unsafe_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe new object will be merged with the existing value.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
        ),
      ),
    }),
  ),
  response: UserSchema,
})

export const getUsersUserIdBillingSubscriptionHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: CommerceSubscriptionSchema,
})

export const getUsersUserIdBillingCreditsHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: CommerceCreditBalanceResponseSchema,
})

export const postUsersUserIdBillingCreditsHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: AdjustCreditBalanceRequestSchema,
  response: CommerceCreditLedgerResponseSchema,
})

export const getUsersUserIdOauthAccessTokensProviderHandler = defineHandler({
  param: v.object({ user_id: v.string(), provider: v.string() }),
  query: v.object({
    paginated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: OAuthAccessTokenSchema,
})

export const getUsersUserIdOrganizationMembershipsHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  query: v.object({
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: OrganizationMembershipsSchema,
})

export const getUsersUserIdOrganizationInvitationsHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  query: v.object({
    limit: v.pipe(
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
    offset: v.pipe(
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
    status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
  }),
  response: OrganizationInvitationsWithPublicOrganizationDataSchema,
})

export const postUsersUserIdRemovePasswordHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: v.strictObject({
    sign_out_of_other_sessions: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Set to `true` to revoke all of the user's active sessions after removing the password.",
      ),
    ),
  }),
  response: UserSchema,
})

export const postUsersUserIdVerifyPasswordHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: v.strictObject({
    password: v.pipe(v.string(), v.description('The user password to verify')),
    honor_lockout: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "When `true`, a wrong password counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the password is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
      ),
    ),
  }),
  response: v.partial(v.strictObject({ verified: v.boolean() })),
})

export const postUsersUserIdVerifyTotpHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: v.strictObject({
    code: v.pipe(v.string(), v.description('The TOTP or backup code to verify')),
    honor_lockout: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
      ),
    ),
  }),
  response: v.partial(
    v.strictObject({ verified: v.boolean(), code_type: v.picklist(['totp', 'backup_code']) }),
  ),
})

export const deleteUsersUserIdMfaHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: v.partial(v.strictObject({ user_id: v.string() })),
})

export const deleteUsersUserIdBackupCodeHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: v.partial(v.strictObject({ user_id: v.string() })),
})

export const deleteUsersUserIdPasskeysPasskeyIdentificationIdHandler = defineHandler({
  param: v.object({ user_id: v.string(), passkey_identification_id: v.string() }),
  response: DeletedObjectSchema,
})

export const getUsersUserIdTrustedDevicesHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: v.object({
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
})

export const deleteUsersUserIdTrustedDevicesTrustedDeviceIdHandler = defineHandler({
  param: v.object({ user_id: v.string(), trusted_device_id: v.string() }),
  response: TrustedDeviceSchema,
})

export const deleteUsersUserIdWeb3WalletsWeb3WalletIdentificationIdHandler = defineHandler({
  param: v.object({ user_id: v.string(), web3_wallet_identification_id: v.string() }),
  response: DeletedObjectSchema,
})

export const deleteUsersUserIdTotpHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: v.partial(v.strictObject({ user_id: v.string() })),
})

export const deleteUsersUserIdExternalAccountsExternalAccountIdHandler = defineHandler({
  param: v.object({ user_id: v.string(), external_account_id: v.string() }),
  response: DeletedObjectSchema,
})

export const postPhoneNumbersHandler = defineHandler({
  json: v.object({
    user_id: v.pipe(v.string(), v.description('The ID representing the user')),
    phone_number: v.pipe(
      v.string(),
      v.description(
        'The new phone number. Must adhere to the E.164 standard for phone number format.',
      ),
    ),
    verified: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('When created, the phone number will be marked as verified.'),
      ),
    ),
    primary: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
        ),
      ),
    ),
    reserved_for_second_factor: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
        ),
      ),
    ),
  }),
  response: PhoneNumberSchema,
})

export const getPhoneNumbersPhoneNumberIdHandler = defineHandler({
  param: v.object({ phone_number_id: v.string() }),
  response: PhoneNumberSchema,
})

export const deletePhoneNumbersPhoneNumberIdHandler = defineHandler({
  param: v.object({ phone_number_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchPhoneNumbersPhoneNumberIdHandler = defineHandler({
  param: v.object({ phone_number_id: v.string() }),
  json: v.partial(
    v.object({
      verified: v.pipe(
        v.nullable(v.boolean()),
        v.description('The phone number will be marked as verified.'),
      ),
      primary: v.pipe(
        v.nullable(v.boolean()),
        v.description('Set this phone number as the primary phone number for the user.'),
      ),
      reserved_for_second_factor: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
        ),
      ),
    }),
  ),
  response: PhoneNumberSchema,
})

export const postPhoneNumbersPhoneNumberIdPrepareVerificationHandler = defineHandler({
  param: v.object({ phone_number_id: v.string() }),
  response: v.partial(
    v.strictObject({
      object: v.pipe(v.string(), v.description('The type of the verification object.')),
      id: v.pipe(
        v.string(),
        v.description('The ID of the verification. Pass this to attempt_verification.'),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the verification (unverified, verified, expired, or failed).'),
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
})

export const postPhoneNumbersPhoneNumberIdAttemptVerificationHandler = defineHandler({
  param: v.object({ phone_number_id: v.string() }),
  json: v.strictObject({
    verification_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the verification to check, such as one returned by prepare_verification',
      ),
    ),
    code: v.pipe(
      v.string(),
      v.description('The verification code that was sent to the phone number'),
    ),
    honor_lockout: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
      ),
    ),
  }),
  response: v.partial(
    v.strictObject({
      object: v.pipe(v.string(), v.description('The type of the verification object.')),
      id: v.pipe(
        v.string(),
        v.description('The ID of the verification. Pass this to attempt_verification.'),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the verification (unverified, verified, expired, or failed).'),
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
})

export const getSessionsHandler = defineHandler({
  query: v.object({
    client_id: v.optional(v.string()),
    user_id: v.optional(v.string()),
    status: v.optional(
      v.picklist(['abandoned', 'active', 'ended', 'expired', 'removed', 'replaced', 'revoked']),
    ),
    paginated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: v.array(SessionSchema),
})

export const postSessionsHandler = defineHandler({
  json: v.object({
    user_id: v.pipe(v.string(), v.description('The ID representing the user')),
    active_organization_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the organization to set as active for this session'),
      ),
    ),
  }),
  response: SessionSchema,
})

export const getSessionsSessionIdHandler = defineHandler({
  param: v.object({ session_id: v.string() }),
  response: SessionSchema,
})

export const patchSessionsSessionIdHandler = defineHandler({
  param: v.object({ session_id: v.string() }),
  json: v.strictObject({
    expire_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
      ),
    ),
  }),
  response: SessionSchema,
})

export const postSessionsSessionIdRefreshHandler = defineHandler({
  param: v.object({ session_id: v.string() }),
  json: v.strictObject({
    expired_token: v.pipe(
      v.string(),
      v.description(
        'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
      ),
    ),
    refresh_token: v.pipe(
      v.string(),
      v.description("The refresh token from the `__refresh` cookie set via FAPI's handshake flow."),
    ),
    request_origin: v.pipe(v.string(), v.description('The origin of the request.')),
    request_headers: v.optional(
      v.pipe(v.nullable(v.any()), v.description('The headers of the request.')),
    ),
    format: v.pipe(
      v.optional(v.nullable(v.picklist(['token', 'cookie'])), 'token'),
      v.description('The format of the response.'),
    ),
    request_originating_ip: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The IP address of the request.')),
    ),
  }),
  response: SessionRefreshSchema,
})

export const getSessionsSessionIdReverificationsReverificationIdHandler = defineHandler({
  param: v.object({ session_id: v.string(), reverification_id: v.string() }),
  response: ReverificationSchema,
})

export const postSessionsSessionIdRevokeHandler = defineHandler({
  param: v.object({ session_id: v.string() }),
  json: v.strictObject({
    reset_device_trust: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
      ),
    ),
    reset_client_trust: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
      ),
      v.metadata({ deprecated: true }),
    ),
  }),
  response: SessionSchema,
})

export const postSessionsSessionIdTokensHandler = defineHandler({
  param: v.object({ session_id: v.string() }),
  json: v.partial(
    v.object({
      expires_in_seconds: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
        v.description('Use this parameter to override the default session token lifetime.'),
      ),
    }),
  ),
  response: v.partial(v.object({ object: v.literal('token'), jwt: v.string() })),
})

export const postSessionsSessionIdTokensTemplateNameHandler = defineHandler({
  param: v.object({ session_id: v.string(), template_name: v.string() }),
  json: v.partial(
    v.object({
      expires_in_seconds: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
        v.description('Use this parameter to override the JWT lifetime.'),
      ),
    }),
  ),
  response: v.partial(v.object({ object: v.literal('token'), jwt: v.string() })),
})

export const getTemplatesTemplateTypeHandler = defineHandler({
  param: v.object({ template_type: v.picklist(['email', 'sms']) }),
  query: v.object({
    paginated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: v.array(TemplateSchema),
})

export const getTemplatesTemplateTypeSlugHandler = defineHandler({
  param: v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }),
  response: TemplateSchema,
})

export const putTemplatesTemplateTypeSlugHandler = defineHandler({
  param: v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }),
  json: v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('The user-friendly name of the template')),
      subject: v.pipe(
        v.nullable(v.string()),
        v.description('The email subject.\nApplicable only to email templates.'),
      ),
      markup: v.pipe(
        v.nullable(v.string()),
        v.description('The editor markup used to generate the body of the template'),
      ),
      body: v.pipe(v.string(), v.description('The template body before variable interpolation')),
      delivered_by_clerk: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether Clerk should deliver emails or SMS messages based on the current template',
        ),
      ),
      from_email_name: v.pipe(
        v.string(),
        v.description(
          "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        ),
      ),
      reply_to_email_name: v.pipe(
        v.string(),
        v.description(
          "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        ),
      ),
    }),
  ),
  response: TemplateSchema,
})

export const postTemplatesTemplateTypeSlugRevertHandler = defineHandler({
  param: v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }),
  response: TemplateSchema,
})

export const postTemplatesTemplateTypeSlugPreviewHandler = defineHandler({
  param: v.object({ template_type: v.string(), slug: v.string() }),
  json: v.partial(
    v.strictObject({
      subject: v.pipe(
        v.nullable(v.string()),
        v.description('The email subject.\nApplicable only to email templates.'),
      ),
      body: v.pipe(v.string(), v.description('The template body before variable interpolation')),
      from_email_name: v.pipe(
        v.string(),
        v.description(
          "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        ),
      ),
      reply_to_email_name: v.pipe(
        v.string(),
        v.description(
          "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        ),
      ),
    }),
  ),
  response: v.object({}),
})

export const postTemplatesTemplateTypeSlugToggleDeliveryHandler = defineHandler({
  param: v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }),
  json: v.partial(
    v.strictObject({
      delivered_by_clerk: v.pipe(
        v.boolean(),
        v.description(
          'Whether Clerk should deliver emails or SMS messages based on the current template',
        ),
      ),
    }),
  ),
  response: TemplateSchema,
})

export const getInvitationsHandler = defineHandler({
  query: v.object({
    status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
    query: v.optional(v.string()),
    email_address: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    order_by: v.optional(v.string(), '-created_at'),
    paginated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: v.array(InvitationSchema),
})

export const postInvitationsHandler = defineHandler({
  json: v.strictObject({
    email_address: v.pipe(
      v.string(),
      v.description('The email address the invitation will be sent to'),
    ),
    public_metadata: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
        ),
      ),
    ),
    redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
        ),
      ),
    ),
    notify: v.pipe(
      v.optional(v.nullable(v.boolean()), true),
      v.description(
        'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
      ),
    ),
    ignore_existing: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.description(
        "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
      ),
    ),
    expires_in_days: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
        v.description(
          'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
        ),
      ),
    ),
    template_slug: v.optional(
      v.pipe(
        v.picklist(['invitation', 'waitlist_invitation']),
        v.description('The slug of the email template to use for the invitation email.'),
      ),
    ),
  }),
  response: InvitationSchema,
})

export const postInvitationsBulkHandler = defineHandler({
  json: v.pipe(
    v.array(
      v.strictObject({
        email_address: v.pipe(
          v.string(),
          v.description('The email address the invitation will be sent to'),
        ),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
            ),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
            ),
          ),
        ),
        notify: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description(
            'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
          ),
        ),
        ignore_existing: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
          ),
        ),
        expires_in_days: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
            v.description(
              'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
            ),
          ),
        ),
        template_slug: v.pipe(
          v.optional(v.picklist(['invitation', 'waitlist_invitation']), 'invitation'),
          v.description('The slug of the email template to use for the invitation email.'),
        ),
      }),
    ),
    v.minLength(1),
    v.maxLength(10),
  ),
  response: v.array(InvitationSchema),
})

export const deleteInvitationsInvitationIdHandler = defineHandler({
  param: v.object({ invitation_id: v.string() }),
  response: DeletedObjectSchema,
})

export const postInvitationsInvitationIdRevokeHandler = defineHandler({
  param: v.object({ invitation_id: v.string() }),
  response: v.intersect([
    InvitationSchema,
    v.partial(
      v.object({
        revoked: v.pipe(v.literal(true), v.metadata({ examples: [true] })),
        status: v.pipe(v.literal('revoked'), v.metadata({ examples: ['revoked'] })),
      }),
    ),
  ]),
})

export const getOrganizationInvitationsHandler = defineHandler({
  query: v.object({
    order_by: v.optional(v.string(), '-created_at'),
    status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
    query: v.optional(v.string()),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: OrganizationInvitationsWithPublicOrganizationDataSchema,
})

export const getAllowlistIdentifiersHandler = defineHandler({
  query: v.object({
    paginated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: v.array(AllowlistIdentifierSchema),
})

export const postAllowlistIdentifiersHandler = defineHandler({
  json: v.strictObject({
    identifier: v.pipe(
      v.string(),
      v.description(
        'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
      ),
    ),
    notify: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
      ),
    ),
  }),
  response: AllowlistIdentifierSchema,
})

export const deleteAllowlistIdentifiersIdentifierIdHandler = defineHandler({
  param: v.object({ identifier_id: v.string() }),
  response: DeletedObjectSchema,
})

export const getBlocklistIdentifiersHandler = defineHandler({
  response: BlocklistIdentifiersSchema,
})

export const postBlocklistIdentifiersHandler = defineHandler({
  json: v.strictObject({
    identifier: v.pipe(
      v.string(),
      v.description(
        'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
      ),
    ),
  }),
  response: BlocklistIdentifierSchema,
})

export const deleteBlocklistIdentifiersIdentifierIdHandler = defineHandler({
  param: v.object({ identifier_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchBetaFeaturesInstanceSettingsHandler = defineHandler({
  json: v.strictObject({
    restricted_to_allowlist: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.description(
        'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
      ),
    ),
    from_email_address: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
        ),
      ),
    ),
    progressive_sign_up: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
        ),
      ),
    ),
    test_mode: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
        ),
      ),
    ),
  }),
  response: v.partial(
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
})

export const putBetaFeaturesDomainHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      home_url: v.pipe(
        v.string(),
        v.description('The new home URL of the production instance e.g. https://www.example.com'),
      ),
      is_secondary: v.pipe(v.boolean(), v.description('Whether the domain is a secondary app.')),
    }),
  ),
})

export const postActorTokensHandler = defineHandler({
  json: v.strictObject({
    user_id: v.pipe(v.string(), v.description('The ID of the user being impersonated.')),
    actor: v.pipe(
      v.looseObject({
        sub: v.pipe(v.string(), v.description('The ID of the actor.')),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional actor type. The value `agent` is reserved for agent task sessions and is rejected.',
            ),
          ),
        ),
      }),
      v.description(
        'The actor payload. It needs to include a sub property which should contain the ID of the actor.\nThis whole payload will be also included in the JWT session token.',
      ),
      v.metadata({ examples: [{ sub: 'user_2OEpKhcCN1Lat9NQ0G6puh7q5Rb' }] }),
    ),
    expires_in_seconds: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 3600),
      v.description(
        'Optional parameter to specify the life duration of the actor token in seconds.\nBy default, the duration is 1 hour.',
      ),
    ),
    session_max_duration_in_seconds: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1800),
      v.description(
        'The maximum duration that the session which will be created by the generated actor token should last.\nBy default, the duration of a session created via an actor token, lasts 30 minutes.',
      ),
    ),
  }),
  response: ActorTokenSchema,
})

export const postActorTokensActorTokenIdRevokeHandler = defineHandler({
  param: v.object({ actor_token_id: v.string() }),
  response: ActorTokenSchema,
})

export const getDomainsHandler = defineHandler({ response: DomainsSchema })

export const postDomainsHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('The new domain name. Can contain the port for development instances.'),
    ),
    is_satellite: v.pipe(
      v.boolean(),
      v.description(
        'Marks the new domain as satellite. Set to `false` only when migrating a production instance from an active provider domain to a custom domain.',
      ),
    ),
    proxy_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. Applicable only to production instances.',
        ),
      ),
    ),
  }),
  response: DomainSchema,
})

export const deleteDomainsDomainIdHandler = defineHandler({
  param: v.object({ domain_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchDomainsDomainIdHandler = defineHandler({
  param: v.object({ domain_id: v.string() }),
  json: v.partial(
    v.strictObject({
      name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The new domain name. For development instances, can contain the port,\ni.e `myhostname:3000`. For production instances, must be a valid FQDN,\ni.e `mysite.com`. Cannot contain protocol scheme.',
        ),
      ),
      proxy_url: v.pipe(
        v.nullable(v.string()),
        v.description(
          "The full URL of the proxy that will forward requests to Clerk's Frontend API.\nCan only be updated for production instances.",
        ),
      ),
      is_secondary: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
        ),
      ),
    }),
  ),
  response: DomainSchema,
})

export const getInstanceHandler = defineHandler({ response: InstanceSchema })

export const patchInstanceHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      test_mode: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
        ),
      ),
      hibp: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether the instance should be using the HIBP service to check passwords for breaches',
        ),
      ),
      support_email: v.nullable(v.string()),
      clerk_js_version: v.nullable(v.string()),
      development_origin: v.nullable(v.string()),
      allowed_origins: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          "For browser-like stacks such as browser extensions, Electron, or Capacitor.js (not officially supported), the instance allowed origins need to be updated with the request origin value. For Chrome extensions popup, background, or service worker pages, the origin is chrome-extension://extension_uuid. For Electron apps using `@clerk/electron`, the origins are the custom renderer scheme registered with `createClerkBridge()`, for example `my-app://renderer`, and, during development, the renderer's dev server origin, for example `http://localhost:5173`. For Capacitor, the origin is capacitor://localhost.\nSend an empty array to remove all allowed origins. A null value leaves the current list unchanged.",
        ),
      ),
      allowed_subdomains: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          "Subdomains of the instance's own domains that may originate requests while `subdomain_allowlist_enabled` is true. Each entry is either an exact host (`app.example.com`) or a wildcard anchored on a host beneath one of the instance's domains (`*.preview.example.com`), which covers every host under that anchor but not the anchor itself.\nEntries are stored folded to lower case with any trailing dot removed, the form the origin check compares against, so entries differing only in those respects are one entry. Entries already stored are not validated again, so a list read back from the instance can always be written again unchanged. Send an empty array to remove all entries. A null value leaves the current list unchanged. Production instances only.",
        ),
      ),
      subdomain_allowlist_enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only.",
        ),
      ),
      cookieless_dev: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether the instance should operate in cookieless development mode (i.e. without third-party cookies).\nDeprecated: Please use `url_based_session_syncing` instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      url_based_session_syncing: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether the instance should use URL-based session syncing in development mode (i.e. without third-party cookies).',
        ),
      ),
      preferred_sign_in_strategy_when_password_required: v.pipe(
        v.nullable(v.picklist(['password', 'otp', ''])),
        v.description(
          'When password is required at the instance level, sets the preferred sign-in strategy surfaced to Clerk components. Has no effect when password is not required. Defaults to `password`. Set to an empty string to clear the override.',
        ),
      ),
    }),
  ),
})

export const patchInstanceRestrictionsHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      allowlist: v.nullable(v.boolean()),
      blocklist: v.nullable(v.boolean()),
      allowlist_blocklist_disabled_on_sign_in: v.nullable(v.boolean()),
      block_email_subaddresses: v.nullable(v.boolean()),
      block_disposable_email_domains: v.nullable(v.boolean()),
    }),
  ),
  response: InstanceRestrictionsSchema,
})

export const getInstanceProtectHandler = defineHandler({ response: InstanceProtectSchema })

export const patchInstanceProtectHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      rules_enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Set true to enforce Protect rules on this instance. Set false to stop enforcing and return the instance to its default posture, where traffic is still evaluated in shadow but nothing is blocked. This does not remove the instance from Protect.',
        ),
      ),
    }),
  ),
  response: InstanceProtectSchema,
})

export const getInstanceCommunicationHandler = defineHandler({
  response: InstanceCommunicationSchema,
})

export const patchInstanceCommunicationHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      blocked_country_codes: v.pipe(
        v.nullable(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/))),
            v.maxLength(250),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        v.description(
          'ISO 3166-1 alpha-2 country codes to block for SMS delivery. Whole-list replacement. Codes must be uppercase, 2-letter, and unique within the array.',
        ),
      ),
    }),
  ),
  response: InstanceCommunicationSchema,
})

export const getInstanceOauthApplicationSettingsHandler = defineHandler({
  response: OAuthApplicationSettingsSchema,
})

export const patchInstanceOauthApplicationSettingsHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      dynamic_oauth_client_registration: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
        ),
      ),
      dynamic_client_allowed_scopes: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
        ),
      ),
      default_scopes: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Accepts built-in keys and current custom catalog keys. `advertised` does not affect eligibility. Duplicate keys, unknown keys, and `offline_access` are rejected. An empty array or null resets to Clerk-provided defaults.\n',
        ),
      ),
      oauth_jwt_access_tokens: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
        ),
      ),
      aud_claim_enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
        ),
      ),
      aud_claim_refresh_backfill_enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
        ),
      ),
      pkce_required: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
        ),
      ),
      revoke_oauth_grants_on_session_end: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
        ),
      ),
      client_id_metadata_documents_advertised: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
        ),
      ),
      client_id_metadata_documents_only_allow_pre_registered_clients: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
        ),
      ),
      client_id_metadata_documents_block_implicitly_allowed_clients: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
        ),
      ),
    }),
  ),
  response: OAuthApplicationSettingsSchema,
})

export const postInstanceChangeDomainHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      home_url: v.pipe(
        v.string(),
        v.description('The new home URL of the production instance e.g. https://www.example.com'),
      ),
      is_secondary: v.pipe(
        v.boolean(),
        v.description(
          'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
        ),
      ),
    }),
  ),
})

export const getInstanceOrganizationSettingsHandler = defineHandler({
  response: OrganizationSettingsSchema,
})

export const patchInstanceOrganizationSettingsHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      enabled: v.nullable(v.boolean()),
      max_allowed_memberships: v.nullable(v.pipe(v.number(), v.integer())),
      admin_delete_enabled: v.nullable(v.boolean()),
      domains_enabled: v.nullable(v.boolean()),
      slug_disabled: v.nullable(v.boolean()),
      domains_enrollment_modes: v.pipe(
        v.array(v.string()),
        v.description(
          "Specify which enrollment modes to enable for your Organization Domains.\nSupported modes are 'automatic_invitation' & 'automatic_suggestion'.",
        ),
      ),
      creator_role_id: v.pipe(
        v.nullable(v.string()),
        v.description('Specify what the default organization role is for an organization creator.'),
      ),
      domains_default_role_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Specify what the default organization role is for the organization domains.',
        ),
      ),
    }),
  ),
  response: OrganizationSettingsSchema,
})

export const postWebhooksSvixHandler = defineHandler({ response: SvixURLSchema })

export const deleteWebhooksSvixHandler = defineHandler({})

export const postWebhooksSvixUrlHandler = defineHandler({ response: SvixURLSchema })

export const getJwtTemplatesHandler = defineHandler({
  query: v.object({
    paginated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: v.array(JWTTemplateSchema),
})

export const postJwtTemplatesHandler = defineHandler({
  json: v.object({
    name: v.pipe(v.string(), v.description('JWT template name')),
    claims: v.pipe(v.object({}), v.description('JWT template claims in JSON format')),
    lifetime: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
        v.description('JWT lifetime'),
      ),
    ),
    allowed_clock_skew: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300))),
        v.description('JWT allowed clock skew'),
      ),
    ),
    custom_signing_key: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether a custom signing key/algorithm is also provided for this template'),
      ),
    ),
    signing_algorithm: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        ),
      ),
    ),
    signing_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        ),
      ),
    ),
  }),
  response: JWTTemplateSchema,
})

export const getJwtTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  response: JWTTemplateSchema,
})

export const deleteJwtTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchJwtTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  json: v.object({
    name: v.pipe(v.string(), v.description('JWT template name')),
    claims: v.pipe(v.object({}), v.description('JWT template claims in JSON format')),
    lifetime: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
        v.description('JWT lifetime'),
      ),
    ),
    allowed_clock_skew: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300))),
        v.description('JWT allowed clock skew'),
      ),
    ),
    custom_signing_key: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether a custom signing key/algorithm is also provided for this template'),
      ),
    ),
    signing_algorithm: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        ),
      ),
    ),
    signing_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        ),
      ),
    ),
  }),
  response: JWTTemplateSchema,
})

export const getMachinesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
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
    offset: v.pipe(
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
    query: v.optional(v.string()),
    order_by: v.optional(v.string(), '-created_at'),
  }),
  response: v.object({
    data: v.array(MachineSchema),
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of machines')),
  }),
})

export const postMachinesHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of the machine'),
    ),
    scoped_machines: v.optional(
      v.pipe(
        v.pipe(v.array(v.string()), v.maxLength(150)),
        v.description(
          'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
        ),
      ),
    ),
    default_token_ttl: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(315360000)), 3600),
      v.description(
        'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
      ),
    ),
  }),
  response: v.intersect([
    MachineSchema,
    v.object({
      secret_key: v.pipe(
        v.string(),
        v.description('The secret key for the machine, only returned upon creation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ]),
})

export const getMachinesMachineIdHandler = defineHandler({
  param: v.object({ machine_id: v.string() }),
  response: MachineSchema,
})

export const deleteMachinesMachineIdHandler = defineHandler({
  param: v.object({ machine_id: v.string() }),
  response: v.object({
    object: v.pipe(v.literal('machine'), v.description("String representing the object's type.")),
    id: v.pipe(v.string(), v.description('The ID of the deleted machine')),
    deleted: v.pipe(v.literal(true), v.description('Whether the machine was successfully deleted')),
  }),
})

export const patchMachinesMachineIdHandler = defineHandler({
  param: v.object({ machine_id: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the machine'),
      ),
      default_token_ttl: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(315360000)),
        v.description(
          'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
        ),
      ),
    }),
  ),
  response: MachineSchema,
})

export const getMachinesMachineIdSecretKeyHandler = defineHandler({
  param: v.object({ machine_id: v.string() }),
  response: v.object({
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
})

export const postMachinesMachineIdSecretKeyRotateHandler = defineHandler({
  param: v.object({ machine_id: v.string() }),
  json: v.object({
    previous_token_ttl: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(28800)),
      v.description(
        'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
      ),
    ),
  }),
  response: v.object({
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
})

export const postMachinesMachineIdScopesHandler = defineHandler({
  param: v.object({ machine_id: v.string() }),
  json: v.object({
    to_machine_id: v.pipe(
      v.string(),
      v.description('The ID of the machine that will be scoped to the current machine'),
    ),
  }),
  response: MachineScopeSchema,
})

export const deleteMachinesMachineIdScopesOtherMachineIdHandler = defineHandler({
  param: v.object({ machine_id: v.string(), other_machine_id: v.string() }),
  response: v.object({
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
})

export const getOrganizationsHandler = defineHandler({
  query: v.object({
    include_members_count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_missing_member_with_elevated_permissions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    query: v.optional(v.string()),
    user_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    organization_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    order_by: v.optional(v.string(), '-created_at'),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: OrganizationsSchema,
})

export const postOrganizationsHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
      ),
    ),
    created_by: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the User who will become the administrator for the new organization',
        ),
      ),
    ),
    private_metadata: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description('Metadata saved on the organization, accessible only from the Backend API'),
      ),
    ),
    public_metadata: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
        ),
      ),
    ),
    slug: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
        ),
      ),
    ),
    max_allowed_memberships: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('The maximum number of memberships allowed for this organization'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        ),
      ),
    ),
    role_set_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
        ),
      ),
    ),
  }),
  response: OrganizationSchema,
})

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  query: v.partial(
    v.object({
      include_members_count: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_missing_member_with_elevated_permissions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: OrganizationSchema,
})

export const deleteOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  json: v.partial(
    v.strictObject({
      public_metadata: v.pipe(
        v.nullable(v.any()),
        v.description(
          'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
        ),
        v.metadata({ deprecated: true }),
      ),
      private_metadata: v.pipe(
        v.nullable(v.any()),
        v.description(
          'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
        ),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
        ),
      ),
      slug: v.pipe(
        v.nullable(v.string()),
        v.description('The new slug of the organization, which needs to be unique in the instance'),
      ),
      max_allowed_memberships: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('The maximum number of memberships allowed for this organization'),
      ),
      admin_delete_enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description('If true, an admin can delete this organization with the Frontend API.'),
      ),
      self_serve_sso_enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether this organization can configure self-serve enterprise SSO.'),
      ),
      self_serve_directory_sync_enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether this organization can configure self-serve Directory Sync (SCIM).'),
      ),
      created_at: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        ),
      ),
      role_set_key: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
        ),
      ),
      reassignment_mappings: v.pipe(
        v.nullable(ReassignmentMappingsSchema),
        v.description(
          "Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.\nEvery role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.\nMapping a role that both role sets include moves its members to the destination role.\nMemberships are reassigned asynchronously after the response.",
        ),
      ),
    }),
  ),
  response: OrganizationSchema,
})

export const putOrganizationsOrganizationIdMetadataHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  json: v.partial(
    v.strictObject({
      public_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
        ),
      ),
      private_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
        ),
      ),
    }),
  ),
  response: OrganizationSchema,
})

export const patchOrganizationsOrganizationIdMetadataHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  json: v.partial(
    v.strictObject({
      public_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
        ),
      ),
      private_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
        ),
      ),
    }),
  ),
  response: OrganizationSchema,
})

export const putOrganizationsOrganizationIdLogoHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  form: v.object({
    uploader_user_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the user that will be credited with the image upload.'),
      ),
    ),
    file: v.file(),
  }),
  response: OrganizationWithLogoSchema,
})

export const deleteOrganizationsOrganizationIdLogoHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  response: OrganizationSchema,
})

export const getOrganizationsOrganizationIdBillingSubscriptionHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  response: CommerceSubscriptionSchema,
})

export const getOrganizationsOrganizationIdBillingCreditsHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  response: CommerceCreditBalanceResponseSchema,
})

export const postOrganizationsOrganizationIdBillingCreditsHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  json: AdjustCreditBalanceRequestSchema,
  response: CommerceCreditLedgerResponseSchema,
})

export const getOrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  query: v.object({
    status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
    email_address: v.optional(v.string()),
    order_by: v.optional(v.string(), '-created_at'),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: OrganizationInvitationsSchema,
})

export const postOrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  json: v.object({
    email_address: v.pipe(
      v.string(),
      v.description(
        'The email address of the new member that is going to be invited to the organization',
      ),
    ),
    inviter_user_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
        ),
      ),
    ),
    role: v.pipe(v.string(), v.description('The role of the new member in the organization')),
    public_metadata: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
        ),
      ),
    ),
    private_metadata: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
        ),
      ),
    ),
    redirect_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
        ),
      ),
    ),
    expires_in_days: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
        v.description(
          'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
        ),
      ),
    ),
    notify: v.pipe(
      v.optional(v.nullable(v.boolean()), true),
      v.description(
        'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
      ),
    ),
  }),
  response: OrganizationInvitationSchema,
})

export const postOrganizationsOrganizationIdInvitationsBulkHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  json: v.pipe(
    v.array(
      v.object({
        email_address: v.pipe(
          v.string(),
          v.description(
            'The email address of the new member that is going to be invited to the organization',
          ),
        ),
        inviter_user_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
            ),
          ),
        ),
        role: v.pipe(v.string(), v.description('The role of the new member in the organization')),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            ),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
            ),
          ),
        ),
        expires_in_days: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
            v.description(
              'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
            ),
          ),
        ),
        notify: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description(
            'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          ),
        ),
      }),
    ),
    v.minLength(1),
    v.maxLength(10),
  ),
  response: OrganizationInvitationsSchema,
})

export const getOrganizationsOrganizationIdInvitationsPendingHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  query: v.object({
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: OrganizationInvitationsSchema,
})

export const getOrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: v.object({ organization_id: v.string(), invitation_id: v.string() }),
  response: OrganizationInvitationSchema,
})

export const postOrganizationsOrganizationIdInvitationsInvitationIdRevokeHandler = defineHandler({
  param: v.object({ organization_id: v.string(), invitation_id: v.string() }),
  json: v.partial(
    v.object({
      requesting_user_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
        ),
      ),
    }),
  ),
  response: OrganizationInvitationSchema,
})

export const getOrganizationsOrganizationIdMembershipsHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  query: v.object({
    order_by: v.optional(v.string()),
    user_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    email_address: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    phone_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    username: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    web3_wallet: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    role: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    query: v.optional(v.string()),
    email_address_query: v.optional(v.string()),
    phone_number_query: v.optional(v.string()),
    username_query: v.optional(v.string()),
    name_query: v.optional(v.string()),
    last_active_at_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    last_active_at_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    created_at_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    created_at_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: OrganizationMembershipsSchema,
})

export const postOrganizationsOrganizationIdMembershipsHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  json: v.object({
    user_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
      ),
    ),
    role: v.pipe(
      v.string(),
      v.description('The role that the new member will have in the organization.'),
    ),
    public_metadata: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
        ),
      ),
    ),
    private_metadata: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Metadata saved on the organization membership that is only visible to your backend.',
        ),
      ),
    ),
  }),
  response: OrganizationMembershipSchema,
})

export const deleteOrganizationsOrganizationIdMembershipsUserIdHandler = defineHandler({
  param: v.object({ organization_id: v.string(), user_id: v.string() }),
  response: OrganizationMembershipSchema,
})

export const patchOrganizationsOrganizationIdMembershipsUserIdHandler = defineHandler({
  param: v.object({ organization_id: v.string(), user_id: v.string() }),
  json: v.object({
    role: v.pipe(v.string(), v.description('The new role of the given membership.')),
  }),
  response: OrganizationMembershipSchema,
})

export const patchOrganizationsOrganizationIdMembershipsUserIdMetadataHandler = defineHandler({
  param: v.object({ organization_id: v.string(), user_id: v.string() }),
  json: v.partial(
    v.strictObject({
      public_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
        ),
      ),
      private_metadata: v.pipe(
        v.any(),
        v.description(
          'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
        ),
      ),
    }),
  ),
  response: OrganizationMembershipSchema,
})

export const getOrganizationsOrganizationIdDomainsHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  query: v.object({
    verified: v.optional(v.string()),
    enrollment_mode: v.optional(v.string()),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: OrganizationDomainsSchema,
})

export const postOrganizationsOrganizationIdDomainsHandler = defineHandler({
  param: v.object({ organization_id: v.string() }),
  json: v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('The name of the new domain')),
      enrollment_mode: v.pipe(
        v.string(),
        v.description(
          'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
        ),
      ),
      verified: v.pipe(
        v.nullable(v.boolean()),
        v.description("The status of domain's verification. Defaults to true"),
      ),
    }),
  ),
  response: OrganizationDomainSchema,
})

export const deleteOrganizationsOrganizationIdDomainsDomainIdHandler = defineHandler({
  param: v.object({ organization_id: v.string(), domain_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchOrganizationsOrganizationIdDomainsDomainIdHandler = defineHandler({
  param: v.object({ organization_id: v.string(), domain_id: v.string() }),
  json: v.partial(
    v.object({
      enrollment_mode: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
        ),
      ),
      verified: v.pipe(
        v.nullable(v.boolean()),
        v.description("The status of the domain's verification"),
      ),
    }),
  ),
  response: OrganizationDomainSchema,
})

export const postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnershipHandler = defineHandler({
  param: v.object({ organization_id: v.string(), domain_id: v.string() }),
  response: OrganizationDomainSchema,
})

export const getOrganizationRolesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    order_by: v.optional(v.string(), '-created_at'),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: RolesSchema,
})

export const postOrganizationRolesHandler = defineHandler({
  json: v.strictObject({
    name: v.pipe(v.string(), v.description('The name of the new organization role')),
    key: v.pipe(
      v.string(),
      v.description(
        "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
      ),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Optional description for the role')),
    ),
    permissions: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Array of permission IDs to assign to the role'),
      ),
    ),
    include_in_initial_role_set: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether this role should be included in the initial role set'),
      ),
    ),
  }),
  response: RoleSchema,
})

export const getOrganizationRolesOrganizationRoleIdHandler = defineHandler({
  param: v.object({ organization_role_id: v.string() }),
  response: RoleSchema,
})

export const deleteOrganizationRolesOrganizationRoleIdHandler = defineHandler({
  param: v.object({ organization_role_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchOrganizationRolesOrganizationRoleIdHandler = defineHandler({
  param: v.object({ organization_role_id: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.nullable(v.string()), v.description('The new name for the organization role')),
      key: v.pipe(
        v.nullable(v.string()),
        v.description(
          "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
        ),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('Optional description for the role'),
      ),
      permissions: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
        ),
      ),
    }),
  ),
  response: RoleSchema,
})

export const postOrganizationRolesOrganizationRoleIdPermissionsPermissionIdHandler = defineHandler({
  param: v.object({ organization_role_id: v.string(), permission_id: v.string() }),
  response: RoleSchema,
})

export const deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionIdHandler =
  defineHandler({
    param: v.object({ organization_role_id: v.string(), permission_id: v.string() }),
    response: RoleSchema,
  })

export const getOrganizationDomainsHandler = defineHandler({
  query: v.object({
    organization_id: v.optional(v.string()),
    verified: v.optional(v.picklist(['true', 'false'])),
    enrollment_mode: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    query: v.optional(v.string()),
    domains: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    order_by: v.optional(v.string(), '-created_at'),
    offset: v.pipe(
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
    limit: v.pipe(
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
  }),
  response: OrganizationDomainsSchema,
})

export const postProxyChecksHandler = defineHandler({
  json: v.partial(
    v.object({
      domain_id: v.pipe(v.string(), v.description('The ID of the domain that will be updated.')),
      proxy_url: v.pipe(
        v.string(),
        v.description(
          'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
        ),
      ),
    }),
  ),
  response: ProxyCheckSchema,
})

export const getRedirectUrlsHandler = defineHandler({
  query: v.object({
    paginated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: v.array(RedirectURLSchema),
})

export const postRedirectUrlsHandler = defineHandler({
  json: v.object({
    url: v.pipe(
      v.string(),
      v.description(
        'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
      ),
    ),
  }),
  response: RedirectURLSchema,
})

export const getRedirectUrlsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RedirectURLSchema,
})

export const deleteRedirectUrlsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DeletedObjectSchema,
})

export const postSignInTokensHandler = defineHandler({
  json: v.object({
    user_id: v.pipe(
      v.string(),
      v.description('The ID of the user that can use the newly created sign in token'),
    ),
    org_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the organization to activate when the user signs in.\nOrganizations must be enabled for the instance, and the user must be a member of the organization.',
        ),
      ),
    ),
    expires_in_seconds: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description(
          'Optional parameter to specify the life duration of the sign in token in seconds.\nBy default, the duration is 30 days, or 10 minutes when `second_factor_verification` is set.',
        ),
      ),
    ),
    second_factor_verification: v.optional(
      v.pipe(
        v.nullable(v.picklist(['fresh', 'stale'])),
        v.description(
          "Optional parameter that lets a user with a second factor enabled complete the sign in without being prompted for it.\nWhen omitted, redeeming the token completes only the first factor, and the user must still complete their second factor.\n`fresh`: the second factor is treated as verified at sign in. The session token's `fva` claim reports a second factor age of 0.\n`stale`: the second factor is treated as unverified. The session token's `fva` claim reports the maximum second factor age of 99999, so any reverification that requires a second factor prompts the user to complete one.\nHas no effect for users without a second factor enabled.\nA token created with this parameter signs in a user with a second factor enabled without prompting for it, so `expires_in_seconds` defaults to 10 minutes. We recommend keeping it short.",
        ),
      ),
    ),
    honor_lockout: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When `true`, creating the token is rejected with a `user_locked` error if the user is locked, and so is redeeming it. A token rejected on redemption stays pending and can be redeemed once the user is unlocked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.',
      ),
    ),
  }),
  response: SignInTokenSchema,
})

export const postSignInTokensSignInTokenIdRevokeHandler = defineHandler({
  param: v.object({ sign_in_token_id: v.string() }),
  response: SignInTokenSchema,
})

export const getSignUpsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SignUpSchema,
})

export const patchSignUpsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      external_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
        ),
      ),
      custom_action: v.pipe(
        v.nullable(v.boolean()),
        v.description('If true, the sign-up will be marked as a custom action.'),
      ),
    }),
  ),
  response: SignUpSchema,
})

export const getOauthApplicationsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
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
    offset: v.pipe(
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
    order_by: v.optional(v.string(), '+created_at'),
    name_query: v.optional(v.string()),
    client_id_metadata_document: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: OAuthApplicationsSchema,
})

export const postOauthApplicationsHandler = defineHandler({
  json: v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
        ),
      ),
    ),
    client_id_metadata_document_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
        ),
        v.metadata({ examples: ['https://mcp-client.example.com/oauth/client-metadata.json'] }),
      ),
    ),
    redirect_uris: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description('An array of redirect URIs of the new OAuth application'),
      ),
    ),
    callback_url: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description('The callback URL of the new OAuth application'),
        v.metadata({ deprecated: true }),
      ),
    ),
    scopes: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))), 'profile email'),
      v.description(
        "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
      ),
      v.metadata({ examples: ['profile email public_metadata'] }),
    ),
    consent_screen_enabled: v.pipe(
      v.optional(v.nullable(v.boolean()), true),
      v.description('True to enable a consent screen to display in the authentication flow.'),
    ),
    pkce_required: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.description('True to require the Proof Key of Code Exchange (PKCE) flow.'),
    ),
    audience_uri: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
        ),
      ),
    ),
    token_exchange_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
        ),
      ),
    ),
    adopt_audience_resource: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
        ),
      ),
    ),
    device_authorization_grant_enabled: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.description(
        'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
      ),
    ),
    public: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
        ),
      ),
    ),
  }),
  response: OAuthApplicationWithSecretSchema,
})

export const getOauthApplicationsOauthApplicationIdHandler = defineHandler({
  param: v.object({ oauth_application_id: v.string() }),
  response: OAuthApplicationSchema,
})

export const deleteOauthApplicationsOauthApplicationIdHandler = defineHandler({
  param: v.object({ oauth_application_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchOauthApplicationsOauthApplicationIdHandler = defineHandler({
  param: v.object({ oauth_application_id: v.string() }),
  json: v.partial(
    v.strictObject({
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The new name of the OAuth application.\nMax length: 256'),
      ),
      redirect_uris: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('An array of redirect URIs of the new OAuth application'),
      ),
      callback_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description('The new callback URL of the OAuth application'),
        v.metadata({ deprecated: true }),
      ),
      scopes: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description(
          "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
        ),
        v.metadata({ examples: ['profile email offline_access public_metadata private_metadata'] }),
      ),
      consent_screen_enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
        ),
      ),
      pkce_required: v.pipe(
        v.nullable(v.boolean()),
        v.description('True to require the Proof Key of Code Exchange (PKCE) flow.'),
      ),
      audience_uri: v.pipe(
        v.nullable(v.string()),
        v.description(
          'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
        ),
      ),
      token_exchange_enabled: v.pipe(
        v.boolean(),
        v.description(
          'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
        ),
      ),
      adopt_audience_resource: v.pipe(
        v.boolean(),
        v.description(
          "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
        ),
      ),
      device_authorization_grant_enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
        ),
      ),
      public: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
        ),
      ),
    }),
  ),
  response: OAuthApplicationSchema,
})

export const putOauthApplicationsOauthApplicationIdLogoHandler = defineHandler({
  param: v.object({ oauth_application_id: v.string() }),
  form: v.object({
    uploader_user_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the user that will be credited with the image upload.'),
      ),
    ),
    file: v.file(),
  }),
  response: OAuthApplicationSchema,
})

export const postOauthApplicationsOauthApplicationIdRotateSecretHandler = defineHandler({
  param: v.object({ oauth_application_id: v.string() }),
  response: OAuthApplicationWithSecretSchema,
})

export const postOauthApplicationsOauthApplicationIdRevokeTokenHandler = defineHandler({
  param: v.object({ oauth_application_id: v.string() }),
  json: v.strictObject({
    token: v.pipe(
      v.string(),
      v.description(
        'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
      ),
    ),
  }),
})

export const postOauthApplicationsAccessTokensVerifyHandler = defineHandler({
  json: v.partial(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description('The access token to verify.'),
        v.metadata({ examples: ['XXXXXXXXXXXXXX'] }),
      ),
      secret: v.pipe(
        v.string(),
        v.description(
          'The access token to verify. This is deprecated, use `access_token` instead.',
        ),
        v.metadata({ examples: ['XXXXXXXXXXXXXX'], deprecated: true }),
      ),
    }),
  ),
  response: v.union([
    v.strictObject({
      object: v.pipe(
        v.literal('clerk_idp_oauth_access_token'),
        v.metadata({ examples: ['clerk_idp_oauth_access_token'] }),
      ),
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^oat_[0-9A-Fa-f]{32}$/)),
        v.metadata({ examples: ['oat_0ef5a7a33d87ed87ee7954c845d80450'] }),
      ),
      client_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['client_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      ),
      subject: v.pipe(
        v.pipe(v.string(), v.regex(/^user_\w{27}$/)),
        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      ),
      scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
      aud: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The audiences of the access token. Omitted when no audience is set.'),
          v.metadata({ examples: [['https://api.example.com']] }),
        ),
      ),
      act: v.optional(
        v.pipe(
          v.object({
            iss: v.optional(v.string()),
            sub: v.string(),
            act: v.optional(v.object({ iss: v.optional(v.string()), sub: v.string() })),
          }),
          v.description(
            'The actor chain of an access token issued by an OAuth 2.0 Token Exchange (RFC 8693 section 4.1). Omitted for other access tokens.',
          ),
          v.metadata({
            examples: [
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
      ),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The default organization of the grant. Omitted when the grant has none.'),
        ),
      ),
      granted_orgs: v.optional(
        v.pipe(
          v.array(v.object({ id: v.pipe(v.string(), v.minCodePoints(1)), name: v.string() })),
          v.description(
            'The organizations the user granted in one consent, default first. Present only when two or more were granted.',
          ),
        ),
      ),
      revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      revocation_reason: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['Revoked by user'] }),
      ),
      expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      expiration: v.pipe(v.nullable(v.number()), v.metadata({ examples: [1716883200] })),
      created_at: v.pipe(v.number(), v.metadata({ examples: [1716883200] })),
      updated_at: v.pipe(v.number(), v.metadata({ examples: [1716883200] })),
    }),
    v.strictObject({
      active: v.pipe(
        v.literal(false),
        v.description('Indicates that a JWT access token is not active (expired)'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ]),
})

export const getSamlConnectionsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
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
    offset: v.pipe(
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
    query: v.optional(v.string()),
    order_by: v.optional(v.string()),
    organization_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: SAMLConnectionsSchema,
})

export const postSamlConnectionsHandler = defineHandler({
  json: v.union([v.any(), v.any()]),
  response: SAMLConnectionSchema,
})

export const getSamlConnectionsSamlConnectionIdHandler = defineHandler({
  param: v.object({ saml_connection_id: v.string() }),
  response: SAMLConnectionSchema,
})

export const deleteSamlConnectionsSamlConnectionIdHandler = defineHandler({
  param: v.object({ saml_connection_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchSamlConnectionsSamlConnectionIdHandler = defineHandler({
  param: v.object({ saml_connection_id: v.string() }),
  json: v.partial(
    v.strictObject({
      name: v.pipe(v.nullable(v.string()), v.description('The name of the new SAML Connection')),
      domain: v.pipe(
        v.nullable(v.string()),
        v.description('The domain to use for the new SAML Connection'),
        v.metadata({ deprecated: true }),
      ),
      domains: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('A list of the domains on use for the SAML connection'),
      ),
      idp_entity_id: v.pipe(
        v.nullable(v.string()),
        v.description('The Entity ID as provided by the IdP'),
      ),
      idp_sso_url: v.pipe(
        v.nullable(v.string()),
        v.description('The SSO URL as provided by the IdP'),
      ),
      idp_certificate: v.pipe(
        v.nullable(v.string()),
        v.description(
          "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
        ),
        v.metadata({ deprecated: true }),
      ),
      idp_certificates: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(5)),
        v.description(
          "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
        ),
      ),
      idp_metadata_url: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
        ),
      ),
      idp_metadata: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
        ),
      ),
      organization_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the organization to which users of this SAML Connection will be added',
        ),
      ),
      attribute_mapping: v.pipe(
        v.nullable(
          v.partial(
            v.strictObject({
              user_id: v.string(),
              email_address: v.string(),
              first_name: v.string(),
              last_name: v.string(),
            }),
          ),
        ),
        v.description(
          "Define the attribute name mapping between Identity Provider and Clerk's user properties",
        ),
      ),
      active: v.pipe(
        v.nullable(v.boolean()),
        v.description('Activate or de-activate the SAML Connection'),
      ),
      sync_user_attributes: v.pipe(
        v.nullable(v.boolean()),
        v.description("Controls whether to update the user's attributes in each sign-in"),
      ),
      allow_subdomains: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Allow users with an email address subdomain to use this connection in order to authenticate',
        ),
      ),
      allow_idp_initiated: v.pipe(
        v.nullable(v.boolean()),
        v.description('Enable or deactivate IdP-initiated flows'),
      ),
      disable_additional_identifications: v.pipe(
        v.nullable(v.boolean()),
        v.description('Enable or deactivate additional identifications'),
      ),
      allow_organization_account_linking: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether this connection supports account linking via organization membership',
        ),
      ),
      force_authn: v.pipe(v.boolean(), v.description('Enable or deactivate ForceAuthn')),
      login_hint: v.pipe(
        v.nullable(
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
        ),
        v.description('Configuration for the login_hint sent to the IdP on SSO sign-in'),
      ),
      consent_verified_domains_deletion: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
        ),
      ),
    }),
  ),
  response: SAMLConnectionSchema,
})

export const getEnterpriseConnectionsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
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
    offset: v.pipe(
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
    organization_id: v.optional(v.string()),
    active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: EnterpriseConnectionsSchema,
})

export const postEnterpriseConnectionsHandler = defineHandler({
  json: v.strictObject({
    name: v.pipe(v.string(), v.description('The display name of the connection')),
    provider: v.pipe(
      v.picklist([
        'saml_custom',
        'saml_okta',
        'saml_google',
        'saml_microsoft',
        'oidc_custom',
        'oidc_github_enterprise',
        'oidc_gitlab',
      ]),
      v.description(
        'The identity provider (e.g. saml_custom, oidc_custom, oidc_github_enterprise, oidc_gitlab)',
      ),
    ),
    domains: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description(
        'Domains associated with the enterprise connection (required; at least one). Values are normalized to lowercase. Each domain must be a valid fully qualified domain name.',
      ),
    ),
    organization_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Organization ID when the connection is linked to an organization'),
      ),
    ),
    allow_organization_account_linking: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether this connection supports account linking via organization membership',
        ),
      ),
    ),
    active: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether the enterprise connection is active. When true, IdP metadata must be provided via the `saml` object.',
        ),
      ),
    ),
    saml: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.strictObject({
              idp_entity_id: v.pipe(v.nullable(v.string()), v.description('IdP entity ID')),
              idp_sso_url: v.pipe(v.nullable(v.string()), v.description('IdP SSO URL')),
              idp_certificate: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                ),
                v.metadata({ deprecated: true }),
              ),
              idp_certificates: v.pipe(
                v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(5)),
                v.description(
                  "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                ),
              ),
              idp_metadata_url: v.pipe(
                v.nullable(v.string()),
                v.description('URL to IdP metadata'),
              ),
              idp_metadata: v.pipe(v.nullable(v.string()), v.description('Raw IdP metadata XML')),
              attribute_mapping: v.pipe(
                v.nullable(
                  v.partial(
                    v.strictObject({
                      user_id: v.nullable(v.string()),
                      email_address: v.nullable(v.string()),
                      first_name: v.nullable(v.string()),
                      last_name: v.nullable(v.string()),
                    }),
                  ),
                ),
                v.description('Attribute mapping for SAML attributes'),
              ),
              allow_subdomains: v.nullable(v.boolean()),
              allow_idp_initiated: v.nullable(v.boolean()),
              force_authn: v.nullable(v.boolean()),
              login_hint: v.pipe(
                v.nullable(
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
                ),
                v.description('Configuration for the login_hint sent to the IdP on SSO sign-in'),
              ),
            }),
          ),
        ),
        v.description(
          'SAML connection-specific properties. Only applied when the enterprise connection uses SAML (e.g. provider is saml_custom).\nUse this to set IdP configuration, attribute mapping, and other SAML-specific settings at creation time.',
        ),
      ),
    ),
    oidc: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.strictObject({
              client_id: v.pipe(v.nullable(v.string()), v.description('OIDC client ID')),
              client_secret: v.pipe(v.nullable(v.string()), v.description('OIDC client secret')),
              discovery_url: v.pipe(v.nullable(v.string()), v.description('OIDC discovery URL')),
              auth_url: v.pipe(v.nullable(v.string()), v.description('OIDC authorization URL')),
              token_url: v.pipe(v.nullable(v.string()), v.description('OIDC token URL')),
              user_info_url: v.pipe(v.nullable(v.string()), v.description('OIDC userinfo URL')),
              requires_pkce: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'Whether PKCE is required (must be true for public clients with no client secret)',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. provider is oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
        ),
      ),
    ),
    custom_attributes: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('Display name for the custom attribute'),
            ),
            key: v.pipe(
              v.pipe(v.string(), v.regex(/^[^_][A-Za-z0-9_-]*$/), v.minCodePoints(1)),
              v.description("Key used to store the attribute in the user's metadata"),
            ),
            sso_path: v.optional(
              v.pipe(
                v.string(),
                v.description('Path to extract the attribute value from SSO claims'),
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
                  'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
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
          "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
        ),
      ),
    ),
  }),
  response: EnterpriseConnectionSchema,
})

export const getEnterpriseConnectionsEnterpriseConnectionIdHandler = defineHandler({
  param: v.object({ enterprise_connection_id: v.string() }),
  response: EnterpriseConnectionSchema,
})

export const deleteEnterpriseConnectionsEnterpriseConnectionIdHandler = defineHandler({
  param: v.object({ enterprise_connection_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchEnterpriseConnectionsEnterpriseConnectionIdHandler = defineHandler({
  param: v.object({ enterprise_connection_id: v.string() }),
  json: v.partial(
    v.strictObject({
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The display name of the enterprise connection'),
      ),
      domains: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Domains associated with the enterprise connection. Values are normalized to lowercase.\nEmpty array means ignored (no change); non-empty array means set domains to the given list (replaces existing).',
        ),
      ),
      active: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether the enterprise connection is active. When set to true (enabling), any existing verified organization domains for the same domain(s) will be removed so the connection can be enabled.',
        ),
      ),
      sync_user_attributes: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether to sync user attributes on sign-in'),
      ),
      disable_additional_identifications: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether to disable additional identifications'),
      ),
      allow_organization_account_linking: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether this connection supports account linking via organization membership',
        ),
      ),
      organization_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Organization ID to link to this enterprise connection. Only linking is supported; sending this field sets or changes the linked organization. There is no way to unlink an organization once linked.',
        ),
      ),
      saml: v.pipe(
        v.nullable(
          v.partial(
            v.strictObject({
              name: v.pipe(
                v.nullable(v.string()),
                v.description('Display name of the SAML connection'),
              ),
              idp_entity_id: v.pipe(v.nullable(v.string()), v.description('IdP entity ID')),
              idp_sso_url: v.pipe(v.nullable(v.string()), v.description('IdP SSO URL')),
              idp_certificate: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                ),
                v.metadata({ deprecated: true }),
              ),
              idp_certificates: v.pipe(
                v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(5)),
                v.description(
                  "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                ),
              ),
              idp_metadata_url: v.pipe(
                v.nullable(v.string()),
                v.description('URL to IdP metadata'),
              ),
              idp_metadata: v.pipe(v.nullable(v.string()), v.description('Raw IdP metadata XML')),
              attribute_mapping: v.pipe(
                v.nullable(
                  v.partial(
                    v.strictObject({
                      user_id: v.nullable(v.string()),
                      email_address: v.nullable(v.string()),
                      first_name: v.nullable(v.string()),
                      last_name: v.nullable(v.string()),
                    }),
                  ),
                ),
                v.description('Attribute mapping for SAML attributes'),
              ),
              allow_subdomains: v.nullable(v.boolean()),
              allow_idp_initiated: v.nullable(v.boolean()),
              force_authn: v.nullable(v.boolean()),
              login_hint: v.pipe(
                v.nullable(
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
                ),
                v.description('Configuration for the login_hint sent to the IdP on SSO sign-in'),
              ),
            }),
          ),
        ),
        v.description(
          'SAML connection-specific properties. Only applied when the enterprise connection uses SAML.\nUse this to update IdP configuration, attribute mapping, and other SAML-specific settings.',
        ),
      ),
      oidc: v.pipe(
        v.nullable(
          v.partial(
            v.strictObject({
              client_id: v.pipe(v.nullable(v.string()), v.description('OIDC client ID')),
              client_secret: v.pipe(v.nullable(v.string()), v.description('OIDC client secret')),
              discovery_url: v.pipe(v.nullable(v.string()), v.description('OIDC discovery URL')),
              auth_url: v.pipe(v.nullable(v.string()), v.description('OIDC authorization URL')),
              token_url: v.pipe(v.nullable(v.string()), v.description('OIDC token URL')),
              user_info_url: v.pipe(v.nullable(v.string()), v.description('OIDC userinfo URL')),
              requires_pkce: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'Whether PKCE is required (must be true for public clients with no client secret)',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
        ),
      ),
      custom_attributes: v.pipe(
        v.nullable(
          v.array(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('Display name for the custom attribute'),
              ),
              key: v.pipe(
                v.pipe(v.string(), v.regex(/^[^_][A-Za-z0-9_-]*$/), v.minCodePoints(1)),
                v.description("Key used to store the attribute in the user's metadata"),
              ),
              sso_path: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Path to extract the attribute value from SSO claims'),
                ),
              ),
              scim_path: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'GJSON path to extract the attribute value from SCIM user resources',
                  ),
                ),
              ),
              directory_path: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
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
        ),
        v.description(
          "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
        ),
      ),
    }),
  ),
  response: EnterpriseConnectionSchema,
})

export const getEnterpriseConnectionsEnterpriseConnectionIdTestRunsHandler = defineHandler({
  param: v.object({ enterprise_connection_id: v.string() }),
  query: v.object({
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['pending', 'success', 'failed'])),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: EnterpriseConnectionTestRunsSchema,
})

export const postEnterpriseConnectionsEnterpriseConnectionIdTestRunsHandler = defineHandler({
  param: v.object({ enterprise_connection_id: v.string() }),
  response: EnterpriseConnectionTestRunResponseSchema,
})

export const postTestingTokensHandler = defineHandler({ response: TestingTokenSchema })

export const getOrganizationMembershipsHandler = defineHandler({
  query: v.object({
    order_by: v.optional(v.string()),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: OrganizationMembershipsSchema,
})

export const getWaitlistEntriesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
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
    offset: v.pipe(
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
    query: v.optional(v.string()),
    status: v.optional(v.picklist(['pending', 'invited', 'completed', 'rejected'])),
    order_by: v.optional(v.string(), '-created_at'),
  }),
  response: v.object({
    data: v.array(WaitlistEntrySchema),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of waitlist entries'),
    ),
  }),
})

export const postWaitlistEntriesHandler = defineHandler({
  json: v.object({
    email_address: v.pipe(v.string(), v.description('The email address to add to the waitlist')),
    notify: v.pipe(
      v.optional(v.nullable(v.boolean()), true),
      v.description(
        'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
      ),
    ),
  }),
  response: WaitlistEntrySchema,
})

export const deleteWaitlistEntriesWaitlistEntryIdHandler = defineHandler({
  param: v.object({ waitlist_entry_id: v.string() }),
  response: DeletedObjectSchema,
})

export const postWaitlistEntriesWaitlistEntryIdInviteHandler = defineHandler({
  param: v.object({ waitlist_entry_id: v.string() }),
  json: v.object({
    ignore_existing: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.description(
        "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
      ),
    ),
  }),
  response: WaitlistEntrySchema,
})

export const postWaitlistEntriesWaitlistEntryIdRejectHandler = defineHandler({
  param: v.object({ waitlist_entry_id: v.string() }),
  response: WaitlistEntrySchema,
})

export const getCommercePlansHandler = defineHandler({
  query: v.object({
    paginated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
    payer_type: v.optional(v.picklist(['user', 'org'])),
  }),
  response: PaginatedCommercePlanResponseSchema,
})

export const getCommerceSubscriptionItemsHandler = defineHandler({
  query: v.object({
    paginated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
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
    offset: v.pipe(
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
    status: v.optional(v.picklist(['active', 'ended', 'past_due', 'upcoming', 'free_trial'])),
    payer_type: v.optional(v.picklist(['user', 'org'])),
    plan_id: v.optional(v.string()),
    include_free: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    query: v.optional(v.string()),
    user_id: v.optional(v.string()),
    organization_id: v.optional(v.string()),
  }),
  response: PaginatedCommerceSubscriptionItemResponseSchema,
})

export const deleteCommerceSubscriptionItemsSubscriptionItemIdHandler = defineHandler({
  param: v.object({ subscription_item_id: v.string() }),
  query: v.object({
    end_now: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: CommerceSubscriptionItemSchema,
})

export const postBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrialHandler = defineHandler({
  param: v.object({ subscription_item_id: v.string() }),
  json: ExtendFreeTrialRequestSchema,
  response: CommerceSubscriptionItemSchema,
})

export const postBillingSubscriptionItemsSubscriptionItemIdPriceTransitionHandler = defineHandler({
  param: v.object({ subscription_item_id: v.string() }),
  json: PriceTransitionRequestSchema,
  response: CommercePriceTransitionResponseSchema,
})

export const postBillingSubscriptionItemsSubscriptionItemIdDiscountsHandler = defineHandler({
  param: v.object({ subscription_item_id: v.string() }),
  json: ApplyCommerceDiscountRequestSchema,
  response: CommerceDiscountRedemptionResponseSchema,
})

export const deleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountIdHandler =
  defineHandler({
    param: v.object({ subscription_item_id: v.string(), discount_id: v.string() }),
    response: CommerceDiscountRedemptionResponseSchema,
  })

export const getOrganizationPermissionsHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    order_by: v.optional(v.string()),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: PermissionsSchema,
})

export const postOrganizationPermissionsHandler = defineHandler({
  json: v.object({
    name: v.pipe(v.string(), v.description('The name of the permission.')),
    key: v.pipe(
      v.string(),
      v.description(
        'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('A description of the permission.'))),
  }),
  response: PermissionSchema,
})

export const getOrganizationPermissionsPermissionIdHandler = defineHandler({
  param: v.object({ permission_id: v.string() }),
  response: PermissionSchema,
})

export const deleteOrganizationPermissionsPermissionIdHandler = defineHandler({
  param: v.object({ permission_id: v.string() }),
  response: DeletedObjectSchema,
})

export const patchOrganizationPermissionsPermissionIdHandler = defineHandler({
  param: v.object({ permission_id: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the permission.')),
      key: v.pipe(
        v.string(),
        v.description(
          'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
        ),
      ),
      description: v.pipe(v.string(), v.description('A description of the permission.')),
    }),
  ),
  response: PermissionSchema,
})

export const getRoleSetsHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    order_by: v.optional(v.string(), '-created_at'),
    limit: v.pipe(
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
    offset: v.pipe(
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
  }),
  response: RoleSetsSchema,
})

export const postRoleSetsHandler = defineHandler({
  json: v.strictObject({
    name: v.pipe(v.string(), v.description('The name of the new role set')),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
        ),
      ),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Optional description for the role set')),
    ),
    default_role_key: v.pipe(
      v.string(),
      v.description(
        'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
      ),
    ),
    creator_role_key: v.pipe(
      v.string(),
      v.description(
        'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
      ),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['initial', 'custom']),
        v.description(
          'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
        ),
      ),
    ),
    roles: v.pipe(
      v.array(v.string()),
      v.description(
        'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
      ),
    ),
  }),
  response: RoleSetSchema,
})

export const getRoleSetsRoleSetKeyOrIdHandler = defineHandler({
  param: v.object({ role_set_key_or_id: v.string() }),
  response: RoleSetSchema,
})

export const patchRoleSetsRoleSetKeyOrIdHandler = defineHandler({
  param: v.object({ role_set_key_or_id: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.nullable(v.string()), v.description('The new name for the role set')),
      key: v.pipe(
        v.nullable(v.string()),
        v.description(
          "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
        ),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('Optional description for the role set'),
      ),
      type: v.pipe(
        v.nullable(v.literal('initial')),
        v.description(
          'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
        ),
      ),
      default_role_key: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
        ),
      ),
      creator_role_key: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
        ),
      ),
    }),
  ),
  response: RoleSetSchema,
})

export const postRoleSetsRoleSetKeyOrIdReplaceHandler = defineHandler({
  param: v.object({ role_set_key_or_id: v.string() }),
  json: v.object({
    dest_role_set_key: v.pipe(v.string(), v.description('The key of the destination role set')),
    reassignment_mappings: v.optional(
      v.pipe(
        ReassignmentMappingsSchema,
        v.description(
          'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
        ),
      ),
    ),
  }),
  response: DeletedObjectSchema,
})

export const postRoleSetsRoleSetKeyOrIdRolesHandler = defineHandler({
  param: v.object({ role_set_key_or_id: v.string() }),
  json: v.object({
    role_keys: v.pipe(
      v.array(v.string()),
      v.description(
        'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
      ),
    ),
    default_role_key: v.optional(
      v.pipe(
        v.string(),
        v.description('Optionally update the default role to one of the newly added roles.'),
      ),
    ),
    creator_role_key: v.optional(
      v.pipe(
        v.string(),
        v.description('Optionally update the creator role to one of the newly added roles.'),
      ),
    ),
  }),
  response: RoleSetSchema,
})

export const postRoleSetsRoleSetKeyOrIdRolesReplaceHandler = defineHandler({
  param: v.object({ role_set_key_or_id: v.string() }),
  json: v.object({
    role_key: v.pipe(v.string(), v.description('The key of the role to remove from the role set')),
    to_role_key: v.pipe(v.string(), v.description('The key of the role to reassign members to')),
  }),
  response: RoleSetSchema,
})

export const getLogsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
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
    starting_after: v.optional(v.string()),
    ending_before: v.optional(v.string()),
    subject: v.optional(v.string()),
    actor: v.optional(v.string()),
    user_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user_2abcDEF'] }))),
    identifier: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ana@example.com'] }))),
    trace_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
        v.metadata({ examples: ['1234567890abcdef1234567890abcdef'] }),
      ),
    ),
    type: v.optional(v.string()),
    client_id: v.optional(v.string()),
    session_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['sess_2abcDEF'] }))),
    impersonator_user_id: v.optional(v.string()),
    ip_address: v.optional(v.string()),
    payload_filter: v.optional(v.record(v.string(), v.string())),
    payload_fields: v.optional(v.string()),
    filter_match: v.optional(v.picklist(['all', 'any']), 'all'),
    event_time_after: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1705315800000] }),
      ),
    ),
    event_time_before: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1705319400000] }),
      ),
    ),
    end_user_facing_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    view: v.optional(v.picklist(['flat', 'grouped']), 'grouped'),
    group_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.object({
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
})

export const getLogsSchemasHandler = defineHandler({
  query: v.object({ type: v.pipe(v.string(), v.metadata({ examples: ['sign_in.*'] })) }),
  response: LogSchemaSchema,
})

export const getLogsTypesHandler = defineHandler({ response: LogSchemaListSchema })

export const getLogsGroupsGroupIdEventsHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  query: v.object({
    started_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.pipe(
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
    starting_after: v.optional(v.string()),
  }),
  response: v.object({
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
})

export const getLogsEventTimeAndIdHandler = defineHandler({
  param: v.object({
    event_time_and_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'] }),
    ),
  }),
  response: LogWithPayloadSchema,
})

export const postAdminPortalLinkTokensHandler = defineHandler({
  json: v.strictObject({
    organization_id: v.optional(v.pipe(v.string(), v.regex(/^org_\w{27}$/))),
    it_contact_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    scopes: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
    seconds_until_expiration: v.optional(
      v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(86400)),
      3600,
    ),
  }),
  response: v.strictObject({
    object: v.literal('admin_portal_link_token'),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^aplt_[0-9A-Fa-f]{32}$/)),
      v.metadata({ examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'] }),
    ),
    admin_portal_link_id: v.pipe(
      v.pipe(v.string(), v.regex(/^apl_\w{27}$/)),
      v.description('The origin-level admin_portal_link this token was issued for.'),
      v.metadata({ examples: ['apl_3beecc9c60adb5f9b850e91a8d2'] }),
    ),
    instance_id: v.pipe(
      v.pipe(v.string(), v.regex(/^ins_\w{27}$/)),
      v.metadata({ examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    organization_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^org_\w{27}$/))),
      v.description('Optional. Present only when the link is scoped to an existing org.'),
      v.metadata({ examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    it_contact_id: v.pipe(
      v.nullable(v.string()),
      v.description('Optional opaque reference to the IT contact associated with this link.'),
      v.metadata({ examples: ['usr_abc123'] }),
    ),
    scopes: v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Caller-provided scopes for this token.'),
      v.metadata({ examples: [['admin_portal:read']] }),
    ),
    token: v.pipe(
      v.string(),
      v.description(
        'The single-use admin portal link token. Returned only on creation. URL-borne; treat as a secret.',
      ),
      v.metadata({ examples: ['aplt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
    ),
    revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    revocation_reason: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['Revoked by user'] }),
    ),
    expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    expiration: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the token will expire, in milliseconds.'),
      v.metadata({ examples: [1716883200000] }),
    ),
    created_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the token was created, in milliseconds.'),
      v.metadata({ examples: [1716883200000] }),
    ),
    updated_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the token was last updated, in milliseconds.'),
      v.metadata({ examples: [1716883200000] }),
    ),
  }),
})

export const postAdminPortalLinkTokensAdminPortalLinkTokenIDRevokeHandler = defineHandler({
  param: v.object({
    adminPortalLinkTokenID: v.pipe(v.string(), v.regex(/^aplt_[0-9A-Fa-f]{32}$/)),
  }),
  json: v.partial(v.strictObject({ revocation_reason: v.nullable(v.string()) })),
  response: v.strictObject({
    object: v.literal('admin_portal_link_token'),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^aplt_[0-9A-Fa-f]{32}$/)),
      v.metadata({ examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'] }),
    ),
    admin_portal_link_id: v.pipe(
      v.pipe(v.string(), v.regex(/^apl_\w{27}$/)),
      v.description('The origin-level admin_portal_link this token was issued for.'),
      v.metadata({ examples: ['apl_3beecc9c60adb5f9b850e91a8d2'] }),
    ),
    instance_id: v.pipe(
      v.pipe(v.string(), v.regex(/^ins_\w{27}$/)),
      v.metadata({ examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    organization_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^org_\w{27}$/))),
      v.description('Optional. Present only when the link is scoped to an existing org.'),
      v.metadata({ examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    it_contact_id: v.pipe(
      v.nullable(v.string()),
      v.description('Optional opaque reference to the IT contact associated with this link.'),
      v.metadata({ examples: ['usr_abc123'] }),
    ),
    scopes: v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Caller-provided scopes for this token.'),
      v.metadata({ examples: [['admin_portal:read']] }),
    ),
    revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    revocation_reason: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['Revoked by user'] }),
    ),
    expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    expiration: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the token will expire, in milliseconds.'),
      v.metadata({ examples: [1716883200000] }),
    ),
    created_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the token was created, in milliseconds.'),
      v.metadata({ examples: [1716883200000] }),
    ),
    updated_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the token was last updated, in milliseconds.'),
      v.metadata({ examples: [1716883200000] }),
    ),
  }),
})

export const getApiKeysHandler = defineHandler({
  query: v.object({
    type: v.optional(v.pipe(v.string(), v.minCodePoints(3)), 'api_key'),
    subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
    include_invalid: v.optional(v.picklist(['true', 'false']), 'false'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
            ),
          ),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    query: v.optional(v.string()),
  }),
  response: v.object({
    data: v.array(
      v.strictObject({
        object: v.literal('api_key'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
        ),
        type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
          v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.metadata({ examples: ['This is my API Key'] }),
          ),
        ),
        claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
        scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the API key will expire, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        created_by: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
          v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the API key was last used, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the API key was created, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the API key was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
      }),
    ),
    total_count: v.number(),
  }),
})

export const postApiKeysHandler = defineHandler({
  json: v.strictObject({
    type: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(25)), 'api_key'),
    name: v.pipe(v.string(), v.regex(/^(\S(.*\S)?)?$/), v.minCodePoints(3)),
    description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
    subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
    claims: v.optional(v.nullable(v.any())),
    scopes: v.optional(v.array(v.string()), []),
    created_by: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/)))),
    seconds_until_expiration: v.optional(
      v.nullable(v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647))),
    ),
  }),
  response: v.strictObject({
    object: v.literal('api_key'),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
      v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
    ),
    type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
    subject: v.pipe(
      v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
      v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.metadata({ examples: ['This is my API Key'] }),
      ),
    ),
    claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
    scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
    secret: v.pipe(v.string(), v.metadata({ examples: ['ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] })),
    revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    revocation_reason: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['Revoked by user'] }),
    ),
    expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    expiration: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the API key will expire, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    created_by: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
      v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    last_used_at: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the API key was last used, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    created_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the API key was created, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    updated_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the API key was last updated, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
  }),
})

export const getApiKeysApiKeyIDHandler = defineHandler({
  param: v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
  response: v.strictObject({
    object: v.literal('api_key'),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
      v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
    ),
    type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
    subject: v.pipe(
      v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
      v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.metadata({ examples: ['This is my API Key'] }),
      ),
    ),
    claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
    scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
    revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    revocation_reason: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['Revoked by user'] }),
    ),
    expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    expiration: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the API key will expire, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    created_by: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
      v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    last_used_at: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the API key was last used, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    created_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the API key was created, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    updated_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the API key was last updated, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
  }),
})

export const deleteApiKeysApiKeyIDHandler = defineHandler({
  param: v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
  response: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] })),
    object: v.literal('api_key'),
    deleted: v.literal(true),
  }),
})

export const patchApiKeysApiKeyIDHandler = defineHandler({
  param: v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
  json: v.partial(
    v.strictObject({
      claims: v.nullable(v.any()),
      scopes: v.array(v.string()),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
      seconds_until_expiration: v.nullable(
        v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647)),
      ),
    }),
  ),
  response: v.strictObject({
    object: v.literal('api_key'),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
      v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
    ),
    type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
    subject: v.pipe(
      v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
      v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.metadata({ examples: ['This is my API Key'] }),
      ),
    ),
    claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
    scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
    revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    revocation_reason: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['Revoked by user'] }),
    ),
    expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    expiration: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the API key will expire, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    created_by: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
      v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    last_used_at: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the API key was last used, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    created_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the API key was created, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    updated_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the API key was last updated, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
  }),
})

export const getApiKeysApiKeyIDSecretHandler = defineHandler({
  param: v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
  response: v.object({ secret: v.string() }),
})

export const postApiKeysApiKeyIDRevokeHandler = defineHandler({
  param: v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
  json: v.partial(v.strictObject({ revocation_reason: v.nullable(v.string()) })),
  response: v.strictObject({
    object: v.literal('api_key'),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
      v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
    ),
    type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
    subject: v.pipe(
      v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
      v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.metadata({ examples: ['This is my API Key'] }),
      ),
    ),
    claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
    scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
    revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    revocation_reason: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['Revoked by user'] }),
    ),
    expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    expiration: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the API key will expire, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    created_by: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
      v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    last_used_at: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the API key was last used, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    created_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the API key was created, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    updated_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the API key was last updated, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
  }),
})

export const postApiKeysVerifyHandler = defineHandler({
  json: v.strictObject({ secret: v.string() }),
  response: v.strictObject({
    object: v.literal('api_key'),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
      v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
    ),
    type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
    subject: v.pipe(
      v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
      v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.metadata({ examples: ['This is my API Key'] }),
      ),
    ),
    claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
    scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
    revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    revocation_reason: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['Revoked by user'] }),
    ),
    expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    expiration: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the API key will expire, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    created_by: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
      v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    last_used_at: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the API key was last used, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    created_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the API key was created, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
    updated_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the API key was last updated, in milliseconds'),
      v.metadata({ examples: [1716883200] }),
    ),
  }),
})

export const getM2mTokensHandler = defineHandler({
  query: v.object({
    subject: v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
    revoked: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      'false',
    ),
    expired: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
            ),
          ),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.strictObject({
    m2m_tokens: v.array(
      v.strictObject({
        object: v.literal('machine_to_machine_token'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
        ),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
          v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        claims: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
          ),
        ),
        scopes: v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
          v.metadata({
            examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
          }),
        ),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token will expire, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token was last used, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was created, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
      }),
    ),
    total_count: v.number(),
  }),
})

export const postM2mTokensHandler = defineHandler({
  json: v.strictObject({
    token_format: v.optional(v.picklist(['opaque', 'jwt']), 'opaque'),
    seconds_until_expiration: v.optional(
      v.nullable(v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647))),
    ),
    claims: v.optional(v.nullable(v.any())),
    min_remaining_ttl_seconds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
        ),
        v.metadata({ examples: [240] }),
      ),
    ),
  }),
  response: v.strictObject({
    object: v.literal('machine_to_machine_token'),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
      v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
    ),
    subject: v.pipe(
      v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
      v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    claims: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
      ),
    ),
    scopes: v.pipe(
      v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
      v.metadata({
        examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
      }),
    ),
    token: v.pipe(v.string(), v.metadata({ examples: ['mt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] })),
    revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    revocation_reason: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['Revoked by user'] }),
    ),
    expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    expiration: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the token will expire, in milliseconds'),
      v.metadata({ examples: [1716883200000] }),
    ),
    last_used_at: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the token was last used, in milliseconds'),
      v.metadata({ examples: [1716883200000] }),
    ),
    created_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the token was created, in milliseconds'),
      v.metadata({ examples: [1716883200000] }),
    ),
    updated_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the token was last updated, in milliseconds'),
      v.metadata({ examples: [1716883200000] }),
    ),
  }),
})

export const postM2mTokensM2mTokenIdRevokeHandler = defineHandler({
  param: v.object({ m2m_token_id: v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)) }),
  json: v.partial(v.strictObject({ revocation_reason: v.nullable(v.string()) })),
  response: v.strictObject({
    object: v.literal('machine_to_machine_token'),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
      v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
    ),
    subject: v.pipe(
      v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
      v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    claims: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
      ),
    ),
    scopes: v.pipe(
      v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
      v.metadata({
        examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
      }),
    ),
    revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    revocation_reason: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['Revoked by user'] }),
    ),
    expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    expiration: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the token will expire, in milliseconds'),
      v.metadata({ examples: [1716883200000] }),
    ),
    last_used_at: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the token was last used, in milliseconds'),
      v.metadata({ examples: [1716883200000] }),
    ),
    created_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the token was created, in milliseconds'),
      v.metadata({ examples: [1716883200000] }),
    ),
    updated_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the token was last updated, in milliseconds'),
      v.metadata({ examples: [1716883200000] }),
    ),
  }),
})

export const postM2mTokensVerifyHandler = defineHandler({
  json: v.strictObject({ token: v.string() }),
  response: v.strictObject({
    object: v.literal('machine_to_machine_token'),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
      v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
    ),
    subject: v.pipe(
      v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
      v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    ),
    claims: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
      ),
    ),
    scopes: v.pipe(
      v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
      v.metadata({
        examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
      }),
    ),
    revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    revocation_reason: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['Revoked by user'] }),
    ),
    expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    expiration: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the token will expire, in milliseconds'),
      v.metadata({ examples: [1716883200000] }),
    ),
    last_used_at: v.pipe(
      v.nullable(v.number()),
      v.description('The timestamp for when the token was last used, in milliseconds'),
      v.metadata({ examples: [1716883200000] }),
    ),
    created_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the token was created, in milliseconds'),
      v.metadata({ examples: [1716883200000] }),
    ),
    updated_at: v.pipe(
      v.number(),
      v.description('The timestamp for when the token was last updated, in milliseconds'),
      v.metadata({ examples: [1716883200000] }),
    ),
  }),
})
