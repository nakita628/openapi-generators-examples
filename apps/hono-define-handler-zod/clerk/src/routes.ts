import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const JWKSEd25519PublicKeySchema = z.object({
  kid: z.string(),
  alg: z.string(),
  use: z.string(),
  kty: z.literal('OKP'),
  crv: z.literal('Ed25519'),
  x: z.string(),
  x5c: z.array(z.string()).exactOptional(),
  x5t: z.string().exactOptional(),
  'x5t#S256': z.string().exactOptional(),
  x5u: z.string().exactOptional(),
})

export type JWKSEd25519PublicKey = z.infer<typeof JWKSEd25519PublicKeySchema>

export const JWKSEcdsaPublicKeySchema = z.object({
  kid: z.string(),
  alg: z.string(),
  use: z.string(),
  kty: z.literal('EC'),
  crv: z.string(),
  x: z.string(),
  y: z.string(),
  x5c: z.array(z.string()).exactOptional(),
  x5t: z.string().exactOptional(),
  'x5t#S256': z.string().exactOptional(),
  x5u: z.string().exactOptional(),
})

export type JWKSEcdsaPublicKey = z.infer<typeof JWKSEcdsaPublicKeySchema>

export const JWKSRsaPublicKeySchema = z.object({
  kid: z.string(),
  alg: z.string(),
  use: z.string(),
  kty: z.literal('RSA'),
  n: z.string(),
  e: z.string(),
  x5c: z.array(z.string()).exactOptional(),
  x5t: z.string().exactOptional(),
  'x5t#S256': z.string().exactOptional(),
  x5u: z.string().exactOptional(),
})

export type JWKSRsaPublicKey = z.infer<typeof JWKSRsaPublicKeySchema>

export const JWKSEd25519PrivateKeySchema = z.object({
  kid: z.string(),
  alg: z.string(),
  use: z.string(),
  kty: z.literal('OKP'),
  crv: z.literal('Ed25519'),
  x: z.string(),
  d: z.string(),
  x5c: z.array(z.string()).exactOptional(),
  x5t: z.string().exactOptional(),
  'x5t#S256': z.string().exactOptional(),
  x5u: z.string().exactOptional(),
})

export type JWKSEd25519PrivateKey = z.infer<typeof JWKSEd25519PrivateKeySchema>

export const JWKSEcdsaPrivateKeySchema = z.object({
  kid: z.string(),
  alg: z.string(),
  use: z.string(),
  kty: z.literal('EC'),
  crv: z.string(),
  x: z.string(),
  y: z.string(),
  d: z.string(),
  x5c: z.array(z.string()).exactOptional(),
  x5t: z.string().exactOptional(),
  'x5t#S256': z.string().exactOptional(),
  x5u: z.string().exactOptional(),
})

export type JWKSEcdsaPrivateKey = z.infer<typeof JWKSEcdsaPrivateKeySchema>

export const JWKSRsaPrivateKeySchema = z
  .looseObject({
    kid: z.string(),
    alg: z.string(),
    use: z.string(),
    kty: z.literal('RSA'),
    n: z.string(),
    e: z.string(),
    d: z.string(),
    p: z.string(),
    q: z.string(),
    dp: z.string().exactOptional(),
    dq: z.string().exactOptional(),
    qi: z.string().exactOptional(),
    x5c: z.array(z.string()).exactOptional(),
    x5t: z.string().exactOptional(),
    'x5t#S256': z.string().exactOptional(),
    x5u: z.string().exactOptional(),
  })
  .refine((val) => ['crv'].every((key) => key in val))

export type JWKSRsaPrivateKey = z.infer<typeof JWKSRsaPrivateKeySchema>

export const JWKSSymmetricKeySchema = z.object({
  kid: z.string(),
  alg: z.string(),
  use: z.string(),
  kty: z.literal('oct'),
  k: z.string(),
  x5c: z.array(z.string()).exactOptional(),
  x5t: z.string().exactOptional(),
  'x5t#S256': z.string().exactOptional(),
  x5u: z.string().exactOptional(),
})

export type JWKSSymmetricKey = z.infer<typeof JWKSSymmetricKeySchema>

export const JWKSSchema = z.strictObject({
  keys: z
    .array(
      z.xor([
        JWKSEd25519PublicKeySchema,
        JWKSEcdsaPublicKeySchema,
        JWKSRsaPublicKeySchema,
        JWKSEd25519PrivateKeySchema,
        JWKSEcdsaPrivateKeySchema,
        JWKSRsaPrivateKeySchema,
        JWKSSymmetricKeySchema,
      ]),
    )
    .exactOptional(),
})

export type JWKS = z.infer<typeof JWKSSchema>

export const SessionActivityResponseSchema = z
  .object({
    object: z.string(),
    id: z.string(),
    device_type: z.string().exactOptional(),
    is_mobile: z.boolean(),
    browser_name: z.string().exactOptional(),
    browser_version: z.string().exactOptional(),
    ip_address: z.string().exactOptional(),
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
  })
  .nullable()

export type SessionActivityResponse = z.infer<typeof SessionActivityResponseSchema>

export const SessionTaskSchema = z.object({ key: z.string() })

export type SessionTask = z.infer<typeof SessionTaskSchema>

export const SessionSchema = z.strictObject({
  object: z
    .literal('session')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  id: z.string(),
  user_id: z.string(),
  client_id: z.string(),
  actor: z.object({}).nullable().exactOptional(),
  status: z.enum([
    'active',
    'revoked',
    'ended',
    'expired',
    'removed',
    'abandoned',
    'replaced',
    'pending',
  ]),
  last_active_organization_id: z.string().nullable().exactOptional(),
  last_active_at: z.int(),
  latest_activity: SessionActivityResponseSchema.exactOptional(),
  expire_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp in milliseconds of expiration.\n' }),
  abandon_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp in milliseconds of abandonment.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  tasks: z.array(SessionTaskSchema).nullable().exactOptional(),
})

export type Session = z.infer<typeof SessionSchema>

export const ClientSchema = z.strictObject({
  object: z
    .literal('client')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  id: z.string().meta({ description: 'String representing the identifier of the session.\n' }),
  revoked_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp in milliseconds when this client was revoked.' })
    .exactOptional(),
  session_ids: z.array(z.string()),
  sessions: z.array(SessionSchema),
  sign_in_id: z.string().nullable(),
  sign_up_id: z.string().nullable(),
  last_active_session_id: z.string().nullable().meta({ description: 'Last active session_id.\n' }),
  last_authentication_strategy: z
    .string()
    .nullable()
    .meta({
      description:
        'The authentication strategy that was last used to authenticate the user on this client.\n',
    }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
})

export type Client = z.infer<typeof ClientSchema>

export const ClerkErrorSchema = z.object({
  message: z.string(),
  long_message: z.string(),
  code: z.string(),
  meta: z.any().exactOptional(),
})

export type ClerkError = z.infer<typeof ClerkErrorSchema>

export const ClerkErrorsSchema = z.object({
  errors: z.array(ClerkErrorSchema),
  meta: z.any().exactOptional(),
  clerk_trace_id: z.string().exactOptional(),
})

export type ClerkErrors = z.infer<typeof ClerkErrorsSchema>

export const Session2Schema = z.strictObject({
  object: z
    .literal('session')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  id: z.string(),
  user_id: z.string(),
  client_id: z.string(),
  actor: z.object({}).nullable().exactOptional(),
  status: z.enum(['active', 'revoked', 'ended', 'expired', 'removed', 'abandoned', 'replaced']),
  last_active_organization_id: z.string().nullable().exactOptional(),
  last_active_at: z.int(),
  latest_activity: SessionActivityResponseSchema.exactOptional(),
  expire_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp in milliseconds of expiration.\n' }),
  abandon_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp in milliseconds of abandonment.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
})

export type Session2 = z.infer<typeof Session2Schema>

export const Client2Schema = z.strictObject({
  object: z
    .literal('client')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  id: z.string().meta({ description: 'String representing the identifier of the session.\n' }),
  revoked_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp in milliseconds when this client was revoked.' })
    .exactOptional(),
  session_ids: z.array(z.string()),
  sessions: z.array(Session2Schema),
  sign_in_id: z.string().nullable(),
  sign_up_id: z.string().nullable(),
  last_active_session_id: z.string().nullable().meta({ description: 'Last active session_id.\n' }),
  last_authentication_strategy: z
    .string()
    .nullable()
    .meta({
      description:
        'The authentication strategy that was last used to authenticate the user on this client.\n',
    }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
})

export type Client2 = z.infer<typeof Client2Schema>

export const VerificationOtpSchema = z.strictObject({
  object: z.literal('verification_otp').exactOptional(),
  status: z.enum(['unverified', 'verified', 'failed', 'expired']),
  strategy: z.enum(['phone_code', 'email_code', 'reset_password_email_code']),
  attempts: z.int().nullable(),
  expire_at: z.int().nullable(),
  channel: z
    .string()
    .nullable()
    .meta({ description: 'The delivery channel of the code (phone codes only).' })
    .exactOptional(),
  verified_at_client: z.string().nullable().exactOptional(),
})

export type VerificationOtp = z.infer<typeof VerificationOtpSchema>

export const VerificationAdminSchema = z.strictObject({
  object: z.literal('verification_admin').exactOptional(),
  status: z.literal('verified'),
  strategy: z.literal('admin'),
  attempts: z.int().nullable(),
  expire_at: z.int().nullable(),
  verified_at_client: z.string().nullable().exactOptional(),
})

export type VerificationAdmin = z.infer<typeof VerificationAdminSchema>

export const VerificationFromOauthSchema = z.strictObject({
  object: z.literal('verification_from_oauth').exactOptional(),
  status: z.enum(['unverified', 'verified']),
  strategy: z.string().regex(/^from_oauth_(?:(?:token_)|(?:custom_))?[a-z]+$/),
  error: z.xor([ClerkErrorSchema]).nullable().exactOptional(),
  expire_at: z.int().nullable(),
  attempts: z.int().nullable(),
  verified_at_client: z.string().nullable().exactOptional(),
})

export type VerificationFromOauth = z.infer<typeof VerificationFromOauthSchema>

export const VerificationTicketSchema = z.strictObject({
  object: z.literal('verification_ticket').exactOptional(),
  status: z.enum(['unverified', 'verified', 'expired']),
  strategy: z.literal('ticket'),
  attempts: z.int().nullable(),
  expire_at: z.int().nullable(),
  verified_at_client: z.string().nullable().exactOptional(),
})

export type VerificationTicket = z.infer<typeof VerificationTicketSchema>

export const VerificationSamlSchema = z.strictObject({
  object: z.literal('verification_saml').exactOptional(),
  status: z.enum(['unverified', 'verified', 'failed', 'expired', 'transferable']),
  strategy: z.literal('saml'),
  external_verification_redirect_url: z.string().nullable().exactOptional(),
  error: z.xor([ClerkErrorSchema]).nullable().exactOptional(),
  expire_at: z.int().nullable().exactOptional(),
  attempts: z.int().nullable(),
  verified_at_client: z.string().nullable().exactOptional(),
})

export type VerificationSaml = z.infer<typeof VerificationSamlSchema>

export const VerificationEmailLinkSchema = z.strictObject({
  object: z.literal('verification_email_link').exactOptional(),
  status: z.enum(['unverified', 'verified', 'failed', 'expired']),
  strategy: z.literal('email_link'),
  attempts: z.int().nullable(),
  expire_at: z.int().nullable(),
  verified_at_client: z.string().nullable().exactOptional(),
})

export type VerificationEmailLink = z.infer<typeof VerificationEmailLinkSchema>

export const VerificationScimSchema = z.strictObject({
  object: z.literal('verification_scim').exactOptional(),
  status: z.literal('verified'),
  strategy: z.literal('scim'),
  attempts: z.int().nullable(),
  expire_at: z.int().nullable(),
})

export type VerificationScim = z.infer<typeof VerificationScimSchema>

export const IdentificationLinkSchema = z.strictObject({
  type: z.string().regex(/^oauth_[a-z]+$/),
  id: z.string(),
})

export type IdentificationLink = z.infer<typeof IdentificationLinkSchema>

export const EmailAddressSchema = z.strictObject({
  id: z.string().exactOptional(),
  object: z
    .literal('email_address')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  email_address: z.string(),
  reserved: z.boolean(),
  verification: z
    .xor([
      z.intersection(VerificationOtpSchema, z.object({ object: z.literal('verification_otp') })),
      z.intersection(
        VerificationAdminSchema,
        z.object({ object: z.literal('verification_admin') }),
      ),
      z.intersection(
        VerificationFromOauthSchema,
        z.object({ object: z.literal('verification_from_oauth') }),
      ),
      z.intersection(
        VerificationTicketSchema,
        z.object({ object: z.literal('verification_ticket') }),
      ),
      z.intersection(VerificationSamlSchema, z.object({ object: z.literal('verification_saml') })),
      z.intersection(
        VerificationEmailLinkSchema,
        z.object({ object: z.literal('verification_email_link') }),
      ),
      z.intersection(VerificationScimSchema, z.object({ object: z.literal('verification_scim') })),
    ])
    .nullable(),
  linked_to: z.array(IdentificationLinkSchema),
  matches_sso_connection: z
    .boolean()
    .meta({
      description:
        'Indicates whether this email address domain matches an active enterprise connection.\n',
    })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation\n' }),
})

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const DeletedObjectSchema = z.strictObject({
  object: z.string(),
  id: z.string().exactOptional(),
  slug: z.string().exactOptional(),
  deleted: z.boolean(),
  external_id: z.string().exactOptional(),
})

export type DeletedObject = z.infer<typeof DeletedObjectSchema>

export const PhoneNumberSchema = z.strictObject({
  id: z.string().exactOptional(),
  object: z
    .literal('phone_number')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  phone_number: z.string(),
  reserved_for_second_factor: z.boolean().exactOptional(),
  default_second_factor: z.boolean().exactOptional(),
  reserved: z.boolean(),
  verification: z
    .xor([
      z.intersection(VerificationOtpSchema, z.object({ object: z.literal('verification_otp') })),
      z.intersection(
        VerificationAdminSchema,
        z.object({ object: z.literal('verification_admin') }),
      ),
    ])
    .nullable(),
  linked_to: z.array(IdentificationLinkSchema),
  backup_codes: z.array(z.string()).nullable().exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation\n' }),
})

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const TokenSchema = z.strictObject({
  object: z
    .literal('token')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  jwt: z
    .string()
    .meta({ description: 'String representing the encoded JSON Web Token (JWT) value.\n' }),
})

export type Token = z.infer<typeof TokenSchema>

export const CookiesSchema = z.strictObject({
  object: z
    .literal('cookies')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  cookies: z.array(z.string()).meta({ description: 'Array of cookie directives.' }),
})

export type Cookies = z.infer<typeof CookiesSchema>

export const SessionRefreshSchema = z.xor([TokenSchema, CookiesSchema])

export type SessionRefresh = z.infer<typeof SessionRefreshSchema>

export const ReverificationSchema = z
  .strictObject({
    object: z
      .literal('reverification')
      .meta({
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    id: z.string(),
    session_id: z.string(),
    user_id: z.string(),
    level: z
      .enum(['first_factor', 'second_factor', 'multi_factor'])
      .meta({ description: 'The level used for the reverification' }),
    status: z.enum(['needs_first_factor', 'needs_second_factor', 'complete']),
    first_factor_verified_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'Unix timestamp (ms) of the first factor verification, or null if not verified.\n',
      }),
    second_factor_verified_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'Unix timestamp (ms) of the second factor verification, or null if not verified.\n',
      }),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of creation.\n' }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of last update.\n' }),
  })
  .meta({
    description:
      'A reverification scoped to a session. Returned so a resource server can validate a reverification id received from its client.\n',
  })

export type Reverification = z.infer<typeof ReverificationSchema>

export const TemplateSchema = z.strictObject({
  id: z.string().exactOptional(),
  object: z
    .literal('template')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    })
    .exactOptional(),
  instance_id: z
    .string()
    .nullable()
    .meta({ description: 'The ID of the instance to which the template belongs' })
    .exactOptional(),
  resource_type: z
    .string()
    .meta({ description: 'whether this is a system (default) or user overridden) template' })
    .exactOptional(),
  template_type: z
    .string()
    .meta({ description: 'whether this is an email or SMS template' })
    .exactOptional(),
  name: z.string().meta({ description: 'user-friendly name of the template' }).exactOptional(),
  slug: z.string().meta({ description: 'machine-friendly name of the template' }).exactOptional(),
  position: z.int().meta({ description: 'position with the listing of templates' }).exactOptional(),
  can_revert: z
    .boolean()
    .meta({
      description: 'whether this template can be reverted to the corresponding system default',
    })
    .exactOptional(),
  can_delete: z
    .boolean()
    .meta({ description: 'whether this template can be deleted' })
    .exactOptional(),
  can_edit_body: z
    .boolean()
    .meta({ description: 'whether the body of this template can be edited' })
    .exactOptional(),
  can_toggle: z
    .boolean()
    .meta({
      description:
        'whether this template can be enabled or disabled, true only for notification SMS templates',
    })
    .exactOptional(),
  subject: z.string().nullable().meta({ description: 'email subject' }).exactOptional(),
  markup: z
    .string()
    .meta({ description: 'the editor markup used to generate the body of the template' })
    .exactOptional(),
  body: z
    .string()
    .meta({ description: 'the template body before variable interpolation' })
    .exactOptional(),
  available_variables: z
    .array(z.string())
    .meta({ description: 'list of variables that are available for use in the template body' })
    .exactOptional(),
  required_variables: z
    .array(z.string())
    .meta({ description: 'list of variables that must be contained in the template body' })
    .exactOptional(),
  from_email_name: z.string().exactOptional(),
  reply_to_email_name: z.string().exactOptional(),
  delivered_by_clerk: z.boolean().exactOptional(),
  enabled: z.boolean().exactOptional(),
  flagged_as_suspicious: z.boolean().exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' })
    .exactOptional(),
})

export type Template = z.infer<typeof TemplateSchema>

export const VerificationWeb3Schema = z.strictObject({
  object: z.literal('verification_web3').exactOptional(),
  status: z.enum(['unverified', 'verified', 'failed', 'expired']),
  strategy: z.enum([
    'web3_metamask_signature',
    'web3_base_signature',
    'web3_coinbase_wallet_signature',
    'web3_okx_wallet_signature',
    'web3_solana_signature',
  ]),
  nonce: z.string().nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
  attempts: z.int().nullable(),
  expire_at: z.int().nullable(),
  verified_at_client: z.string().nullable().exactOptional(),
})

export type VerificationWeb3 = z.infer<typeof VerificationWeb3Schema>

export const Web3WalletSchema = z.strictObject({
  id: z.string().exactOptional(),
  object: z
    .literal('web3_wallet')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  web3_wallet: z.string(),
  verification: z
    .xor([
      z.intersection(VerificationWeb3Schema, z.object({ object: z.literal('verification_web3') })),
      z.intersection(
        VerificationAdminSchema,
        z.object({ object: z.literal('verification_admin') }),
      ),
    ])
    .nullable(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation\n' }),
})

export type Web3Wallet = z.infer<typeof Web3WalletSchema>

export const VerificationPasskeySchema = z.strictObject({
  object: z.literal('verification_passkey').exactOptional(),
  status: z.literal('verified'),
  strategy: z.literal('passkey'),
  nonce: z.literal('nonce').exactOptional(),
  message: z.string().nullable().exactOptional(),
  attempts: z.int().nullable(),
  expire_at: z.int().nullable(),
  verified_at_client: z.string().nullable().exactOptional(),
})

export type VerificationPasskey = z.infer<typeof VerificationPasskeySchema>

export const PasskeySchema = z.strictObject({
  id: z.string().exactOptional(),
  object: z
    .literal('passkey')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  name: z.string(),
  last_used_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of when the passkey was last used.\n' }),
  verification: z
    .xor([
      z.intersection(
        VerificationPasskeySchema,
        z.object({ object: z.literal('verification_passkey') }),
      ),
    ])
    .nullable(),
})

export type Passkey = z.infer<typeof PasskeySchema>

export const VerificationOauthSchema = z.strictObject({
  object: z.literal('verification_oauth').exactOptional(),
  status: z.enum(['unverified', 'verified', 'failed', 'expired', 'transferable']),
  strategy: z.string().regex(/^oauth_(?:(?:token_)|(?:custom_))?[a-z]+$/),
  external_verification_redirect_url: z.string().exactOptional(),
  error: z.xor([ClerkErrorSchema]).nullable().exactOptional(),
  expire_at: z.int(),
  attempts: z.int().nullable(),
  verified_at_client: z.string().nullable().exactOptional(),
})

export type VerificationOauth = z.infer<typeof VerificationOauthSchema>

export const VerificationGoogleOneTapSchema = z.strictObject({
  object: z.literal('verification_google_one_tap').exactOptional(),
  status: z.enum(['unverified', 'verified']),
  strategy: z.literal('google_one_tap'),
  expire_at: z.int().nullable(),
  attempts: z.int().nullable(),
  verified_at_client: z.string().nullable().exactOptional(),
  error: z.xor([ClerkErrorSchema]).nullable().exactOptional(),
})

export type VerificationGoogleOneTap = z.infer<typeof VerificationGoogleOneTapSchema>

export const ExternalAccountWithVerificationSchema = z.looseObject({
  object: z
    .enum(['external_account', 'facebook_account', 'google_account'])
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  id: z.string(),
  provider: z.string(),
  identification_id: z.string(),
  provider_user_id: z
    .string()
    .meta({ description: "The unique ID of the user in the external provider's system" }),
  approved_scopes: z.string(),
  email_address: z.string(),
  email_address_verified: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether the email was verified by the OAuth provider at creation time. null = unknown (pre-migration data or custom OAuth providers), true = provider confirmed email was verified, false = provider confirmed email was NOT verified\n',
    })
    .exactOptional(),
  first_name: z.string(),
  last_name: z.string(),
  avatar_url: z
    .string()
    .meta({ description: 'Please use `image_url` instead', deprecated: true })
    .exactOptional(),
  image_url: z.string().nullable().exactOptional(),
  username: z.string().nullable().exactOptional(),
  phone_number: z.string().nullable().exactOptional(),
  public_metadata: z.any(),
  label: z.string().nullable().exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation\n' }),
  verification: z
    .xor([
      z.intersection(
        VerificationOauthSchema,
        z.object({ object: z.literal('verification_oauth') }),
      ),
      z.intersection(
        VerificationGoogleOneTapSchema,
        z.object({ object: z.literal('verification_google_one_tap') }),
      ),
    ])
    .nullable(),
})

export type ExternalAccountWithVerification = z.infer<typeof ExternalAccountWithVerificationSchema>

export const SAMLAccountConnectionSchema = z.union([z.any(), z.any()])

export type SAMLAccountConnection = z.infer<typeof SAMLAccountConnectionSchema>

export const SAMLAccountSchema = z.strictObject({
  id: z.string(),
  object: z
    .literal('saml_account')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  provider: z.string(),
  active: z.boolean(),
  email_address: z.string(),
  first_name: z.string().nullable().exactOptional(),
  last_name: z.string().nullable().exactOptional(),
  provider_user_id: z.string().nullable().exactOptional(),
  last_authenticated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp of last authentication.\n' })
    .exactOptional(),
  public_metadata: z.any().exactOptional(),
  verification: z
    .xor([
      z.intersection(VerificationSamlSchema, z.object({ object: z.literal('verification_saml') })),
      z.intersection(
        VerificationTicketSchema,
        z.object({ object: z.literal('verification_ticket') }),
      ),
    ])
    .nullable(),
  saml_connection: z.xor([SAMLAccountConnectionSchema]).nullable().exactOptional(),
})

export type SAMLAccount = z.infer<typeof SAMLAccountSchema>

export const EnterpriseAccountConnectionSchema = z.union([z.any(), z.any()])

export type EnterpriseAccountConnection = z.infer<typeof EnterpriseAccountConnectionSchema>

export const EnterpriseAccountSchema = z.strictObject({
  id: z.string(),
  object: z
    .literal('enterprise_account')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  protocol: z
    .enum(['oauth', 'saml'])
    .meta({ description: 'The authentication protocol used to sign in.\n' })
    .exactOptional(),
  provider: z.string(),
  active: z.boolean(),
  email_address: z.string(),
  first_name: z.string().nullable().exactOptional(),
  last_name: z.string().nullable().exactOptional(),
  provider_user_id: z
    .string()
    .nullable()
    .meta({ description: "The unique ID of the user in the external provider's system" })
    .exactOptional(),
  enterprise_connection_id: z.string().nullable().exactOptional(),
  public_metadata: z.any().exactOptional(),
  verification: z
    .xor([
      z.intersection(
        VerificationTicketSchema,
        z.object({ object: z.literal('verification_ticket') }),
      ),
      z.intersection(VerificationSamlSchema, z.object({ object: z.literal('verification_saml') })),
      z.intersection(
        VerificationOauthSchema,
        z.object({ object: z.literal('verification_oauth') }),
      ),
    ])
    .nullable(),
  enterprise_connection: z.xor([EnterpriseAccountConnectionSchema]).nullable().exactOptional(),
  last_authenticated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp of last authentication.\n' })
    .exactOptional(),
})

export type EnterpriseAccount = z.infer<typeof EnterpriseAccountSchema>

export const OrganizationSchema = z.object({
  object: z.literal('organization'),
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  image_url: z.string().exactOptional(),
  has_image: z.boolean(),
  members_count: z.int().exactOptional(),
  missing_member_with_elevated_permissions: z.boolean().exactOptional(),
  pending_invitations_count: z.int().exactOptional(),
  max_allowed_memberships: z.int(),
  admin_delete_enabled: z.boolean(),
  self_serve_sso_enabled: z
    .boolean()
    .meta({ description: 'Whether this organization can configure self-serve enterprise SSO.\n' })
    .exactOptional(),
  self_serve_directory_sync_enabled: z
    .boolean()
    .meta({
      description: 'Whether this organization can configure self-serve Directory Sync (SCIM).\n',
    })
    .exactOptional(),
  public_metadata: z.any(),
  private_metadata: z.any().exactOptional(),
  created_by: z.string().exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
  last_active_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last activity.\n' })
    .exactOptional(),
  role_set_key: z
    .string()
    .nullable()
    .meta({
      description:
        'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) assigned to this organization.\n',
    })
    .exactOptional(),
})

export type Organization = z.infer<typeof OrganizationSchema>

export const OrganizationMembershipPublicUserDataSchema = z
  .strictObject({
    user_id: z.string(),
    first_name: z.string().nullable(),
    last_name: z.string().nullable(),
    profile_image_url: z.string().nullable().meta({ deprecated: true }),
    image_url: z.string(),
    has_image: z.boolean(),
    identifier: z.string().nullable().exactOptional(),
    username: z.string().nullable().exactOptional(),
    banned: z.boolean().exactOptional(),
    deprovisioned: z.boolean().exactOptional(),
  })
  .meta({ description: 'An organization membership with public user data populated' })

export type OrganizationMembershipPublicUserData = z.infer<
  typeof OrganizationMembershipPublicUserDataSchema
>

export const OrganizationMembershipSchema = z
  .object({
    id: z.string(),
    object: z
      .literal('organization_membership')
      .meta({
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    role: z.string(),
    role_name: z.string().exactOptional(),
    permissions: z.array(z.string()),
    public_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the organization membership, accessible from both Frontend and Backend APIs',
      }),
    private_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the organization membership, accessible only from the Backend API',
      })
      .exactOptional(),
    organization: OrganizationSchema,
    public_user_data: OrganizationMembershipPublicUserDataSchema.exactOptional(),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of creation.' }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of last update.' }),
  })
  .meta({ description: "A user's membership in an organization" })

export type OrganizationMembership = z.infer<typeof OrganizationMembershipSchema>

export const SCIMUserMetadataSchema = z
  .strictObject({
    id: z.string().meta({ description: "The user's resource ID in this directory." }),
    directory_name: z.string(),
    provider: z.string(),
    enterprise_connection_id: z.string().nullable(),
    groups: z
      .array(z.strictObject({ id: z.string(), display_name: z.string() }))
      .meta({
        description:
          'Omitted when groups were not loaded; an empty array means no group memberships.',
      })
      .exactOptional(),
    directory_id: z
      .string()
      .meta({ description: 'The ID of the directory the user is provisioned from.\n' }),
    directory_enabled: z
      .boolean()
      .meta({ description: 'Whether the directory is currently enabled.\n' }),
    external_id: z
      .string()
      .nullable()
      .meta({ description: "The user's external ID as reported by the directory, if any.\n" }),
  })
  .meta({
    description:
      "Metadata describing a user's linkage to a directory. Included in user responses when directory data is requested, and in directory-triggered user webhooks. Its absence does not necessarily mean the user is not managed by a directory.\n",
  })

export type SCIMUserMetadata = z.infer<typeof SCIMUserMetadataSchema>

export const UserSchema = z.strictObject({
  id: z.string(),
  object: z
    .literal('user')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  external_id: z.string().nullable(),
  primary_email_address_id: z.string().nullable(),
  primary_phone_number_id: z.string().nullable(),
  primary_web3_wallet_id: z.string().nullable(),
  username: z.string().nullable(),
  first_name: z.string().nullable(),
  last_name: z.string().nullable(),
  locale: z.string().nullable().exactOptional(),
  timezone: z.string().nullable().exactOptional(),
  profile_image_url: z.string().meta({ deprecated: true }).exactOptional(),
  image_url: z.string().exactOptional(),
  has_image: z.boolean(),
  public_metadata: z.any(),
  private_metadata: z.any().nullable().exactOptional(),
  unsafe_metadata: z.any().exactOptional(),
  email_addresses: z.array(EmailAddressSchema),
  phone_numbers: z.array(PhoneNumberSchema),
  web3_wallets: z.array(Web3WalletSchema),
  passkeys: z.array(PasskeySchema),
  password_enabled: z.boolean(),
  two_factor_enabled: z.boolean(),
  totp_enabled: z.boolean(),
  backup_code_enabled: z.boolean(),
  mfa_enabled_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'Unix timestamp of when MFA was last enabled for this user. It should be noted that this field is not nullified if MFA is disabled.\n',
    }),
  mfa_disabled_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'Unix timestamp of when MFA was last disabled for this user. It should be noted that this field is not nullified if MFA is enabled again.\n',
    }),
  password_last_updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: "Unix timestamp of when the user's password was last updated.\n" })
    .exactOptional(),
  external_accounts: z.array(ExternalAccountWithVerificationSchema),
  saml_accounts: z.array(SAMLAccountSchema),
  enterprise_accounts: z.array(EnterpriseAccountSchema),
  organization_memberships: z.array(OrganizationMembershipSchema).exactOptional(),
  last_sign_in_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp of last sign-in.\n' }),
  banned: z.boolean().meta({ description: 'Flag to denote whether user is banned or not.\n' }),
  locked: z
    .boolean()
    .meta({
      description:
        'Flag to denote whether user is currently locked, i.e. restricted from signing in or not.\n',
    }),
  deprovisioned: z
    .boolean()
    .meta({
      description:
        'Flag to denote whether user has been deprovisioned and is restricted from signing in.\n',
    })
    .exactOptional(),
  lockout_expires_in_seconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'The number of seconds remaining until the lockout period expires for a locked user. A null value for a locked user indicates that lockout never expires.\n',
    }),
  verification_attempts_remaining: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'The number of verification attempts remaining until the user is locked. Null if account lockout is not enabled. Note: if a user is locked explicitly via the Backend API, they may still have verification attempts remaining.\n',
    }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  delete_self_enabled: z
    .boolean()
    .meta({ description: 'If enabled, user can delete themselves via FAPI.\n' }),
  create_organization_enabled: z
    .boolean()
    .meta({ description: 'If enabled, user can create organizations via FAPI.\n' }),
  create_organizations_limit: z
    .int()
    .nullable()
    .meta({
      description: 'The maximum number of organizations the user can create. 0 means unlimited.\n',
    })
    .exactOptional(),
  last_active_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description: 'Unix timestamp of the latest session activity, with day precision.\n',
      examples: [1700690400000],
    }),
  legal_accepted_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description: 'Unix timestamp of when the user accepted the legal requirements.\n',
      examples: [1700690400000],
    }),
  bypass_client_trust: z
    .boolean()
    .default(false)
    .meta({
      description: 'When set to `true`, the user will bypass Device Trust checks during sign-in.',
    })
    .exactOptional(),
  directories: z
    .array(SCIMUserMetadataSchema)
    .meta({
      description:
        'All loaded directory links. Omitted when links were not loaded; an empty array means the user has no directory links.\n',
    })
    .exactOptional(),
  directory: SCIMUserMetadataSchema.meta({
    description: 'The most recently updated directory link. Use directories for all links.',
    deprecated: true,
  }).exactOptional(),
  scim: SCIMUserMetadataSchema.nullable()
    .meta({ description: 'Alias of directory. Use directories for all links.', deprecated: true })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const UserCursorPageSchema = z
  .object({
    data: z.array(UserSchema),
    cursor: z
      .object({
        starting_after: z
          .string()
          .nullable()
          .meta({
            description:
              'Cursor to fetch the next page of results. Pass it back as `starting_after` on the next request. Null on the last page.',
          }),
        ending_before: z
          .string()
          .nullable()
          .meta({
            description:
              'Cursor to fetch the previous page of results. Pass it back as `ending_before` on the next request. Null on the first page.',
          }),
        has_next_page: z
          .boolean()
          .meta({
            description: 'Whether more results can be fetched using the `starting_after` cursor.',
          }),
        remaining_count_exact: z
          .int()
          .meta({
            description:
              'The number of users from the start of this page onward, this page included. Present when `remaining_count` was `exact`, or was a number and there are fewer users than it.',
          })
          .exactOptional(),
        remaining_count_at_least: z
          .int()
          .meta({
            description:
              'A lower bound on the number of users from the start of this page onward, this page included. Present when `remaining_count` was a number and the count stopped at it.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursor information for pagination.' }),
  })
  .meta({ description: 'A page of users from `GET /v1/users` with `pagination=cursor`.' })

export type UserCursorPage = z.infer<typeof UserCursorPageSchema>

export const PasswordHasherSchema = z
  .string()
  .meta({
    description:
      'The hashing algorithm that was used to generate the password digest.\n\nThe algorithms we support at the moment are [`bcrypt`](https://en.wikipedia.org/wiki/Bcrypt), [`bcrypt_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/), [`md5`](https://en.wikipedia.org/wiki/MD5), `pbkdf2_sha1`, `pbkdf2_sha256`, [`pbkdf2_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/),\n`pbkdf2_sha512`, [`phpass`](https://www.openwall.com/phpass/), `md5_phpass`, [`scrypt_firebase`](https://firebaseopensource.com/projects/firebase/scrypt/),\n[`scrypt_werkzeug`](https://werkzeug.palletsprojects.com/en/3.0.x/utils/#werkzeug.security.generate_password_hash), [`sha256`](https://en.wikipedia.org/wiki/SHA-2),\n[`ldap_ssha`](https://www.openldap.org/faq/data/cache/347.html), the [`argon2`](https://argon2.online/) variants: `argon2i` and `argon2id`, `sha512_symfony`, the SHA-512 variant of the [Symfony](https://symfony.com/doc/current/security/passwords.html) legacy hasher,\nand `pbkdf2_sha512_hex`, a variant of `pbkdf2_sha512` that accepts hex-encoded salt and hash.\n\nEach of the supported hashers expects the incoming digest to be in a particular format. See the [Clerk docs](https://clerk.com/docs/references/backend/user/create-user) for more information.',
  })

export type PasswordHasher = z.infer<typeof PasswordHasherSchema>

export const TotalCountSchema = z.strictObject({
  object: z
    .literal('total_count')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type TotalCount = z.infer<typeof TotalCountSchema>

export const CommerceMoneyResponseSchema = z.strictObject({
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The amount in cents.' }),
  amount_formatted: z
    .string()
    .meta({ description: 'The formatted amount as a string (e.g., "$49.99").' }),
  currency: z.string().meta({ description: 'The currency code (e.g., "USD").' }),
  currency_symbol: z.string().meta({ description: 'The currency symbol (e.g., "$").' }),
})

export type CommerceMoneyResponse = z.infer<typeof CommerceMoneyResponseSchema>

export const CommerceSubscriptionCreditResponseSchema = z.strictObject({
  amount: CommerceMoneyResponseSchema.nullable()
    .meta({ description: 'Credit amount.' })
    .exactOptional(),
  cycle_remaining_percent: z
    .float32()
    .meta({ description: 'Percentage of the billing cycle remaining.' })
    .exactOptional(),
})

export type CommerceSubscriptionCreditResponse = z.infer<
  typeof CommerceSubscriptionCreditResponseSchema
>

export const FeatureResponseSchema = z.strictObject({
  object: z
    .literal('feature')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  id: z.string().meta({ description: 'Unique identifier for the feature.' }),
  name: z.string().meta({ description: 'The name of the feature.' }),
  description: z.string().meta({ description: 'The description of the feature.' }),
  slug: z.string().meta({ description: 'The URL-friendly slug for the feature.' }),
  avatar_url: z.string().meta({ description: "The URL of the feature's avatar image." }),
})

export type FeatureResponse = z.infer<typeof FeatureResponseSchema>

export const CommercePlanSchema = z.strictObject({
  object: z
    .literal('commerce_plan')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  id: z.string().meta({ description: 'Unique identifier for the commerce plan.' }),
  name: z.string().meta({ description: 'The name of the commerce plan.' }),
  fee: CommerceMoneyResponseSchema.nullable(),
  annual_monthly_fee: CommerceMoneyResponseSchema.nullable(),
  annual_fee: CommerceMoneyResponseSchema.nullable(),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The amount in cents for the plan.' }),
  amount_formatted: z
    .string()
    .meta({ description: 'The formatted amount as a string (e.g., "$49.99").' }),
  annual_monthly_amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The monthly amount in cents when billed annually.' }),
  annual_monthly_amount_formatted: z
    .string()
    .meta({ description: 'The formatted annual monthly amount as a string.' }),
  annual_amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The total annual amount in cents.' }),
  annual_amount_formatted: z
    .string()
    .meta({ description: 'The formatted annual amount as a string.' }),
  currency_symbol: z.string().meta({ description: 'The currency symbol (e.g., "$").' }),
  currency: z.string().meta({ description: 'The currency code (e.g., "USD").' }),
  description: z.string().meta({ description: 'The description of the commerce plan.' }),
  product_id: z.string().meta({ description: 'The ID of the product this plan belongs to.' }),
  is_default: z.boolean().meta({ description: 'Whether this is the default plan.' }),
  is_recurring: z.boolean().meta({ description: 'Whether this is a recurring plan.' }),
  publicly_visible: z.boolean().meta({ description: 'Whether this plan is publicly visible.' }),
  has_base_fee: z.boolean().meta({ description: 'Whether this plan has a base fee.' }),
  payer_type: z
    .array(z.string())
    .meta({ description: 'The types of payers that can use this plan.' }),
  for_payer_type: z.string().meta({ description: 'The payer type this plan is designed for.' }),
  slug: z.string().meta({ description: 'The URL-friendly slug for the plan.' }),
  avatar_url: z.string().meta({ description: "The URL of the plan's avatar image." }),
  period: z.string().meta({ description: 'The billing period for the plan.' }).exactOptional(),
  interval: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The billing interval.' })
    .exactOptional(),
  features: z
    .array(FeatureResponseSchema)
    .meta({ description: 'The features included in this plan.' }),
  free_trial_enabled: z
    .boolean()
    .meta({ description: 'Whether free trial is enabled for this plan.' })
    .exactOptional(),
  free_trial_days: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Number of free trial days for this plan.' })
    .exactOptional(),
})

export type CommercePlan = z.infer<typeof CommercePlanSchema>

export const CommercePaymentSourceResponseSchema = z.strictObject({
  object: z
    .literal('commerce_source')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  id: z.string().meta({ description: 'Unique identifier for the payment source.' }),
  payer_id: z.string().meta({ description: 'Unique identifier for the payer.' }),
  payment_method: z
    .enum(['card', 'apple_pay', 'google_pay'])
    .meta({ description: 'The payment method type.' }),
  is_default: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether this is the default payment source for the payer.' })
    .exactOptional(),
  gateway: z.string().meta({ description: 'The payment gateway.' }),
  gateway_external_id: z.string().meta({ description: 'External ID in the payment gateway.' }),
  gateway_external_account_id: z
    .string()
    .nullable()
    .meta({ description: 'External account ID in the payment gateway.' })
    .exactOptional(),
  last4: z.string().meta({ description: 'Last 4 digits of the card (for card payment sources).' }),
  status: z.enum(['active', 'disconnected']).meta({ description: 'Status of the payment source.' }),
  wallet_type: z.string().meta({ description: 'Type of wallet (if applicable).' }),
  card_type: z.string().meta({ description: 'Type of card (if applicable).' }),
  expiry_year: z
    .int()
    .meta({ description: 'Card expiration year (for card payment sources).' })
    .exactOptional(),
  expiry_month: z
    .int()
    .meta({ description: 'Card expiration month (for card payment sources).' })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp (in milliseconds) when the payment source was created.' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Unix timestamp (in milliseconds) when the payment source was last updated.',
    }),
  is_removable: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether this payment source can be removed.' })
    .exactOptional(),
})

export type CommercePaymentSourceResponse = z.infer<typeof CommercePaymentSourceResponseSchema>

export const CommercePerUnitTotalTierSchema = z.strictObject({
  quantity: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Units billed in this tier; null means unlimited.' })
    .exactOptional(),
  fee_per_block: CommerceMoneyResponseSchema.meta({
    description: 'Price charged per block in this tier.',
  }),
  total: CommerceMoneyResponseSchema.meta({ description: 'Total charge for this tier.' }),
})

export type CommercePerUnitTotalTier = z.infer<typeof CommercePerUnitTotalTierSchema>

export const CommercePerUnitTotalSchema = z.strictObject({
  name: z.string().meta({ description: 'Name of the billable unit (for example, `seats`).' }),
  block_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of units included in each pricing block.' }),
  tiers: z
    .array(CommercePerUnitTotalTierSchema)
    .meta({ description: 'Computed totals for each pricing tier.' }),
})

export type CommercePerUnitTotal = z.infer<typeof CommercePerUnitTotalSchema>

export const CommerceProrationCreditDetailResponseSchema = z.strictObject({
  amount: CommerceMoneyResponseSchema,
  cycle_days_remaining: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  cycle_days_total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  cycle_remaining_percent: z.number(),
})

export type CommerceProrationCreditDetailResponse = z.infer<
  typeof CommerceProrationCreditDetailResponseSchema
>

export const CommercePayerCreditResponseSchema = z.strictObject({
  remaining_balance: CommerceMoneyResponseSchema,
  applied_amount: CommerceMoneyResponseSchema,
})

export type CommercePayerCreditResponse = z.infer<typeof CommercePayerCreditResponseSchema>

export const CommerceCreditsResponseSchema = z.strictObject({
  proration: CommerceProrationCreditDetailResponseSchema.nullable(),
  payer: CommercePayerCreditResponseSchema.nullable(),
  total: CommerceMoneyResponseSchema,
})

export type CommerceCreditsResponse = z.infer<typeof CommerceCreditsResponseSchema>

export const CommerceProrationDiscountResponseSchema = z.strictObject({
  amount: CommerceMoneyResponseSchema,
  cycle_days_passed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  cycle_days_total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  cycle_passed_percent: z.float32(),
})

export type CommerceProrationDiscountResponse = z.infer<
  typeof CommerceProrationDiscountResponseSchema
>

export const CommerceDiscountsResponseSchema = z.strictObject({
  proration: CommerceProrationDiscountResponseSchema.nullable(),
  total: CommerceMoneyResponseSchema,
})

export type CommerceDiscountsResponse = z.infer<typeof CommerceDiscountsResponseSchema>

export const CommerceTotalsResponseSchema = z.strictObject({
  subtotal: CommerceMoneyResponseSchema,
  base_fee: CommerceMoneyResponseSchema,
  tax_total: CommerceMoneyResponseSchema,
  grand_total: CommerceMoneyResponseSchema,
  per_unit_totals: z.array(CommercePerUnitTotalSchema).exactOptional(),
  credits: CommerceCreditsResponseSchema.nullable().exactOptional(),
  discounts: CommerceDiscountsResponseSchema.nullable().exactOptional(),
})

export type CommerceTotalsResponse = z.infer<typeof CommerceTotalsResponseSchema>

export const CommerceSubscriptionItemNextPaymentResponseSchema = z.strictObject({
  amount: CommerceMoneyResponseSchema.nullable()
    .meta({
      description:
        'Base plan fee for the next payment. Does not include per-unit (e.g. seat) charges; see `totals.grand_total` for the full amount.',
    })
    .exactOptional(),
  date: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp (in milliseconds) for the next payment date.' })
    .exactOptional(),
  per_unit_totals: z
    .array(CommercePerUnitTotalSchema)
    .meta({ description: 'Per-unit total breakdown (for example, seats) for the next payment.' })
    .exactOptional(),
  totals: CommerceTotalsResponseSchema.nullable()
    .meta({
      description:
        'Breakdown of the recurring amount that will be billed at renewal (base fee + per-unit charges). Tax and credits are not previewed.',
    })
    .exactOptional(),
})

export type CommerceSubscriptionItemNextPaymentResponse = z.infer<
  typeof CommerceSubscriptionItemNextPaymentResponseSchema
>

export const CommercePayerResponseSchema = z.strictObject({
  object: z
    .literal('commerce_payer')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  id: z.string().meta({ description: 'Unique identifier for the payer.' }),
  instance_id: z.string().meta({ description: 'Unique identifier for the Clerk instance.' }),
  user_id: z.string().meta({ description: 'User ID for user-type payers.' }).exactOptional(),
  first_name: z.string().meta({ description: 'First name of the payer.' }),
  last_name: z.string().meta({ description: 'Last name of the payer.' }),
  email: z.string().meta({ description: 'Email address of the payer.' }),
  organization_id: z
    .string()
    .meta({ description: 'Organization ID for org-type payers.' })
    .exactOptional(),
  organization_name: z
    .string()
    .meta({ description: 'Organization name for org-type payers.' })
    .exactOptional(),
  image_url: z.string().meta({ description: "URL of the payer's image/avatar." }),
  credits_balance: CommerceMoneyResponseSchema.meta({
    description: 'Current credits balance for the payer.',
  }).exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp (in milliseconds) when the payer was created.' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp (in milliseconds) when the payer was last updated.' }),
})

export type CommercePayerResponse = z.infer<typeof CommercePayerResponseSchema>

export const CommerceSubscriptionItemSchema = z.strictObject({
  object: z
    .literal('commerce_subscription_item')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  id: z.string().meta({ description: 'Unique identifier for the subscription item.' }),
  instance_id: z.string().meta({ description: 'Unique identifier for the Clerk instance.' }),
  status: z
    .enum(['active', 'ended', 'past_due', 'upcoming', 'incomplete', 'abandoned'])
    .meta({ description: 'Current status of the subscription item.' }),
  credit: CommerceSubscriptionCreditResponseSchema.nullable()
    .meta({ description: 'Credit information (only available in PaymentAttempt events).' })
    .exactOptional(),
  plan_id: z.string().meta({ description: 'Unique identifier for the associated plan.' }),
  price_id: z
    .string()
    .meta({ description: 'Unique identifier for the associated price' })
    .exactOptional(),
  plan: CommercePlanSchema.nullable().meta({ description: 'The associated commerce plan.' }),
  plan_period: z
    .enum(['month', 'annual'])
    .meta({ description: 'The billing period for this subscription.' }),
  payment_source_id: z.string().meta({ description: 'Unique identifier for the payment source.' }),
  payment_source: CommercePaymentSourceResponseSchema.nullable()
    .meta({ description: 'The payment source associated with this subscription.' })
    .exactOptional(),
  lifetime_paid: CommerceMoneyResponseSchema.nullable()
    .meta({ description: 'Total amount paid over the lifetime of this subscription.' })
    .exactOptional(),
  amount: CommerceMoneyResponseSchema.nullable()
    .meta({ description: 'Current amount for this subscription.' })
    .exactOptional(),
  next_invoice: CommerceSubscriptionItemNextPaymentResponseSchema.nullable()
    .meta({ description: 'Information about the next invoice.' })
    .exactOptional(),
  next_payment: CommerceSubscriptionItemNextPaymentResponseSchema.nullable()
    .meta({ description: 'Information about the next payment.' })
    .exactOptional(),
  payer_id: z.string().meta({ description: 'Unique identifier for the payer.' }),
  payer: CommercePayerResponseSchema.nullable()
    .meta({ description: 'The payer associated with this subscription.' })
    .exactOptional(),
  is_free_trial: z
    .boolean()
    .meta({ description: 'Whether this subscription is currently on a free trial.' }),
  period_start: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp (in milliseconds) when the current period started.' })
    .exactOptional(),
  period_end: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp (in milliseconds) when the current period ends.' })
    .exactOptional(),
  proration_date: z.string().meta({ description: 'Date used for proration calculations.' }),
  canceled_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp (in milliseconds) when the subscription was canceled.' })
    .exactOptional(),
  past_due_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description: 'Unix timestamp (in milliseconds) when the subscription became past due.',
    })
    .exactOptional(),
  ended_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp (in milliseconds) when the subscription ended.' })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp (in milliseconds) when the subscription was created.' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Unix timestamp (in milliseconds) when the subscription was last updated.',
    }),
})

export type CommerceSubscriptionItem = z.infer<typeof CommerceSubscriptionItemSchema>

export const CommerceSubscriptionNextPaymentSchema = z.strictObject({
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp (milliseconds) of the next payment.' }),
  date: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp (milliseconds) of the next payment date.' }),
  amount: CommerceMoneyResponseSchema.meta({
    description:
      'Base plan fee for the next payment. Does not include per-unit (e.g. seat) charges; see `totals.grand_total` for the full amount.',
  }),
  per_unit_totals: z
    .array(CommercePerUnitTotalSchema)
    .meta({ description: 'Per-unit total breakdown (for example, seats) for the next payment.' })
    .exactOptional(),
  totals: CommerceTotalsResponseSchema.nullable()
    .meta({
      description:
        'Breakdown of the recurring amount that will be billed at renewal for the earliest upcoming item (base fee + per-unit charges). Tax and credits are not previewed.',
    })
    .exactOptional(),
})

export type CommerceSubscriptionNextPayment = z.infer<typeof CommerceSubscriptionNextPaymentSchema>

export const CommerceSubscriptionSchema = z.strictObject({
  object: z
    .literal('commerce_subscription')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  id: z.string().meta({ description: 'Unique identifier for the commerce subscription.' }),
  instance_id: z
    .string()
    .meta({ description: 'The ID of the instance this subscription belongs to.' }),
  status: z
    .enum(['active', 'past_due', 'canceled', 'ended', 'abandoned', 'incomplete'])
    .meta({ description: 'The current status of the subscription.' }),
  payer_id: z.string().meta({ description: 'The ID of the payer for this subscription.' }),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp (milliseconds) of creation.' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp (milliseconds) of last update.' }),
  active_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp (milliseconds) when the subscription became active.' })
    .exactOptional(),
  past_due_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp (milliseconds) when the subscription became past due.' })
    .exactOptional(),
  subscription_items: z
    .array(CommerceSubscriptionItemSchema)
    .meta({ description: 'Array of subscription items in this subscription.' }),
  next_payment: CommerceSubscriptionNextPaymentSchema.nullable()
    .meta({ description: 'Information about the next scheduled payment.' })
    .exactOptional(),
  eligible_for_free_trial: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether the payer is eligible for a free trial.' })
    .exactOptional(),
})

export type CommerceSubscription = z.infer<typeof CommerceSubscriptionSchema>

export const CommerceCreditBalanceResponseSchema = z.strictObject({
  object: z
    .string()
    .meta({
      description: 'String representing the object\'s type. Always "commerce_credit_balance".',
    }),
  balance: CommerceMoneyResponseSchema.nullable().meta({
    description: 'The current credit balance. Null when the payer has never had credits.',
  }),
})

export type CommerceCreditBalanceResponse = z.infer<typeof CommerceCreditBalanceResponseSchema>

export const AdjustCreditBalanceRequestSchema = z.strictObject({
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The credit amount in cents. Must be greater than zero.' }),
  action: z
    .enum(['increase', 'decrease'])
    .meta({ description: 'Whether to increase or decrease the credit balance.' }),
  currency: z
    .string()
    .meta({ description: 'The currency code (e.g. "USD"). Defaults to USD if not provided.' })
    .exactOptional(),
  idempotency_key: z
    .string()
    .meta({
      description:
        'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
    }),
  note: z
    .string()
    .meta({ description: 'An optional note to attach to the ledger entry.' })
    .exactOptional(),
})

export type AdjustCreditBalanceRequest = z.infer<typeof AdjustCreditBalanceRequestSchema>

export const CommerceCreditLedgerResponseSchema = z.strictObject({
  object: z
    .string()
    .meta({
      description: 'String representing the object\'s type. Always "commerce_credit_ledger".',
    }),
  id: z.string().meta({ description: 'Unique identifier for the ledger entry.' }),
  payer_id: z.string().meta({ description: 'The ID of the payer whose balance was adjusted.' }),
  amount: CommerceMoneyResponseSchema.meta({
    description:
      'The credit amount with formatting. Positive for increases, negative for decreases.',
  }),
  source_type: z
    .string()
    .meta({ description: 'The type of source that originated the adjustment (e.g. "grant").' }),
  source_id: z
    .string()
    .meta({ description: 'The ID of the source that originated the adjustment.' }),
  note: z
    .string()
    .nullable()
    .meta({ description: 'An optional note attached to the ledger entry.' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when the ledger entry was created.' }),
})

export type CommerceCreditLedgerResponse = z.infer<typeof CommerceCreditLedgerResponseSchema>

export const OAuthAccessTokenSchema = z.array(
  z.strictObject({
    object: z.literal('oauth_access_token'),
    external_account_id: z.string().meta({ description: 'External account ID' }),
    provider_user_id: z
      .string()
      .meta({ description: "The unique ID of the user in the external provider's system" }),
    token: z.string().meta({ description: 'The access token' }),
    expires_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Unix timestamp of the access token expiration.' }),
    provider: z.string().meta({ description: 'The ID of the provider' }),
    public_metadata: z.any(),
    label: z.string().nullable(),
    scopes: z
      .array(z.string())
      .meta({
        description:
          'The list of scopes that the token is valid for. Only present for OAuth 2.0 tokens.',
      })
      .exactOptional(),
    id_token: z
      .string()
      .meta({
        description:
          'The ID token retrieved from the OIDC provider. Only present for OIDC-compliant OAuth 2.0 providers when available.',
      })
      .exactOptional(),
    token_secret: z
      .string()
      .meta({ description: 'The token secret. Only present for OAuth 1.0 tokens.' })
      .exactOptional(),
  }),
)

export type OAuthAccessToken = z.infer<typeof OAuthAccessTokenSchema>

export const OrganizationMembershipsSchema = z.strictObject({
  data: z.array(OrganizationMembershipSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of organization memberships\n' }),
})

export type OrganizationMemberships = z.infer<typeof OrganizationMembershipsSchema>

export const OrganizationInvitationPublicUserDataSchema = z
  .strictObject({
    user_id: z.string(),
    first_name: z.string().nullable(),
    last_name: z.string().nullable(),
    image_url: z.string(),
    has_image: z.boolean(),
    identifier: z.string(),
  })
  .nullable()
  .meta({ description: "An organization inviter's public user data" })

export type OrganizationInvitationPublicUserData = z.infer<
  typeof OrganizationInvitationPublicUserDataSchema
>

export const OrganizationInvitationPublicOrganizationDataSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  image_url: z.string().exactOptional(),
  has_image: z.boolean(),
})

export type OrganizationInvitationPublicOrganizationData = z.infer<
  typeof OrganizationInvitationPublicOrganizationDataSchema
>

export const OrganizationInvitationWithPublicOrganizationDataSchema = z
  .intersection(
    z.object({
      object: z
        .literal('organization_invitation')
        .meta({
          description:
            "String representing the object's type. Objects of the same type share the same value.\n",
        })
        .exactOptional(),
      id: z.string().exactOptional(),
      email_address: z.string().exactOptional(),
      role: z.string().exactOptional(),
      role_name: z.string().exactOptional(),
      organization_id: z.string().exactOptional(),
      inviter_id: z.string().nullable().exactOptional(),
      public_inviter_data: OrganizationInvitationPublicUserDataSchema.exactOptional(),
      status: z.string().exactOptional(),
      public_metadata: z.any().exactOptional(),
      private_metadata: z.any().exactOptional(),
      url: z.string().nullable().exactOptional(),
      expires_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({ description: 'Unix timestamp of expiration.' })
        .exactOptional(),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix timestamp of creation.' })
        .exactOptional(),
      updated_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix timestamp of last update.' })
        .exactOptional(),
    }),
    z.object({
      public_organization_data: OrganizationInvitationPublicOrganizationDataSchema.exactOptional(),
    }),
  )
  .meta({ description: 'An organization invitation with public organization data populated' })

export type OrganizationInvitationWithPublicOrganizationData = z.infer<
  typeof OrganizationInvitationWithPublicOrganizationDataSchema
>

export const OrganizationInvitationsWithPublicOrganizationDataSchema = z.strictObject({
  data: z.array(OrganizationInvitationWithPublicOrganizationDataSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of organization invitations\n' }),
})

export type OrganizationInvitationsWithPublicOrganizationData = z.infer<
  typeof OrganizationInvitationsWithPublicOrganizationDataSchema
>

export const TrustedDeviceSchema = z.strictObject({
  object: z
    .literal('trusted_device')
    .meta({ description: "String representing the object's type." }),
  id: z.string(),
  platform: z.enum(['ios', 'android']),
  app_identifier: z.string(),
  name: z.string().nullable().exactOptional(),
  algorithm: z.literal('ES256'),
  status: z.enum(['active', 'revoked']),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation in milliseconds.' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of the last update in milliseconds.' }),
  last_used_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp of the last use in milliseconds.' })
    .exactOptional(),
  revoked_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp of revocation in milliseconds.' })
    .exactOptional(),
})

export type TrustedDevice = z.infer<typeof TrustedDeviceSchema>

export const InvitationSchema = z.strictObject({
  object: z.literal('invitation'),
  id: z.string(),
  email_address: z.email(),
  public_metadata: z.any(),
  revoked: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  status: z.enum(['pending', 'accepted', 'revoked', 'expired']).meta({ examples: ['pending'] }),
  url: z.string().exactOptional(),
  expires_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp of expiration.\n' })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
})

export type Invitation = z.infer<typeof InvitationSchema>

export const AllowlistIdentifierSchema = z.strictObject({
  object: z
    .literal('allowlist_identifier')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    })
    .exactOptional(),
  id: z.string().exactOptional(),
  invitation_id: z.string().exactOptional(),
  identifier: z
    .string()
    .meta({ description: 'An email address or a phone number.\n' })
    .exactOptional(),
  identifier_type: z.enum(['email_address', 'phone_number', 'web3_wallet']).exactOptional(),
  instance_id: z.string().exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation\n' })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' })
    .exactOptional(),
})

export type AllowlistIdentifier = z.infer<typeof AllowlistIdentifierSchema>

export const BlocklistIdentifierSchema = z.strictObject({
  object: z
    .literal('blocklist_identifier')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    })
    .exactOptional(),
  id: z.string().exactOptional(),
  identifier: z
    .string()
    .meta({ description: 'An email address, email domain, phone number or web3 wallet.\n' })
    .exactOptional(),
  identifier_type: z.enum(['email_address', 'phone_number', 'web3_wallet']).exactOptional(),
  instance_id: z.string().exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation\n' })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' })
    .exactOptional(),
})

export type BlocklistIdentifier = z.infer<typeof BlocklistIdentifierSchema>

export const BlocklistIdentifiersSchema = z.strictObject({
  data: z.array(BlocklistIdentifierSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of blocklist identifiers\n' }),
})

export type BlocklistIdentifiers = z.infer<typeof BlocklistIdentifiersSchema>

export const ActorTokenSchema = z.strictObject({
  object: z.literal('actor_token'),
  id: z.string(),
  status: z.enum(['pending', 'accepted', 'revoked']),
  user_id: z.string(),
  actor: z.object({}),
  token: z.string().exactOptional(),
  url: z.string().exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
})

export type ActorToken = z.infer<typeof ActorTokenSchema>

export const CNameTargetSchema = z.strictObject({
  host: z.string(),
  value: z.string(),
  required: z
    .boolean()
    .meta({
      description:
        'Denotes whether this CNAME target is required to be set in order for the domain to be considered deployed.\n',
    }),
})

export type CNameTarget = z.infer<typeof CNameTargetSchema>

export const DNSTargetSchema = z.strictObject({
  host: z.string(),
  value: z.string(),
  record_type: z.enum(['CNAME', 'TXT']),
  automation_disposition: z
    .enum(['already_satisfied', 'safe_to_create', 'manual_resolution_required'])
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'Denotes whether this DNS target is required to be set in order for the domain to be considered deployed.\n',
    }),
})

export type DNSTarget = z.infer<typeof DNSTargetSchema>

export const DomainSchema = z.object({
  object: z.literal('domain'),
  id: z.string(),
  name: z.string(),
  is_satellite: z.boolean(),
  frontend_api_url: z.string(),
  accounts_portal_url: z
    .string()
    .nullable()
    .meta({ description: 'Null for satellite domains.\n' })
    .exactOptional(),
  proxy_url: z.string().nullable().exactOptional(),
  development_origin: z.string(),
  cname_targets: z
    .array(CNameTargetSchema)
    .nullable()
    .meta({ description: 'Legacy CNAME-only DNS targets. Prefer `dns_targets` when present.' })
    .exactOptional(),
  dns_targets: z
    .array(DNSTargetSchema)
    .nullable()
    .meta({
      description:
        'The complete typed DNS contract. Consumers should use this field instead of merging it with `cname_targets`.\n',
    })
    .exactOptional(),
})

export type Domain = z.infer<typeof DomainSchema>

export const DomainsSchema = z.strictObject({
  data: z.array(DomainSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of domains\n' }),
})

export type Domains = z.infer<typeof DomainsSchema>

export const InstanceSchema = z.object({
  object: z
    .literal('instance')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  id: z.string(),
  environment_type: z.string().meta({ examples: ['development'] }),
  allowed_origins: z
    .array(z.string())
    .nullable()
    .meta({ examples: [['http://localhost:3000', 'https://some-domain']] }),
  allowed_subdomains: z
    .array(z.string())
    .meta({
      description:
        "Subdomains of the instance's own domains that may originate requests, when the subdomain allowlist is enabled. Production instances only; always empty on a development instance.",
      examples: [['app.example.com', '*.preview.example.com']],
    }),
  subdomain_allowlist_enabled: z
    .boolean()
    .meta({
      description:
        "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only; always false on a development instance.",
    }),
  workspace_id: z
    .string()
    .nullable()
    .meta({
      description:
        "The ID of the Clerk workspace that owns the instance's application. It is null when the application has no owner.",
      examples: ['org_2abc123def456'],
    }),
  max_allowed_users: z
    .int()
    .nullable()
    .meta({
      description:
        "The maximum number of users the instance can hold. Creating a user fails with a `user_quota_exceeded` error once the instance's total user count, as returned by `GET /v1/users/count` without filters, reaches this value. It is null when the instance has no user limit.",
      examples: [100],
    }),
})

export type Instance = z.infer<typeof InstanceSchema>

export const InstanceRestrictionsSchema = z.object({
  object: z
    .literal('instance_restrictions')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  allowlist: z.boolean(),
  blocklist: z.boolean(),
  allowlist_blocklist_disabled_on_sign_in: z.boolean(),
  block_email_subaddresses: z.boolean(),
  block_disposable_email_domains: z.boolean(),
})

export type InstanceRestrictions = z.infer<typeof InstanceRestrictionsSchema>

export const InstanceProtectSchema = z.object({
  object: z.literal('instance_protect'),
  rules_enabled: z
    .boolean()
    .meta({
      description:
        'Whether Protect rules are enforced on this instance. False does not mean the instance is outside Protect — by default it is still evaluated in shadow, where rules are scored and recorded but never block.',
    }),
  specter_enabled: z
    .boolean()
    .meta({
      description:
        'Whether Device Intelligence is enabled. Managed automatically or by Clerk support.',
      readOnly: true,
    }),
  checks_bypassed: z
    .boolean()
    .meta({
      description:
        'Whether the instance has opted out of the Protect prerequisite checks, asserting its setup already meets the requirements.',
    }),
  checks_verified: z
    .boolean()
    .meta({
      description:
        "Whether the Protect system has verified the instance's prerequisite checks. Protect rules are gated on checks being verified, bypassed or exempt.",
    }),
  checks_exempt: z
    .boolean()
    .meta({
      description:
        'Whether the instance was created into Protect and so was never subject to the prerequisite checks at all.',
    }),
})

export type InstanceProtect = z.infer<typeof InstanceProtectSchema>

export const InstanceCommunicationSchema = z
  .object({
    object: z.literal('instance_communication'),
    blocked_country_codes: z
      .array(z.string())
      .meta({
        description:
          "ISO 3166-1 alpha-2 country codes that are blocked for SMS delivery on this instance. Codes that aren't recognized are silently dropped.",
      }),
  })
  .meta({
    description: 'Per-instance SMS communication settings, including the SMS country blocklist.',
  })

export type InstanceCommunication = z.infer<typeof InstanceCommunicationSchema>

export const OAuthApplicationSettingsSchema = z.object({
  object: z
    .literal('oauth_application_settings')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  dynamic_oauth_client_registration: z
    .boolean()
    .meta({
      description:
        'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
    }),
  dynamic_client_allowed_scopes: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
    })
    .exactOptional(),
  default_scopes: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .meta({
      description:
        'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Contains built-in keys and custom catalog keys. Null means Clerk-provided defaults. `advertised` does not affect eligibility. An empty input array is stored and returned as null.\n',
    }),
  oauth_jwt_access_tokens: z
    .boolean()
    .meta({
      description:
        'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
    }),
  aud_claim_enabled: z
    .boolean()
    .meta({
      description:
        'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
    }),
  aud_claim_refresh_backfill_enabled: z
    .boolean()
    .meta({
      description:
        'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
    }),
  pkce_required: z
    .boolean()
    .meta({
      description:
        'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
    }),
  revoke_oauth_grants_on_session_end: z
    .boolean()
    .meta({
      description:
        "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
    }),
  client_id_metadata_documents_advertised: z
    .boolean()
    .meta({
      description:
        'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
    }),
  client_id_metadata_documents_only_allow_pre_registered_clients: z
    .boolean()
    .meta({
      description:
        'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
    }),
  client_id_metadata_documents_block_implicitly_allowed_clients: z
    .boolean()
    .meta({
      description:
        'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
    }),
})

export type OAuthApplicationSettings = z.infer<typeof OAuthApplicationSettingsSchema>

export const OrganizationSettingsSchema = z.strictObject({
  object: z
    .literal('organization_settings')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  enabled: z.boolean(),
  max_allowed_memberships: z.int(),
  max_allowed_roles: z.int(),
  max_role_sets_allowed: z.int().exactOptional(),
  max_allowed_domains: z.int(),
  max_allowed_permissions: z
    .int()
    .meta({
      description: 'max_allowed_permissions is now a no-op, as permissions are now unlimited',
      deprecated: true,
    })
    .exactOptional(),
  creator_role: z
    .string()
    .meta({
      description: 'The role key that a user will be assigned after creating an organization.',
    }),
  admin_delete_enabled: z
    .boolean()
    .meta({
      description:
        'The default for whether an admin can delete an organization with the Frontend API.',
    }),
  domains_enabled: z.boolean(),
  slug_disabled: z.boolean().exactOptional(),
  domains_enrollment_modes: z.array(
    z.enum(['manual_invitation', 'automatic_invitation', 'automatic_suggestion']),
  ),
  domains_default_role: z
    .string()
    .meta({
      description:
        'The role key that it will be used in order to create an organization invitation or suggestion.',
    }),
  initial_role_set_key: z
    .string()
    .nullable()
    .meta({ description: 'The role set key that it will be used to create new organizations.' })
    .exactOptional(),
})

export type OrganizationSettings = z.infer<typeof OrganizationSettingsSchema>

export const SvixURLSchema = z.strictObject({ svix_url: z.string() })

export type SvixURL = z.infer<typeof SvixURLSchema>

export const JWTTemplateSchema = z.strictObject({
  object: z.literal('jwt_template'),
  id: z.string(),
  name: z.string(),
  claims: z.object({}),
  lifetime: z.int(),
  allowed_clock_skew: z.int(),
  custom_signing_key: z.boolean(),
  signing_algorithm: z.string(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
})

export type JWTTemplate = z.infer<typeof JWTTemplateSchema>

export const MachineWithoutScopedMachinesSchema = z.object({
  object: z.literal('machine'),
  id: z.string().meta({ description: 'Unique identifier for the machine.' }),
  name: z.string().min(1).max(255).meta({ description: 'The name of the machine.' }),
  instance_id: z.string().meta({ description: 'The ID of the instance this machine belongs to.' }),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.' }),
  default_token_ttl: z
    .int()
    .min(1)
    .default(3600)
    .meta({
      description: 'The default time-to-live (TTL) in seconds for tokens created by this machine.',
    })
    .exactOptional(),
})

export type MachineWithoutScopedMachines = z.infer<typeof MachineWithoutScopedMachinesSchema>

export const MachineSchema = z.intersection(
  MachineWithoutScopedMachinesSchema,
  z.object({
    scoped_machines: z
      .array(MachineWithoutScopedMachinesSchema)
      .meta({ description: 'Array of machines this machine has access to.' }),
  }),
)

export type Machine = z.infer<typeof MachineSchema>

export const MachineScopeSchema = z.object({
  object: z.literal('machine_scope'),
  from_machine_id: z
    .string()
    .meta({ description: 'The ID of the machine that has access to the target machine.' }),
  to_machine_id: z.string().meta({ description: 'The ID of the machine that is being accessed.' }),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.' }),
})

export type MachineScope = z.infer<typeof MachineScopeSchema>

export const OrganizationsSchema = z.strictObject({
  data: z.array(OrganizationSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of organizations\n' }),
})

export type Organizations = z.infer<typeof OrganizationsSchema>

export const ReassignmentMappingsSchema = z
  .record(z.string(), z.string())
  .meta({
    description: 'Mappings from source role keys to destination role keys for role reassignment',
  })

export type ReassignmentMappings = z.infer<typeof ReassignmentMappingsSchema>

export const OrganizationWithLogoSchema = z.intersection(
  OrganizationSchema,
  z.object({
    logo_url: z.string().meta({ deprecated: true }).exactOptional(),
    image_url: z.string(),
    has_image: z.boolean(),
  }),
)

export type OrganizationWithLogo = z.infer<typeof OrganizationWithLogoSchema>

export const OrganizationInvitationSchema = z
  .strictObject({
    object: z
      .literal('organization_invitation')
      .meta({
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    id: z.string(),
    email_address: z.string(),
    role: z.string(),
    role_name: z.string(),
    organization_id: z.string().exactOptional(),
    inviter_id: z.string().nullable(),
    public_inviter_data: OrganizationInvitationPublicUserDataSchema,
    status: z.string().exactOptional(),
    public_metadata: z.any(),
    private_metadata: z.any().exactOptional(),
    url: z.string().nullable(),
    expires_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Unix timestamp of expiration.' }),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of creation.' }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of last update.' }),
  })
  .meta({ description: 'An organization invitation' })

export type OrganizationInvitation = z.infer<typeof OrganizationInvitationSchema>

export const OrganizationInvitationsSchema = z.strictObject({
  data: z.array(OrganizationInvitationSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of organization invitations\n' }),
})

export type OrganizationInvitations = z.infer<typeof OrganizationInvitationsSchema>

export const PermissionSchema = z.object({
  object: z.literal('permission'),
  id: z.string(),
  name: z.string(),
  key: z.string(),
  description: z.string(),
  type: z.string(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
})

export type Permission = z.infer<typeof PermissionSchema>

export const RoleSchema = z.strictObject({
  object: z.literal('role'),
  id: z.string(),
  name: z.string(),
  key: z.string(),
  description: z.string().nullable(),
  is_creator_eligible: z
    .boolean()
    .meta({ description: 'Whether this role is eligible to be an organization creator role' }),
  permissions: z.array(PermissionSchema),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
})

export type Role = z.infer<typeof RoleSchema>

export const RolesSchema = z.strictObject({
  data: z.array(RoleSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of roles\n' }),
})

export type Roles = z.infer<typeof RolesSchema>

export const OrganizationDomainVerificationSchema = z
  .object({
    status: z
      .string()
      .meta({
        description:
          'Status of the verification. It can be `unverified`, `verified`, `failed`, or `expired`.',
      }),
    strategy: z.string().meta({ description: 'Name of the strategy used to verify the domain' }),
    attempts: z
      .int()
      .nullable()
      .meta({ description: 'How many attempts have been made to verify the domain' }),
    expire_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Unix timestamp of when the verification will expire' }),
    verified_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'Unix timestamp of when ownership was verified. Only populated on `ownership_verification`; null on `affiliation_verification`.\n',
      }),
  })
  .meta({ description: 'The verification object from an organization domain' })

export type OrganizationDomainVerification = z.infer<typeof OrganizationDomainVerificationSchema>

export const OrganizationDomainSchema = z
  .object({
    object: z
      .literal('organization_domain')
      .meta({
        description:
          "String representing the object's type. Objects of the same type share the same value. Always `organization_domain`\n",
      }),
    id: z.string().meta({ description: 'Unique identifier for the organization domain' }),
    organization_id: z.string().meta({ description: 'Unique identifier for the organization' }),
    name: z.string().meta({ description: 'Name of the organization domain' }),
    enrollment_mode: z
      .enum(['manual_invitation', 'automatic_invitation', 'automatic_suggestion', 'enterprise_sso'])
      .meta({ description: 'Mode of enrollment for the domain' }),
    affiliation_email_address: z
      .string()
      .nullable()
      .meta({ description: 'Affiliation email address for the domain, if available.' }),
    affiliation_verification: OrganizationDomainVerificationSchema.nullable().meta({
      description:
        'Verification details for the user-facing affiliation between the domain and the organization (e.g. affiliation_email_code).\n',
    }),
    ownership_verification: OrganizationDomainVerificationSchema.nullable().meta({
      description:
        'Verification details for the underlying DNS domain ownership proof (TXT challenge or dashboard override). Null until ownership has been attempted.\n',
    }),
    verification: OrganizationDomainVerificationSchema.nullable().meta({
      description:
        'Deprecated alias for `affiliation_verification`. Kept for backward compatibility on the current API version; will be removed in the next API version. Prefer `affiliation_verification`.\n',
      deprecated: true,
    }),
    total_pending_invitations: z
      .int32()
      .meta({ description: 'Total number of pending invitations associated with this domain' }),
    total_pending_suggestions: z
      .int32()
      .meta({ description: 'Total number of pending suggestions associated with this domain' }),
    public_organization_data: OrganizationInvitationPublicOrganizationDataSchema.nullable()
      .meta({ description: 'Public organization data associated with this domain' })
      .exactOptional(),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp when the domain was created' }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of the last update to the domain' }),
  })
  .meta({ description: 'An organization domain' })

export type OrganizationDomain = z.infer<typeof OrganizationDomainSchema>

export const OrganizationDomainsSchema = z.strictObject({
  data: z.array(OrganizationDomainSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of organization domains\n' }),
})

export type OrganizationDomains = z.infer<typeof OrganizationDomainsSchema>

export const ProxyCheckSchema = z.strictObject({
  object: z.literal('proxy_check'),
  id: z.string(),
  domain_id: z.string(),
  last_run_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp of last run.\n' }),
  proxy_url: z.string(),
  successful: z.boolean(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
})

export type ProxyCheck = z.infer<typeof ProxyCheckSchema>

export const RedirectURLSchema = z.strictObject({
  object: z.literal('redirect_url'),
  id: z.string(),
  url: z.string(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
})

export type RedirectURL = z.infer<typeof RedirectURLSchema>

export const SignInTokenSchema = z.strictObject({
  object: z.literal('sign_in_token'),
  id: z.string(),
  status: z.enum(['pending', 'accepted', 'revoked']),
  user_id: z.string(),
  token: z.string().exactOptional(),
  url: z.string().nullable().exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
})

export type SignInToken = z.infer<typeof SignInTokenSchema>

export const SignUpVerificationSchema = z
  .looseObject({
    next_action: z.enum(['needs_prepare', 'needs_attempt', '']).exactOptional(),
    supported_strategies: z.array(z.string()).exactOptional(),
  })
  .nullable()

export type SignUpVerification = z.infer<typeof SignUpVerificationSchema>

export const SignUpVerificationsSchema = z.strictObject({
  email_address: SignUpVerificationSchema,
  phone_number: SignUpVerificationSchema,
  web3_wallet: SignUpVerificationSchema,
  external_account: z.object({}).nullable(),
})

export type SignUpVerifications = z.infer<typeof SignUpVerificationsSchema>

export const SignUpSchema = z.strictObject({
  object: z.literal('sign_up_attempt'),
  id: z.string(),
  status: z.enum(['missing_requirements', 'complete', 'abandoned']),
  required_fields: z.array(z.string()),
  optional_fields: z.array(z.string()),
  missing_fields: z.array(z.string()),
  unverified_fields: z.array(z.string()),
  verifications: SignUpVerificationsSchema,
  username: z.string().nullable(),
  email_address: z.string().nullable(),
  phone_number: z.string().nullable(),
  web3_wallet: z.string().nullable(),
  password_enabled: z.boolean(),
  first_name: z.string().nullable(),
  last_name: z.string().nullable(),
  unsafe_metadata: z.any().exactOptional(),
  public_metadata: z.any().exactOptional(),
  custom_action: z.boolean(),
  external_id: z.string().nullable(),
  created_session_id: z.string().nullable(),
  created_user_id: z.string().nullable(),
  abandon_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Unix timestamp at which the user abandoned the sign up attempt.\n',
      examples: [1700690400000],
    }),
  legal_accepted_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description: 'Unix timestamp at which the user accepted the legal requirements.\n',
      examples: [1700690400000],
    }),
  timezone: z
    .string()
    .nullable()
    .meta({
      description: 'The IANA timezone associated with the sign-up attempt.',
      examples: ['America/New_York'],
    })
    .exactOptional(),
  locale: z
    .string()
    .nullable()
    .meta({
      description: 'The user locale preference for the sign-up specified as a BCP-47 language tag.',
      examples: ['en-US'],
    })
    .exactOptional(),
  external_account: z.object({}).meta({ deprecated: true }).exactOptional(),
})

export type SignUp = z.infer<typeof SignUpSchema>

export const OAuthApplicationClientIDMetadataDocumentDetailsSchema = z
  .object({
    pre_registered: z
      .boolean()
      .meta({
        description:
          "True when the client was pre-registered through the Dashboard or the Backend API. False when Clerk provisioned it on the client's first OAuth flow.\n",
      }),
    status: z
      .enum(['explicitly_allowed', 'implicitly_allowed', 'blocked'])
      .meta({
        description:
          'Whether the instance currently admits the client. Pre-registered clients are `explicitly_allowed`. Other clients are `blocked` when the instance blocks implicitly allowed clients, and `implicitly_allowed` otherwise.\n',
      }),
    metadata_status: z
      .enum(['ok', 'error', 'metadata_unavailable'])
      .meta({
        description:
          'The outcome of the last metadata document fetch, or `metadata_unavailable` when no fetched document backs the client.\n',
      }),
    metadata_fetched_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'Unix timestamp in milliseconds of the last successful metadata document fetch.\n',
      }),
    metadata_error: z
      .string()
      .nullable()
      .meta({
        description:
          'Why the last metadata document fetch failed, when `metadata_status` is `error`.\n',
      }),
  })
  .meta({
    description:
      'The admission and metadata state of a client identified by a Client ID Metadata Document. Null unless `client_id_metadata_document` is true.\n',
  })

export type OAuthApplicationClientIDMetadataDocumentDetails = z.infer<
  typeof OAuthApplicationClientIDMetadataDocumentDetailsSchema
>

export const OAuthApplicationSchema = z.object({
  object: z.literal('oauth_application'),
  id: z.string(),
  instance_id: z.string(),
  name: z.string(),
  client_id: z.string(),
  client_uri: z.string().nullable(),
  client_image_url: z
    .string()
    .nullable()
    .meta({
      description:
        "The URL of the application's logo. For a client identified by a Client ID Metadata Document, this is the copy of the document's `logo_uri` that Clerk imports and hosts. Clerk starts the import when the client is registered or first starts an OAuth flow, and this is null until the import finishes.\n",
    }),
  dynamically_registered: z.boolean(),
  client_id_metadata_document: z
    .boolean()
    .meta({
      description:
        "True when `client_id` is the HTTPS URL of the client's Client ID Metadata Document (CIMD) rather than an identifier Clerk generated. The metadata document defines the client's redirect URIs. Clerk always makes these clients public, with PKCE and the consent screen required.\n",
    }),
  client_id_metadata_document_details:
    OAuthApplicationClientIDMetadataDocumentDetailsSchema.nullable(),
  consent_screen_enabled: z.boolean(),
  pkce_required: z.boolean(),
  audience_uri: z
    .string()
    .nullable()
    .meta({
      description:
        'The active application audience URI, whose registry identity is permanently reserved to this application.',
    }),
  token_exchange_enabled: z
    .boolean()
    .meta({
      description:
        'Whether this confidential application accepts token exchanges from its active audience.',
    }),
  device_authorization_grant_enabled: z.boolean(),
  public: z.boolean(),
  scopes: z
    .string()
    .meta({
      description:
        'The complete scope ceiling for the OAuth application, as a space-delimited list of built-in and assigned custom scope keys.\n',
    }),
  redirect_uris: z.array(z.string()),
  callback_url: z
    .string()
    .meta({ description: 'Deprecated: Use redirect_uris instead.\n', deprecated: true }),
  authorize_url: z.string(),
  token_fetch_url: z.string(),
  user_info_url: z.string(),
  discovery_url: z.string(),
  token_introspection_url: z.string(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
})

export type OAuthApplication = z.infer<typeof OAuthApplicationSchema>

export const OAuthApplicationsSchema = z.strictObject({
  data: z.array(OAuthApplicationSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of OAuth applications\n' }),
})

export type OAuthApplications = z.infer<typeof OAuthApplicationsSchema>

export const OAuthApplicationWithSecretSchema = z.intersection(
  OAuthApplicationSchema,
  z.object({
    client_secret: z.string().meta({ description: 'Empty if public client.\n' }).exactOptional(),
  }),
)

export type OAuthApplicationWithSecret = z.infer<typeof OAuthApplicationWithSecretSchema>

export const SAMLConnectionAttributeMappingSchema = z.strictObject({
  user_id: z.string(),
  email_address: z.string(),
  first_name: z.string(),
  last_name: z.string(),
})

export type SAMLConnectionAttributeMapping = z.infer<typeof SAMLConnectionAttributeMappingSchema>

export const SAMLConnectionLoginHintSchema = z
  .strictObject({
    mode: z
      .enum(['email_address', 'custom_attribute', 'off'])
      .meta({ description: 'Controls the login_hint sent to the IdP on SSO sign-in' }),
    source: z
      .string()
      .meta({
        description:
          'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the login_hint sent to the IdP on SSO sign-in' })

export type SAMLConnectionLoginHint = z.infer<typeof SAMLConnectionLoginHintSchema>

export const SAMLConnectionSchema = z.union([z.any(), z.any()])

export type SAMLConnection = z.infer<typeof SAMLConnectionSchema>

export const SAMLConnectionsSchema = z.strictObject({
  data: z.array(SAMLConnectionSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of SAML Connections\n' }),
})

export type SAMLConnections = z.infer<typeof SAMLConnectionsSchema>

export const EnterpriseConnectionSchema = z.object({
  object: z.literal('enterprise_connection'),
  id: z.string().meta({ description: 'The enterprise connection ID' }),
  name: z.string().meta({ description: 'The display name of the connection' }),
  provider: z.string(),
  logo_public_url: z.string().nullable().exactOptional(),
  active: z.boolean().meta({ description: 'Whether the enterprise connection is active' }),
  domains: z
    .array(z.string())
    .meta({ description: 'Domains associated with the enterprise connection' }),
  organization_id: z
    .string()
    .nullable()
    .meta({ description: 'Organization ID when the connection is linked to an organization' })
    .exactOptional(),
  sync_user_attributes: z
    .boolean()
    .meta({ description: "Controls whether to update the user's attributes on each sign-in" })
    .exactOptional(),
  disable_additional_identifications: z
    .boolean()
    .meta({
      description:
        'When true, users cannot add additional identifications when using this connection',
    })
    .exactOptional(),
  allow_organization_account_linking: z
    .boolean()
    .meta({
      description: 'Whether this connection supports account linking via organization membership',
    })
    .exactOptional(),
  custom_attributes: z
    .array(
      z.strictObject({
        name: z.string().meta({ description: 'Display name for the custom attribute' }),
        key: z
          .string()
          .meta({
            description:
              "Key used to store the attribute in the user's public/private/unsafe metadata",
          }),
        sso_path: z
          .string()
          .meta({
            description:
              'Path to extract the attribute value from SSO claims (SAML assertions or OIDC claims)',
          })
          .exactOptional(),
        scim_path: z
          .string()
          .meta({
            description: 'GJSON path to extract the attribute value from SCIM user resources',
          })
          .exactOptional(),
        directory_path: z
          .string()
          .meta({
            description:
              'GJSON path to extract the attribute value from directory sync user resources. Same value as `scim_path`.',
          })
          .exactOptional(),
        multi_valued: z
          .boolean()
          .meta({
            description:
              'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning",
    })
    .exactOptional(),
  saml_connection: z
    .object({
      id: z.string().meta({ description: 'SAML connection ID' }).exactOptional(),
      name: z.string().meta({ description: 'SAML connection display name' }).exactOptional(),
      idp_entity_id: z
        .string()
        .nullable()
        .meta({ description: 'IdP entity ID (optional, when connection details are loaded)' })
        .exactOptional(),
      idp_sso_url: z
        .string()
        .nullable()
        .meta({ description: 'IdP SSO URL (optional, when connection details are loaded)' })
        .exactOptional(),
      idp_certificate: z
        .string()
        .nullable()
        .meta({
          description:
            'Primary IdP X.509 signing certificate (optional, when connection details are loaded)',
        })
        .exactOptional(),
      idp_certificate_issued_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({
          description: "Unix timestamp (milliseconds) of the primary certificate's X.509 NotBefore",
        })
        .exactOptional(),
      idp_certificate_expires_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({
          description: "Unix timestamp (milliseconds) of the primary certificate's X.509 NotAfter",
        })
        .exactOptional(),
      idp_certificates: z
        .array(
          z.object({
            certificate: z
              .string()
              .meta({ description: 'The X.509 certificate, base64 DER without PEM armor' }),
            issued_at: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'Unix timestamp (milliseconds) of the X.509 NotBefore' }),
            expires_at: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'Unix timestamp (milliseconds) of the X.509 NotAfter' }),
          }),
        )
        .meta({
          description:
            'Every IdP signing certificate the connection trusts, primary first. A SAML response verifies against any of them.\n',
        })
        .exactOptional(),
      idp_metadata_url: z
        .string()
        .nullable()
        .meta({ description: 'IdP metadata URL (optional, when connection details are loaded)' })
        .exactOptional(),
      acs_url: z
        .string()
        .nullable()
        .meta({ description: 'Assertion Consumer Service URL' })
        .exactOptional(),
      sp_entity_id: z
        .string()
        .nullable()
        .meta({ description: 'Service Provider entity ID' })
        .exactOptional(),
      sp_metadata_url: z
        .string()
        .nullable()
        .meta({ description: 'Service Provider metadata URL' })
        .exactOptional(),
      active: z
        .boolean()
        .meta({ description: 'Whether the SAML connection is active' })
        .exactOptional(),
      allow_idp_initiated: z
        .boolean()
        .meta({ description: 'Whether IdP-initiated SSO is allowed' })
        .exactOptional(),
      allow_subdomains: z
        .boolean()
        .meta({ description: 'Whether subdomains are allowed for domain matching' })
        .exactOptional(),
      force_authn: z
        .boolean()
        .meta({ description: 'Whether to force re-authentication' })
        .exactOptional(),
      login_hint: z
        .object({
          mode: z
            .enum(['email_address', 'custom_attribute', 'off'])
            .meta({ description: 'Controls the login_hint sent to the IdP on SSO sign-in' }),
          source: z
            .string()
            .meta({
              description:
                'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
            })
            .exactOptional(),
        })
        .meta({ description: 'Configuration for the login_hint sent to the IdP on SSO sign-in' })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'Present when the enterprise connection uses SAML' })
    .exactOptional(),
  oauth_config: z
    .object({
      id: z.string().meta({ description: 'OAuth config ID' }).exactOptional(),
      name: z.string().meta({ description: 'Custom OIDC provider display name' }).exactOptional(),
      provider_key: z
        .string()
        .meta({
          description: 'OAuth provider key (e.g. oidc_custom, oidc_ghe_*, oidc_gitlab_ent_*)',
        })
        .exactOptional(),
      client_id: z.string().nullable().meta({ description: 'OAuth client ID' }).exactOptional(),
      discovery_url: z
        .string()
        .nullable()
        .meta({ description: 'OIDC discovery URL' })
        .exactOptional(),
      auth_url: z
        .string()
        .nullable()
        .meta({
          description:
            'OAuth authorization endpoint URL (present when configured or resolved from discovery)',
        })
        .exactOptional(),
      token_url: z
        .string()
        .nullable()
        .meta({
          description:
            'OAuth token endpoint URL (present when configured or resolved from discovery)',
        })
        .exactOptional(),
      user_info_url: z
        .string()
        .nullable()
        .meta({
          description:
            'OIDC userinfo endpoint URL (present when configured or resolved from discovery)',
        })
        .exactOptional(),
      requires_pkce: z
        .boolean()
        .meta({ description: 'Whether PKCE is required for this OAuth client' })
        .exactOptional(),
      logo_public_url: z
        .string()
        .nullable()
        .meta({ description: 'Logo URL for the provider' })
        .exactOptional(),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix timestamp in milliseconds when the config was created' })
        .exactOptional(),
      updated_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix timestamp in milliseconds when the config was last updated' })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'Present when the enterprise connection uses OIDC or EASIE' })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp in milliseconds when the connection was created' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp in milliseconds when the connection was last updated' }),
})

export type EnterpriseConnection = z.infer<typeof EnterpriseConnectionSchema>

export const EnterpriseConnectionsSchema = z.strictObject({
  data: z.array(EnterpriseConnectionSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of enterprise connections' }),
})

export type EnterpriseConnections = z.infer<typeof EnterpriseConnectionsSchema>

export const EnterpriseConnectionTestRunSchema = z.strictObject({
  id: z.string().meta({ description: 'The test run ID' }),
  status: z
    .enum(['pending', 'success', 'failed'])
    .meta({ description: 'The status of the test run' }),
  connection_type: z
    .enum(['saml', 'oauth'])
    .meta({ description: 'The type of enterprise connection the test run was performed against' }),
  parsed_user_info: z
    .strictObject({
      email_address: z.string().exactOptional(),
      first_name: z.string().exactOptional(),
      last_name: z.string().exactOptional(),
      user_id: z.string().exactOptional(),
    })
    .nullable()
    .meta({ description: 'The user information parsed from the IdP response' })
    .exactOptional(),
  logs: z
    .array(
      z.strictObject({
        level: z.string(),
        code: z.string().exactOptional(),
        short_message: z.string().exactOptional(),
        message: z.string(),
      }),
    )
    .meta({ description: 'Log entries captured during the test run' })
    .exactOptional(),
  saml: z
    .strictObject({
      saml_request: z.string().exactOptional(),
      saml_response: z.string().exactOptional(),
      relay_state: z.string().exactOptional(),
    })
    .nullable()
    .meta({ description: 'SAML-specific metadata, present for SAML connections' })
    .exactOptional(),
  oauth: z
    .strictObject({
      id_token: z.string().exactOptional(),
      access_token: z.string().exactOptional(),
      user_info: z.string().exactOptional(),
    })
    .nullable()
    .meta({ description: 'OAuth-specific metadata, present for OIDC connections' })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp in milliseconds when the test run was created' }),
})

export type EnterpriseConnectionTestRun = z.infer<typeof EnterpriseConnectionTestRunSchema>

export const EnterpriseConnectionTestRunsSchema = z.strictObject({
  data: z.array(EnterpriseConnectionTestRunSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of test runs' }),
})

export type EnterpriseConnectionTestRuns = z.infer<typeof EnterpriseConnectionTestRunsSchema>

export const EnterpriseConnectionTestRunResponseSchema = z.strictObject({
  url: z
    .string()
    .meta({ description: 'A short-lived URL that can be used to initiate the test run flow' }),
})

export type EnterpriseConnectionTestRunResponse = z.infer<
  typeof EnterpriseConnectionTestRunResponseSchema
>

export const TestingTokenSchema = z.object({
  object: z.literal('testing_token'),
  token: z
    .string()
    .meta({
      description:
        'The actual token. This value is meant to be passed in the `__clerk_testing_token` query parameter with requests to the Frontend API.',
      examples: ['1713877200-c_2J2MvPu9PnXcuhbPZNao0LOXqK9A7YrnBn0HmIWxy'],
    }),
  expires_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: "Unix timestamp of the token's expiration time.\n",
      examples: [1713880800],
    }),
})

export type TestingToken = z.infer<typeof TestingTokenSchema>

export const WaitlistEntrySchema = z.strictObject({
  object: z.literal('waitlist_entry'),
  id: z.string(),
  email_address: z.email(),
  status: z.enum(['pending', 'invited', 'rejected', 'completed']).meta({ examples: ['pending'] }),
  is_locked: z
    .boolean()
    .meta({
      description:
        'Indicates if the waitlist entry is locked. Locked entries are being processed in a batch action and are unavailable for other actions.\n',
    })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of creation.\n' }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last update.\n' }),
  invitation: InvitationSchema.nullable().exactOptional(),
})

export type WaitlistEntry = z.infer<typeof WaitlistEntrySchema>

export const PaginatedCommercePlanResponseSchema = z.strictObject({
  data: z.array(CommercePlanSchema).meta({ description: 'Array of commerce plans.' }),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of commerce plans.' }),
})

export type PaginatedCommercePlanResponse = z.infer<typeof PaginatedCommercePlanResponseSchema>

export const PaginatedCommerceSubscriptionItemResponseSchema = z.strictObject({
  data: z
    .array(CommerceSubscriptionItemSchema)
    .meta({ description: 'Array of commerce subscription items.' }),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of commerce subscription items.' }),
})

export type PaginatedCommerceSubscriptionItemResponse = z.infer<
  typeof PaginatedCommerceSubscriptionItemResponseSchema
>

export const ExtendFreeTrialRequestSchema = z.strictObject({
  extend_to: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'RFC3339 timestamp to extend the free trial to.\nMust be in the future and not more than 365 days from now.',
      examples: ['2026-01-08T00:00:00Z'],
    }),
})

export type ExtendFreeTrialRequest = z.infer<typeof ExtendFreeTrialRequestSchema>

export const PriceTransitionRequestSchema = z.strictObject({
  from_price_id: z.string().meta({ description: 'The current price ID of the subscription item.' }),
  to_price_id: z.string().meta({ description: 'The target price ID to transition to.' }),
})

export type PriceTransitionRequest = z.infer<typeof PriceTransitionRequestSchema>

export const BillingPriceResponseSchema = z.strictObject({
  object: z
    .literal('commerce_price')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  id: z.string().meta({ description: 'Unique identifier for the price.' }),
  plan_id: z.string().meta({ description: 'Unique identifier for the associated plan.' }),
  instance_id: z.string().meta({ description: 'Unique identifier for the instance.' }),
  currency: z.string().meta({ description: 'The currency code (e.g., "USD").' }),
  currency_symbol: z.string().meta({ description: 'The currency symbol (e.g., "$").' }),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The amount in cents for the price.' }),
  annual_monthly_amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The monthly amount in cents when billed annually.' }),
  fee: CommerceMoneyResponseSchema.nullable(),
  annual_monthly_fee: CommerceMoneyResponseSchema.nullable(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description of the price.' })
    .exactOptional(),
  is_default: z
    .boolean()
    .meta({ description: 'Whether this price is the default price for its plan.' }),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp (milliseconds) of creation.' }),
  supported_billing_periods: z
    .enum(['month', 'annual', 'both'])
    .meta({ description: 'Which billing periods this price supports.' }),
})

export type BillingPriceResponse = z.infer<typeof BillingPriceResponseSchema>

export const CommercePriceTransitionDetailsSchema = z.strictObject({
  previous_plan: CommercePlanSchema,
  previous_price: BillingPriceResponseSchema,
  effective_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp (milliseconds) when the new price takes effect.' }),
  effective_mode: z
    .enum(['immediate', 'end_of_period'])
    .meta({ description: 'When the new price takes effect.' }),
  next_billing_date: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Unix timestamp (milliseconds) for the next billing date.' })
    .exactOptional(),
  charged_immediately: z.boolean().meta({ description: 'Whether an immediate charge was made.' }),
  immediate_charge: CommerceMoneyResponseSchema.nullable()
    .meta({ description: 'Amount charged immediately, if any.' })
    .exactOptional(),
  previous_subscription_item_status: z
    .enum(['canceled', 'ended', 'abandoned'])
    .meta({ description: 'The status of the previous subscription item after transition.' }),
  previous_subscription_item_id: z
    .string()
    .meta({ description: 'The ID of the previous subscription item.' }),
})

export type CommercePriceTransitionDetails = z.infer<typeof CommercePriceTransitionDetailsSchema>

export const CommercePriceTransitionResponseSchema = z.strictObject({
  object: z
    .literal('commerce_price_transition')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  subscription_item: CommerceSubscriptionItemSchema,
  transition: CommercePriceTransitionDetailsSchema,
})

export type CommercePriceTransitionResponse = z.infer<typeof CommercePriceTransitionResponseSchema>

export const ApplyCommerceDiscountRequestSchema = z.strictObject({
  discount_id: z
    .string()
    .meta({ description: 'The ID of the discount to apply to the subscription item.' }),
})

export type ApplyCommerceDiscountRequest = z.infer<typeof ApplyCommerceDiscountRequestSchema>

export const CommerceDiscountRedemptionResponseSchema = z.strictObject({
  object: z
    .literal('commerce_discount_redemption')
    .meta({
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  id: z.string().meta({ description: 'Unique identifier for the discount redemption.' }),
  subscription_item_id: z
    .string()
    .meta({
      description: 'Unique identifier for the subscription item the discount was applied to.',
    }),
  discount_id: z
    .string()
    .meta({ description: 'Unique identifier for the discount that was applied.' }),
  name: z.string().meta({ description: 'The display name of the discount.' }).exactOptional(),
  source: z
    .enum(['promotion', 'manual', 'promo_code'])
    .meta({ description: 'How the discount was applied to the subscription item.' }),
  promo_code: z
    .string()
    .meta({ description: 'The promo code used to redeem the discount, when applicable.' })
    .exactOptional(),
  effect: z
    .enum(['percentage', 'fixed_amount'])
    .meta({ description: 'The snapshotted discount effect.' })
    .exactOptional(),
  percent_off: z
    .number()
    .nullable()
    .meta({ description: 'Percent off when the effect is percentage.' })
    .exactOptional(),
  amount_off: CommerceMoneyResponseSchema.nullable()
    .meta({ description: 'Fixed amount off when the effect is fixed_amount.' })
    .exactOptional(),
  amount: CommerceMoneyResponseSchema.nullable()
    .meta({
      description:
        "How much this discount takes off the subscription item's next renewal charge.\nPresent for either effect when next-payment data is available.",
    })
    .exactOptional(),
  cycles_remaining: z
    .int32()
    .nullable()
    .meta({
      description:
        'Remaining billing cycles the discount applies to. Null means the discount lasts forever.',
    }),
  cycles_applied: z
    .int32()
    .meta({ description: 'Number of billing cycles the discount has already been applied to.' }),
  status: z
    .enum(['active', 'exhausted', 'removed'])
    .meta({ description: 'Current status of the discount redemption.' })
    .exactOptional(),
  redeemed_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp (in milliseconds) when the discount was redeemed.' }),
  redeemed_by: z
    .string()
    .nullable()
    .meta({ description: 'Identifier of the actor that redeemed the discount, when available.' }),
})

export type CommerceDiscountRedemptionResponse = z.infer<
  typeof CommerceDiscountRedemptionResponseSchema
>

export const PermissionsSchema = z.strictObject({
  data: z.array(PermissionSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of permissions\n' }),
})

export type Permissions = z.infer<typeof PermissionsSchema>

export const RoleSetItemSchema = z
  .strictObject({
    object: z.literal('role_set_item'),
    id: z.string().meta({ description: 'The unique identifier of the role' }),
    name: z.string().meta({ description: 'The name of the role' }),
    key: z.string().meta({ description: 'The key of the role (e.g., "org:admin", "org:member")' }),
    description: z.string().nullable().meta({ description: 'Optional description of the role' }),
    members_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'The number of members assigned to this role within the role set' })
      .exactOptional(),
    has_members: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether this role has any members assigned within the role set' })
      .exactOptional(),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of role creation' }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of last role update' }),
  })
  .meta({ description: 'A role within a role set' })

export type RoleSetItem = z.infer<typeof RoleSetItemSchema>

export const RoleSetMigrationSchema = z
  .strictObject({
    object: z.literal('role_set_migration'),
    id: z.string().meta({ description: 'The unique identifier of the migration' }),
    organization_id: z
      .string()
      .nullable()
      .meta({
        description: 'The organization ID if the migration is scoped to a specific organization',
      })
      .exactOptional(),
    instance_id: z.string().meta({ description: 'The instance ID this migration belongs to' }),
    source_role_set_id: z
      .string()
      .meta({ description: 'The ID of the source role set being migrated from' }),
    dest_role_set_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the destination role set being migrated to' })
      .exactOptional(),
    trigger_type: z
      .string()
      .meta({
        description: 'What triggered this migration (e.g., "role_set_deletion", "role_removal")',
      }),
    status: z
      .string()
      .meta({
        description:
          'Current status of the migration (e.g., "enqueued", "in_progress", "completed")',
      }),
    migrated_members: z
      .int()
      .meta({ description: 'Number of members that have been migrated so far' }),
    mappings: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Role key mappings from source to destination roles' })
      .exactOptional(),
    started_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Unix timestamp when the migration started' })
      .exactOptional(),
    completed_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Unix timestamp when the migration completed' })
      .exactOptional(),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of migration creation' }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of last migration update' }),
  })
  .meta({ description: 'Information about an ongoing role set migration' })

export type RoleSetMigration = z.infer<typeof RoleSetMigrationSchema>

export const RoleSetSchema = z
  .strictObject({
    object: z.literal('role_set'),
    id: z.string().meta({ description: 'The unique identifier of the role set' }),
    name: z.string().meta({ description: 'The name of the role set' }),
    key: z
      .string()
      .meta({ description: 'A unique key for the role set (e.g., "role_set:default")' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Optional description of the role set' }),
    roles: z.array(RoleSetItemSchema).meta({ description: 'The list of roles in this role set' }),
    default_role: RoleSetItemSchema.nullable()
      .meta({ description: 'The default role assigned to new organization members' })
      .exactOptional(),
    creator_role: RoleSetItemSchema.nullable()
      .meta({ description: 'The role assigned to the creator of an organization' })
      .exactOptional(),
    type: z
      .enum(['initial', 'custom'])
      .meta({ description: 'The type of the role set ("initial" or "custom")' }),
    role_set_migration: RoleSetMigrationSchema.nullable()
      .meta({
        description:
          'Active migration information, only present when status is "enqueued" or "in_progress"',
      })
      .exactOptional(),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of role set creation' }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of last role set update' }),
  })
  .meta({
    description:
      'A role set defines a collection of roles that can be assigned to organization members',
  })

export type RoleSet = z.infer<typeof RoleSetSchema>

export const RoleSetsSchema = z.strictObject({
  data: z.array(RoleSetSchema),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of role sets' }),
})

export type RoleSets = z.infer<typeof RoleSetsSchema>

export const LogApplicationContextSchema = z
  .object({
    id: z.string().nullable().meta({ description: 'The application ID.' }).exactOptional(),
    name: z.string().nullable().meta({ description: 'The application name.' }).exactOptional(),
  })
  .meta({ description: 'Application context information.' })

export type LogApplicationContext = z.infer<typeof LogApplicationContextSchema>

export const LogDomainContextSchema = z
  .object({
    id: z.string().nullable().meta({ description: 'The domain ID.' }).exactOptional(),
    name: z.string().nullable().meta({ description: 'The domain name.' }).exactOptional(),
  })
  .meta({ description: 'Domain context information.' })

export type LogDomainContext = z.infer<typeof LogDomainContextSchema>

export const LogEnvironmentContextSchema = z
  .object({
    type: z
      .string()
      .nullable()
      .meta({ description: 'The environment type (e.g., "development", "production").' })
      .exactOptional(),
    application: LogApplicationContextSchema.exactOptional(),
    domain: LogDomainContextSchema.exactOptional(),
    primary_domain: LogDomainContextSchema.exactOptional(),
  })
  .meta({ description: 'Environment context for the log event.' })

export type LogEnvironmentContext = z.infer<typeof LogEnvironmentContextSchema>

export const LogBrowserContextSchema = z
  .object({
    name: z.string().nullable().meta({ description: 'The browser name.' }).exactOptional(),
    version: z.string().nullable().meta({ description: 'The browser version.' }).exactOptional(),
  })
  .meta({ description: 'Browser information.' })

export type LogBrowserContext = z.infer<typeof LogBrowserContextSchema>

export const LogLocationContextSchema = z
  .object({
    city: z.string().nullable().meta({ description: 'The city name.' }).exactOptional(),
    country: z
      .string()
      .nullable()
      .meta({ description: 'The country, as recorded for the event.' })
      .exactOptional(),
    country_code: z
      .string()
      .meta({
        description:
          'The ISO 3166-1 alpha-2 code of `country`. Omitted when the\ncountry cannot be resolved to a known code.',
        examples: ['US'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Geographic location information.' })

export type LogLocationContext = z.infer<typeof LogLocationContextSchema>

export const LogDeviceContextSchema = z
  .object({
    ip_address: z
      .string()
      .nullable()
      .meta({ description: 'The IP address of the client.' })
      .exactOptional(),
    user_agent: z
      .string()
      .nullable()
      .meta({ description: 'The user agent string of the client.' })
      .exactOptional(),
    browser: LogBrowserContextSchema.exactOptional(),
    device_type: z
      .string()
      .nullable()
      .meta({ description: 'The type of device (e.g., "desktop", "mobile", "tablet").' })
      .exactOptional(),
    is_mobile: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the device is a mobile device.' })
      .exactOptional(),
    location: LogLocationContextSchema.exactOptional(),
    clerk_js_version: z
      .string()
      .nullable()
      .meta({ description: 'The version of Clerk.js used by the client.' })
      .exactOptional(),
    is_native: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the client is a native application.' })
      .exactOptional(),
  })
  .meta({ description: 'Device information for the log event.' })

export type LogDeviceContext = z.infer<typeof LogDeviceContextSchema>

export const LogContextSchema = z
  .object({
    environment: LogEnvironmentContextSchema.exactOptional(),
    device: LogDeviceContextSchema.nullable().exactOptional(),
  })
  .meta({
    description: 'Context information about the environment and device where the event occurred.',
  })

export type LogContext = z.infer<typeof LogContextSchema>

export const LogSchema = z
  .object({
    object: z
      .string()
      .meta({
        description: 'String representing the object\'s type. Always "log".',
        examples: ['log'],
      }),
    id: z.uuid().meta({ description: 'Unique identifier for the log event.' }),
    event_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The timestamp when the event occurred (Unix timestamp in milliseconds).',
      }),
    actor: z
      .string()
      .meta({
        description:
          'The ID of whoever triggered the event. `actor_type` says what kind\nof principal it is: an end user, a Clerk Dashboard user, an\ninstance key, an API key, an integration, or Clerk itself. In an\nimpersonated session, it is the impersonated user and\n`impersonator` holds whoever started the impersonation.',
      }),
    actor_type: z
      .string()
      .meta({
        description:
          'The kind of principal the `actor` identifies, classified when the\nevent was recorded: `user` (an end user of your application),\n`dashboard_user` (a member of your Clerk Dashboard workspace),\n`instance_key`, `api_key`, `integration`, or `clerk_system`.',
        examples: ['dashboard_user'],
      })
      .exactOptional(),
    impersonator: z
      .object({
        user_id: z
          .string()
          .nullable()
          .meta({ description: 'The user ID of the impersonator.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'The impersonator that performed the action.' })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          "The ID of the resource the event is about, such as a user or an\norganization. A change to a child record, such as an email address\nor a membership, uses the ID of its parent user or organization.\nEvents that affect several resources use their lowest common\nparent, and side effects use the primary resource's subject. The\ninstance ID is used when nothing more specific applies.\nEvents in the same flow can have different subjects; use\n`group_id` to follow a flow.",
      }),
    type: z.string().meta({ description: 'The type of the log event.' }),
    client_id: z
      .string()
      .nullable()
      .meta({
        description: 'The client ID of the request. Set on FAPI requests, unset on BAPI requests.',
      })
      .exactOptional(),
    source: z
      .string()
      .nullable()
      .meta({ description: 'The source service that generated the event.' }),
    session_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the session the event occurred in, if any.' })
      .exactOptional(),
    trace_id: z
      .string()
      .meta({ description: 'Trace ID for distributed tracing (32 hex characters).' }),
    span_id: z
      .string()
      .meta({ description: 'Span ID for distributed tracing (16 hex characters).' }),
    parent_span_id: z
      .string()
      .nullable()
      .meta({ description: 'Parent span ID for hierarchical tracing.' })
      .exactOptional(),
    event_context: LogContextSchema,
    group_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the event group (a flow such as a sign-in) the event\nbelongs to, e.g. a sign-in ID. Null for an event outside any group.',
      })
      .exactOptional(),
    group_type: z
      .string()
      .nullable()
      .meta({
        description:
          'The kind of event group the event belongs to, e.g. `sign_in`. Null for an event outside any group.',
      })
      .exactOptional(),
    group_started_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          "When the event's group started (Unix timestamp in milliseconds). Null for an event outside any group.",
      })
      .exactOptional(),
    payload: z
      .any()
      .meta({
        description:
          "Present only when the request selected payload fields via\n`payload_fields`. Partial by construction: contains just the\nrequested fields, keyed by their dot-paths, with fields absent\nfrom this event's payload omitted (an empty object when the\nevent carries none of them). Use the single-event endpoint for\nthe full payload.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A log entry representing a recorded event.' })

export type Log = z.infer<typeof LogSchema>

export const LogGroupSchema = z
  .object({
    object: z
      .literal('log_group')
      .meta({ description: 'String representing the object\'s type. Always "log_group".' }),
    group_id: z.string().meta({ description: "The group's ID, e.g. a sign-in ID." }),
    group_type: z
      .string()
      .meta({ description: 'The kind of flow the group collects, e.g. `sign_in`.' }),
    started_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the flow started (Unix timestamp in milliseconds). The list sorts groups by it.',
      }),
    event_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of events in the group.' }),
    matched_event_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "How many of the group's events matched the request's event filters. Present only when event filters were applied.",
      })
      .exactOptional(),
    status: z
      .string()
      .nullable()
      .meta({
        description:
          'How the flow ended: `completed`, `failed`, or `abandoned` when\nnothing concluded it before its abandon deadline passed (a\nsign-in or sign-up nobody finished). Null while the flow is still\ngoing.',
      }),
    status_label: z
      .string()
      .nullable()
      .meta({ description: 'A display label for `status`. Null when `status` is.' }),
    subject: z
      .string()
      .meta({
        description:
          "Who the flow is about: the user ID of the latest event in the\ngroup whose subject is a user, or, when the flow never\nidentified a user, the first event's subject (usually the\ninstance ID). Unlike `first_event.subject`, it names the user\neven when the flow started before the user was known.",
      }),
    first_event: LogSchema.nullable().meta({
      description:
        "The group's first log, even when event filters left it out of\n`events`, for showing how the flow started (subject, IP,\nlocation).",
    }),
    events: z
      .array(LogSchema)
      .meta({
        description:
          "The group's first events, oldest first. Only events matching the request's event filters when any were applied.",
      }),
    has_more_events: z
      .boolean()
      .meta({
        description:
          'Whether the group has more events than `events` holds. Load them from the group events endpoint.',
      }),
    events_cursor: z
      .string()
      .nullable()
      .meta({
        description:
          'When `has_more_events` is true, the `starting_after` to pass to the group events endpoint to load the rest. Null otherwise.',
      }),
  })
  .meta({
    description:
      'An event group in the grouped log list: the events of one flow, such\nas a sign-in, shown as a single item.',
  })

export type LogGroup = z.infer<typeof LogGroupSchema>

export const LogSchemaFieldSchema = z
  .object({
    path: z
      .string()
      .meta({
        description:
          "The field's dot-path (nested fields use dots, e.g.\n`captcha_attempt_payload.provider`) — the exact string\n`payload_filter` and `payload_fields` accept.",
        examples: ['user_id'],
      }),
    type: z
      .enum(['string', 'boolean', 'integer', 'number'])
      .meta({ description: "The field's data type." }),
    optional: z
      .boolean()
      .meta({
        description:
          'Whether the field is optional in the payload. Note that even\nnon-optional fields can be absent from a stored event when they\nheld their zero value at record time.',
      }),
    enum: z
      .array(z.string())
      .meta({
        description:
          'The accepted values, present for enum-backed fields (which have\ntype `string`).',
      })
      .exactOptional(),
  })
  .meta({ description: 'One payload field, addressed by dot-path.' })

export type LogSchemaField = z.infer<typeof LogSchemaFieldSchema>

export const LogSchemaSchema = z
  .object({
    object: z
      .string()
      .meta({
        description: 'String representing the object\'s type. Always "log_schema".',
        examples: ['log_schema'],
      }),
    event_type: z
      .string()
      .meta({
        description:
          'The event type this schema describes: a concrete type\n(`sign_in.completed`) or a trailing-`*` wildcard (`sign_in.*`).\nA bare family name in the request (`sign_in`) is normalized to\nits wildcard form here.',
        examples: ['sign_in.completed'],
      }),
    description: z
      .string()
      .meta({
        description:
          'Human-readable description of the event type. Present only for\nconcrete types.',
        examples: ['Sign in was completed'],
      })
      .exactOptional(),
    severity: z
      .string()
      .meta({
        description:
          'Severity of the event type (e.g. `info`, `success`,\n`warning_external`). Present only for concrete types.',
        examples: ['success'],
      })
      .exactOptional(),
    docs_group: z
      .string()
      .meta({
        description:
          'The documentation group the event type belongs to. Present only\nfor concrete types.',
        examples: ['Sign-in events'],
      })
      .exactOptional(),
    matched_event_types: z
      .array(z.string())
      .meta({
        description:
          'The concrete event types a wildcard expanded to. Present only\nfor wildcard lookups, whose `fields` are the intersection across\nthese types.',
      })
      .exactOptional(),
    fields: z.array(LogSchemaFieldSchema),
  })
  .meta({
    description:
      'The payload schema of a log event type: the fields its payload\ncarries, addressed by the dot-paths that `payload_filter` and\n`payload_fields` accept. Field entries use JSON Schema vocabulary\n(`type` is the data type, `enum` the accepted values); the event\ntype identifier lives in `event_type`.',
  })

export type LogSchema = z.infer<typeof LogSchemaSchema>

export const LogSchemaListSchema = z
  .object({
    object: z
      .string()
      .meta({
        description: 'String representing the object\'s type. Always "list".',
        examples: ['list'],
      }),
    data: z
      .array(LogSchemaSchema)
      .meta({
        description:
          'One schema per concrete event type, each the same as the\nresponse to a lookup by that type.',
      }),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of event type schemas in the list.' }),
  })
  .meta({
    description:
      'The schema of every log event type the instance can see, sorted by\n`event_type`. Not paginated.',
  })

export type LogSchemaList = z.infer<typeof LogSchemaListSchema>

export const LogWithPayloadSchema = z
  .intersection(
    LogSchema,
    z.object({ payload: z.any().meta({ description: 'Additional event-specific data.' }) }),
  )
  .meta({
    description:
      'A log entry with the full event payload. Returned by the\nsingle-event endpoint. List responses use Log, whose payload is\nabsent unless specific fields were requested via `payload_fields`.',
  })

export type LogWithPayload = z.infer<typeof LogWithPayloadSchema>

export const PaginatedParamsSchema = z.stringbool()
export const LimitParameterParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(500),
  )
  .default(10)
export const OffsetParameterParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  )
  .default(0)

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
  content: { 'application/json': { schema: z.array(ClientSchema) } },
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
      schema: z.strictObject({
        object: z
          .string()
          .meta({ description: 'The type of the verification object.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID of the verification. Pass this to attempt_verification.' })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'The status of the verification (unverified, verified, expired, or failed).',
          })
          .exactOptional(),
        strategy: z
          .string()
          .meta({ description: 'The verification strategy (email_code or phone_code).' })
          .exactOptional(),
        attempts: z
          .int()
          .nullable()
          .meta({ description: 'The number of attempts made against this verification.' })
          .exactOptional(),
        expire_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Unix timestamp (milliseconds) at which the code expires.' })
          .exactOptional(),
        channel: z
          .string()
          .nullable()
          .meta({ description: 'The channel the code was sent over (phone numbers only).' })
          .exactOptional(),
      }),
    },
  },
}
export const PhoneNumberResponse = {
  description: 'Success',
  content: { 'application/json': { schema: PhoneNumberSchema } },
}
export const SessionListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: z.array(SessionSchema) } },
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
  content: { 'application/json': { schema: z.array(TemplateSchema) } },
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
  content: { 'application/json': { schema: z.xor([z.array(UserSchema), UserCursorPageSchema]) } },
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
  content: { 'application/json': { schema: z.array(UserSchema) } },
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
      schema: z.object({
        data: z.array(TrustedDeviceSchema),
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Total number of trusted devices' }),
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
  content: { 'application/json': { schema: z.array(InvitationSchema) } },
}
export const InvitationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: InvitationSchema } },
}
export const InvitationRevokedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: z.intersection(
        InvitationSchema,
        z.object({
          revoked: z
            .literal(true)
            .meta({ examples: [true] })
            .exactOptional(),
          status: z
            .literal('revoked')
            .meta({ examples: ['revoked'] })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const AllowlistIdentifierListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: z.array(AllowlistIdentifierSchema) } },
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
      schema: z.object({
        object: z
          .literal('instance_settings')
          .meta({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        restricted_to_allowlist: z.boolean().exactOptional(),
        from_email_address: z.string().exactOptional(),
        progressive_sign_up: z.boolean().exactOptional(),
        enhanced_email_deliverability: z
          .boolean()
          .meta({
            description:
              "Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.\n",
            deprecated: true,
          })
          .exactOptional(),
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
  content: { 'application/json': { schema: z.array(JWTTemplateSchema) } },
}
export const JWTTemplateResponse = {
  description: 'Success',
  content: { 'application/json': { schema: JWTTemplateSchema } },
}
export const MachineListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: z.object({
        data: z.array(MachineSchema),
        total_count: z.int().meta({ description: 'Total number of machines' }),
      }),
    },
  },
}
export const MachineCreatedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: z.intersection(
        MachineSchema,
        z.object({
          secret_key: z
            .string()
            .meta({
              description: 'The secret key for the machine, only returned upon creation.',
              readOnly: true,
            }),
        }),
      ),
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
      schema: z.object({
        object: z
          .literal('machine')
          .meta({ description: "String representing the object's type." }),
        id: z.string().meta({ description: 'The ID of the deleted machine' }),
        deleted: z
          .literal(true)
          .meta({ description: 'Whether the machine was successfully deleted' }),
      }),
    },
  },
}
export const MachineSecretKeyResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: z.object({
        object: z
          .literal('machine_secret_key')
          .meta({ description: "String representing the object's type." }),
        secret: z.string().meta({ description: 'The secret key for the machine.', readOnly: true }),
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
      schema: z.object({
        object: z
          .literal('machine_scope')
          .meta({ description: "String representing the object's type." }),
        from_machine_id: z
          .string()
          .meta({ description: 'The ID of the machine that had access to the target machine' }),
        to_machine_id: z
          .string()
          .meta({ description: 'The ID of the machine that was being accessed' }),
        deleted: z
          .literal(true)
          .meta({ description: 'Whether the machine scope was successfully deleted' }),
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
  content: { 'application/json': { schema: z.array(RedirectURLSchema) } },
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
      schema: z.object({
        data: z.array(WaitlistEntrySchema),
        total_count: z.int().meta({ description: 'Total number of waitlist entries' }),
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
      schema: z.object({
        data: z
          .array(
            z.xor([
              z.intersection(LogSchema, z.object({ object: z.literal('log') })),
              z.intersection(LogGroupSchema, z.object({ object: z.literal('log_group') })),
            ]),
          )
          .meta({
            description:
              'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
          }),
        cursor: z
          .object({
            starting_after: z
              .string()
              .nullable()
              .meta({ description: 'Cursor to fetch the next page of results.' })
              .exactOptional(),
            ending_before: z
              .string()
              .nullable()
              .meta({ description: 'Cursor to fetch the previous page of results.' })
              .exactOptional(),
            has_next_page: z
              .boolean()
              .meta({
                description:
                  'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
              })
              .exactOptional(),
            next_page_status: z
              .enum(['true', 'false', 'unknown'])
              .meta({
                description:
                  'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
              })
              .exactOptional(),
            retention_limit_reached: z
              .boolean()
              .meta({
                description:
                  'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
              })
              .exactOptional(),
            retention_days: z
              .int()
              .meta({
                description:
                  "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
              })
              .exactOptional(),
            retention_floor: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
              })
              .exactOptional(),
            searched_from: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
              })
              .exactOptional(),
            searched_to: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Cursor information for pagination.' })
          .exactOptional(),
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
  query: z.object({
    frontendApi: z.string().exactOptional(),
    frontend_api: z.string().exactOptional(),
    publishable_key: z.string().exactOptional(),
    proxy_url: z.string().exactOptional(),
    domain: z.string().exactOptional(),
    sign_in_url: z.string().exactOptional(),
    use_domain_for_script: z.stringbool().exactOptional(),
  }),
})

export const getJwksHandler = defineHandler({ response: JWKSSchema })

export const getClientsHandler = defineHandler({
  query: z.object({
    paginated: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(ClientSchema),
})

export const postClientsVerifyHandler = defineHandler({
  json: z.strictObject({
    token: z.string().meta({ description: 'A JWT that represents the active client.' }),
  }),
  response: ClientSchema,
})

export const getClientsClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  response: ClientSchema,
})

export const postClientsClientIdRevokeHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  response: Client2Schema,
})

export const postEmailAddressesHandler = defineHandler({
  json: z.object({
    user_id: z.string().meta({ description: 'The ID representing the user' }),
    email_address: z
      .string()
      .meta({
        description:
          'The new email address. Must adhere to the RFC 5322 specification for email address format.',
      }),
    verified: z
      .boolean()
      .nullable()
      .meta({ description: 'When created, the email address will be marked as verified.' })
      .exactOptional(),
    primary: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
      })
      .exactOptional(),
    notify_primary_email_address_changed: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
      })
      .exactOptional(),
  }),
  response: EmailAddressSchema,
})

export const getEmailAddressesEmailAddressIdHandler = defineHandler({
  param: z.object({ email_address_id: z.string() }),
  response: EmailAddressSchema,
})

export const deleteEmailAddressesEmailAddressIdHandler = defineHandler({
  param: z.object({ email_address_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchEmailAddressesEmailAddressIdHandler = defineHandler({
  param: z.object({ email_address_id: z.string() }),
  json: z.object({
    verified: z
      .boolean()
      .nullable()
      .meta({ description: 'The email address will be marked as verified.' })
      .exactOptional(),
    primary: z
      .boolean()
      .nullable()
      .meta({ description: 'Set this email address as the primary email address for the user.' })
      .exactOptional(),
    notify_primary_email_address_changed: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
      })
      .exactOptional(),
  }),
  response: EmailAddressSchema,
})

export const postEmailAddressesEmailAddressIdPrepareVerificationHandler = defineHandler({
  param: z.object({ email_address_id: z.string() }),
  response: z.strictObject({
    object: z
      .string()
      .meta({ description: 'The type of the verification object.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the verification. Pass this to attempt_verification.' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the verification (unverified, verified, expired, or failed).',
      })
      .exactOptional(),
    strategy: z
      .string()
      .meta({ description: 'The verification strategy (email_code or phone_code).' })
      .exactOptional(),
    attempts: z
      .int()
      .nullable()
      .meta({ description: 'The number of attempts made against this verification.' })
      .exactOptional(),
    expire_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Unix timestamp (milliseconds) at which the code expires.' })
      .exactOptional(),
    channel: z
      .string()
      .nullable()
      .meta({ description: 'The channel the code was sent over (phone numbers only).' })
      .exactOptional(),
  }),
})

export const postEmailAddressesEmailAddressIdAttemptVerificationHandler = defineHandler({
  param: z.object({ email_address_id: z.string() }),
  json: z.strictObject({
    verification_id: z
      .string()
      .meta({
        description:
          'The ID of the verification to check, such as one returned by prepare_verification',
      }),
    code: z
      .string()
      .meta({ description: 'The verification code that was sent to the email address' }),
    honor_lockout: z
      .boolean()
      .default(false)
      .meta({
        description:
          "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
      })
      .exactOptional(),
  }),
  response: z.strictObject({
    object: z
      .string()
      .meta({ description: 'The type of the verification object.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the verification. Pass this to attempt_verification.' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the verification (unverified, verified, expired, or failed).',
      })
      .exactOptional(),
    strategy: z
      .string()
      .meta({ description: 'The verification strategy (email_code or phone_code).' })
      .exactOptional(),
    attempts: z
      .int()
      .nullable()
      .meta({ description: 'The number of attempts made against this verification.' })
      .exactOptional(),
    expire_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Unix timestamp (milliseconds) at which the code expires.' })
      .exactOptional(),
    channel: z
      .string()
      .nullable()
      .meta({ description: 'The channel the code was sent over (phone numbers only).' })
      .exactOptional(),
  }),
})

export const putUsersUserIdEmailAddressHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: z.strictObject({
    email_address: z
      .string()
      .meta({
        description:
          'The new email address. Must adhere to the RFC 5322 specification for email address format.',
      }),
    identification_status: z
      .enum(['verified', 'reserved', 'unverified'])
      .default('verified')
      .meta({
        description:
          'Controls the status of the replacement email address. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified email\naddress cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this address.\nPrefer `reserved` unless you specifically need the address left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
      })
      .exactOptional(),
    notify_primary_email_address_changed: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          "If set to `true`, the user's previous primary email address is notified that the\nprimary email address has changed. No notification is sent when the replacement\nis the user's current primary email address. By default, no notification is sent.",
      })
      .exactOptional(),
  }),
  response: EmailAddressSchema,
})

export const putUsersUserIdPhoneNumberHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: z.strictObject({
    phone_number: z
      .string()
      .meta({
        description:
          'The new phone number. Must adhere to the E.164 standard for phone number format.',
      }),
    identification_status: z
      .enum(['verified', 'reserved', 'unverified'])
      .default('verified')
      .meta({
        description:
          'Controls the status of the replacement phone number. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified phone\nnumber cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this number.\nPrefer `reserved` unless you specifically need the number left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
      })
      .exactOptional(),
  }),
  response: PhoneNumberSchema,
})

export const getUsersHandler = defineHandler({
  query: z.object({
    email_address: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    phone_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    external_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    username: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    web3_wallet: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    organization_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    query: z.string().exactOptional(),
    email_address_query: z.string().exactOptional(),
    phone_number_query: z.string().exactOptional(),
    username_query: z.string().exactOptional(),
    name_query: z.string().exactOptional(),
    banned: z.stringbool().exactOptional(),
    last_active_at_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    last_active_at_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    last_active_at_since: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    created_at_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    created_at_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    last_sign_in_at_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    last_sign_in_at_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    provider: z.string().exactOptional(),
    provider_user_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(10),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    starting_after: z.string().exactOptional(),
    pagination: z.enum(['offset', 'cursor']).exactOptional(),
    ending_before: z.string().exactOptional(),
    remaining_count: z.enum(['100', '1000', '10000', 'exact']).exactOptional(),
    order_by: z.string().default('-created_at').exactOptional(),
  }),
  response: z.xor([z.array(UserSchema), UserCursorPageSchema]),
})

export const postUsersHandler = defineHandler({
  json: z.strictObject({
    external_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
      })
      .exactOptional(),
    first_name: z
      .string()
      .nullable()
      .meta({ description: 'The first name to assign to the user' })
      .exactOptional(),
    last_name: z
      .string()
      .nullable()
      .meta({ description: 'The last name to assign to the user' })
      .exactOptional(),
    locale: z
      .string()
      .nullable()
      .meta({ description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")' })
      .exactOptional(),
    timezone: z
      .string()
      .nullable()
      .meta({
        description:
          'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
      })
      .exactOptional(),
    email_address: z
      .array(z.string())
      .meta({
        description:
          "Email addresses to add to the user.\nMust be unique across your instance.\nThe first email address will be set as the user's primary email address.\nCreated verified by default; see `email_address_identification_status` to create them reserved.",
      })
      .exactOptional(),
    email_address_identification_status: z
      .array(z.enum(['verified', 'reserved']))
      .meta({
        description:
          'Controls the status each email address is created with. Runs parallel to\n`email_address`: when provided, it must contain exactly one item per email\naddress, applied by position. When omitted or empty, every email address is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nemail address reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
      })
      .exactOptional(),
    phone_number: z
      .array(z.string())
      .meta({
        description:
          "Phone numbers to add to the user.\nMust be unique across your instance.\nThe first phone number will be set as the user's primary phone number.\nCreated verified by default; see `phone_number_identification_status` to create them reserved.",
      })
      .exactOptional(),
    phone_number_identification_status: z
      .array(z.enum(['verified', 'reserved']))
      .meta({
        description:
          'Controls the status each phone number is created with. Runs parallel to\n`phone_number`: when provided, it must contain exactly one item per phone\nnumber, applied by position. When omitted or empty, every phone number is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nphone number reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
      })
      .exactOptional(),
    web3_wallet: z
      .array(z.string())
      .meta({
        description:
          "Web3 wallets to add to the user.\nMust be unique across your instance.\nThe first wallet will be set as the user's primary wallet.",
      })
      .exactOptional(),
    username: z
      .string()
      .nullable()
      .meta({
        description: 'The username to give to the user.\nIt must be unique across your instance.',
      })
      .exactOptional(),
    password: z
      .string()
      .nullable()
      .meta({
        description:
          'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
      })
      .exactOptional(),
    password_digest: z
      .string()
      .nullable()
      .meta({
        description:
          'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
      })
      .exactOptional(),
    password_hasher: PasswordHasherSchema.exactOptional(),
    skip_password_checks: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When set to `true` all password checks are skipped.\nIt is recommended to use this method only when migrating plaintext passwords to Clerk.\nUpon migration the user base should be prompted to pick stronger password.',
      })
      .exactOptional(),
    skip_password_requirement: z
      .boolean()
      .nullable()
      .meta({
        description:
          "When set to `true`, `password` is not required anymore when creating the user and can be omitted.\nThis is useful when you are trying to create a user that doesn't have a password, in an instance that is using passwords.\nPlease note that you cannot use this flag if password is the only way for a user to sign into your instance.",
      })
      .exactOptional(),
    skip_restriction_checks: z
      .boolean()
      .nullable()
      .meta({
        description:
          "When set to `true`, the instance's restrictions are not applied to this user.\nThose settings are the allowlist, the blocklist, blocked disposable email domains and blocked email subaddresses, and they normally reject a matching identifier here just as they do at sign-up.\nUse this when your backend is creating a user it already trusts, such as during a migration or from an admin tool.",
      })
      .exactOptional(),
    totp_secret: z
      .string()
      .nullable()
      .meta({
        description:
          'In case TOTP is configured on the instance, you can provide the secret to enable it on the newly created user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
      })
      .exactOptional(),
    backup_codes: z
      .array(z.string())
      .meta({
        description:
          'If Backup Codes are configured on the instance, you can provide them to enable it on the newly created user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
      })
      .exactOptional(),
    public_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the user, that is visible to both your Frontend and Backend APIs',
      })
      .exactOptional(),
    private_metadata: z
      .any()
      .meta({ description: 'Metadata saved on the user, that is only visible to your Backend API' })
      .exactOptional(),
    unsafe_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
      })
      .exactOptional(),
    delete_self_enabled: z
      .boolean()
      .nullable()
      .meta({ description: 'If enabled, user can delete themselves via FAPI.\n' })
      .exactOptional(),
    legal_accepted_at: z
      .string()
      .nullable()
      .meta({
        description:
          'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
      })
      .exactOptional(),
    skip_legal_checks: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
      })
      .exactOptional(),
    skip_user_requirement: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When set to `true`, identification types are not enforced.\nAt least one identification type must be enabled and provided on your instance (email, phone, web3 wallet, or username).\nUsers created without required identification types cannot use those authentication strategies\nIt is not recommended to use this flag unless you need to allow Clerk UI components to prompt for required fields while BAPI creates users with minimal data, or for migration a user to Clerk.',
      })
      .exactOptional(),
    create_organization_enabled: z
      .boolean()
      .nullable()
      .meta({ description: 'If enabled, user can create organizations via FAPI.\n' })
      .exactOptional(),
    create_organizations_limit: z
      .int()
      .nullable()
      .meta({
        description:
          'The maximum number of organizations the user can create. 0 means unlimited.\n',
      })
      .exactOptional(),
    created_at: z
      .string()
      .nullable()
      .meta({
        description:
          'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
      })
      .exactOptional(),
    bypass_client_trust: z
      .boolean()
      .nullable()
      .meta({
        description: 'When set to `true`, the user will bypass Device Trust checks during sign-in.',
      })
      .exactOptional(),
    banned: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When set to `true`, the user is created already banned and cannot sign in.\nRequires the same plan support as the ban user endpoint.',
      })
      .exactOptional(),
    locked: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When set to `true`, the user is created already locked.\nRequires the user lockout feature to be enabled on the instance.',
      })
      .exactOptional(),
  }),
  response: UserSchema,
})

export const getUsersCountHandler = defineHandler({
  query: z.object({
    email_address: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    phone_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    external_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    username: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    web3_wallet: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    organization_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    query: z.string().exactOptional(),
    email_address_query: z.string().exactOptional(),
    phone_number_query: z.string().exactOptional(),
    username_query: z.string().exactOptional(),
    name_query: z.string().exactOptional(),
    banned: z.stringbool().exactOptional(),
    last_active_at_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    last_active_at_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    last_active_at_since: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    created_at_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    created_at_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    last_sign_in_at_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    last_sign_in_at_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    provider: z.string().exactOptional(),
    provider_user_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: TotalCountSchema,
})

export const getUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: UserSchema,
})

export const deleteUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: z.strictObject({
    external_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
      })
      .exactOptional(),
    first_name: z
      .string()
      .nullable()
      .meta({ description: 'The first name to assign to the user' })
      .exactOptional(),
    last_name: z
      .string()
      .nullable()
      .meta({ description: 'The last name to assign to the user' })
      .exactOptional(),
    locale: z
      .string()
      .nullable()
      .meta({ description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")' })
      .exactOptional(),
    timezone: z
      .string()
      .nullable()
      .meta({
        description:
          'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
      })
      .exactOptional(),
    primary_email_address_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the email address to set as primary.\nIt must be verified, and present on the current user.',
      })
      .exactOptional(),
    notify_primary_email_address_changed: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          'If set to `true`, the user will be notified that their primary email address has changed.\nBy default, no notification is sent.',
      })
      .exactOptional(),
    primary_phone_number_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the phone number to set as primary.\nIt must be verified, and present on the current user.',
      })
      .exactOptional(),
    primary_web3_wallet_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the web3 wallets to set as primary.\nIt must be verified, and present on the current user.',
      })
      .exactOptional(),
    username: z
      .string()
      .nullable()
      .meta({
        description: 'The username to give to the user.\nIt must be unique across your instance.',
      })
      .exactOptional(),
    profile_image_id: z
      .string()
      .nullable()
      .meta({ description: "The ID of the image to set as the user's profile image" })
      .exactOptional(),
    password: z
      .string()
      .nullable()
      .meta({
        description:
          'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
      })
      .exactOptional(),
    password_digest: z
      .string()
      .meta({
        description:
          'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
      })
      .exactOptional(),
    password_hasher: PasswordHasherSchema.exactOptional(),
    skip_password_checks: z
      .boolean()
      .nullable()
      .meta({
        description:
          "Set it to `true` if you're updating the user's password and want to skip any password policy settings check. This parameter can only be used when providing a `password`.",
      })
      .exactOptional(),
    sign_out_of_other_sessions: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Set to `true` to sign out the user from all their active sessions once their password is updated. This parameter can only be used when providing a `password`.',
      })
      .exactOptional(),
    reset_device_trust: z
      .boolean()
      .nullable()
      .meta({
        description:
          "When set to `true`, also forgets all of the user's devices.\nThe user's next sign-in on any device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nThis parameter can only be used when providing a `password` or `password_digest` and setting `sign_out_of_other_sessions` to `true`. Otherwise, a 422 is returned and the user is not updated.",
      })
      .exactOptional(),
    reset_client_trust: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Use `reset_device_trust` instead. The devices are forgotten when either parameter is `true`.',
        deprecated: true,
      })
      .exactOptional(),
    totp_secret: z
      .string()
      .nullable()
      .meta({
        description:
          'In case TOTP is configured on the instance, you can provide the secret to enable it on the specific user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
      })
      .exactOptional(),
    backup_codes: z
      .array(z.string())
      .meta({
        description:
          'If Backup Codes are configured on the instance, you can provide them to enable it on the specific user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
      })
      .exactOptional(),
    public_metadata: z
      .any()
      .nullable()
      .meta({
        description:
          'Metadata saved on the user, that is visible to both your Frontend and Backend APIs.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
        deprecated: true,
      })
      .exactOptional(),
    private_metadata: z
      .any()
      .nullable()
      .meta({
        description:
          'Metadata saved on the user, that is only visible to your Backend API.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
        deprecated: true,
      })
      .exactOptional(),
    unsafe_metadata: z
      .any()
      .nullable()
      .meta({
        description:
          'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
        deprecated: true,
      })
      .exactOptional(),
    delete_self_enabled: z
      .boolean()
      .nullable()
      .meta({ description: 'If true, the user can delete themselves with the Frontend API.' })
      .exactOptional(),
    create_organization_enabled: z
      .boolean()
      .nullable()
      .meta({ description: 'If true, the user can create organizations with the Frontend API.' })
      .exactOptional(),
    legal_accepted_at: z
      .string()
      .nullable()
      .meta({
        description:
          'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
      })
      .exactOptional(),
    skip_legal_checks: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
      })
      .exactOptional(),
    create_organizations_limit: z
      .int()
      .nullable()
      .meta({
        description: 'The maximum number of organizations the user can create. 0 means unlimited.',
      })
      .exactOptional(),
    created_at: z
      .string()
      .nullable()
      .meta({
        description:
          'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
      })
      .exactOptional(),
    bypass_client_trust: z
      .boolean()
      .nullable()
      .meta({
        description: 'When set to `true`, the user will bypass Device Trust checks during sign-in.',
      })
      .exactOptional(),
  }),
  response: UserSchema,
})

export const postUsersUserIdBanHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: UserSchema,
})

export const postUsersUserIdUnbanHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: UserSchema,
})

export const postUsersBanHandler = defineHandler({
  json: z.object({
    user_ids: z.array(z.string()).min(1).max(50).meta({ description: 'Array of user IDs to ban' }),
  }),
  response: z.array(UserSchema),
})

export const postUsersUnbanHandler = defineHandler({
  json: z.object({
    user_ids: z
      .array(z.string())
      .min(1)
      .max(50)
      .meta({ description: 'Array of user IDs to unban' }),
  }),
  response: z.array(UserSchema),
})

export const postUsersUserIdLockHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: UserSchema,
})

export const postUsersUserIdUnlockHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: UserSchema,
})

export const postUsersUserIdMergeHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: z.strictObject({
    from_user_id: z
      .string()
      .meta({
        description: 'The ID of the user to merge into the user in the path. This user is deleted.',
      }),
    dry_run: z
      .boolean()
      .default(false)
      .meta({ description: 'Return the merged user without changing anything.' })
      .exactOptional(),
  }),
  response: z.strictObject({ user: UserSchema, deleted_user: UserSchema }),
})

export const postUsersUserIdProfileImageHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  form: z.object({ file: z.file().exactOptional() }),
  response: UserSchema,
})

export const deleteUsersUserIdProfileImageHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: UserSchema,
})

export const putUsersUserIdMetadataHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: z.strictObject({
    public_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the user, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
      })
      .exactOptional(),
    private_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the user that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
      })
      .exactOptional(),
    unsafe_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe existing value will be replaced entirely with the new object.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
      })
      .exactOptional(),
  }),
  response: UserSchema,
})

export const patchUsersUserIdMetadataHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: z.strictObject({
    public_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the user, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
      })
      .exactOptional(),
    private_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the user that is only visible to your backend.\nThe new object will be merged with the existing value.',
      })
      .exactOptional(),
    unsafe_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe new object will be merged with the existing value.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
      })
      .exactOptional(),
  }),
  response: UserSchema,
})

export const getUsersUserIdBillingSubscriptionHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: CommerceSubscriptionSchema,
})

export const getUsersUserIdBillingCreditsHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: CommerceCreditBalanceResponseSchema,
})

export const postUsersUserIdBillingCreditsHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: AdjustCreditBalanceRequestSchema,
  response: CommerceCreditLedgerResponseSchema,
})

export const getUsersUserIdOauthAccessTokensProviderHandler = defineHandler({
  param: z.object({ user_id: z.string(), provider: z.string() }),
  query: z.object({
    paginated: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: OAuthAccessTokenSchema,
})

export const getUsersUserIdOrganizationMembershipsHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: OrganizationMembershipsSchema,
})

export const getUsersUserIdOrganizationInvitationsHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
  }),
  response: OrganizationInvitationsWithPublicOrganizationDataSchema,
})

export const postUsersUserIdRemovePasswordHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: z.strictObject({
    sign_out_of_other_sessions: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Set to `true` to revoke all of the user's active sessions after removing the password.",
      })
      .exactOptional(),
  }),
  response: UserSchema,
})

export const postUsersUserIdVerifyPasswordHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: z.strictObject({
    password: z.string().meta({ description: 'The user password to verify' }),
    honor_lockout: z
      .boolean()
      .default(false)
      .meta({
        description:
          "When `true`, a wrong password counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the password is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
      })
      .exactOptional(),
  }),
  response: z.strictObject({ verified: z.boolean().exactOptional() }),
})

export const postUsersUserIdVerifyTotpHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: z.strictObject({
    code: z.string().meta({ description: 'The TOTP or backup code to verify' }),
    honor_lockout: z
      .boolean()
      .default(false)
      .meta({
        description:
          "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
      })
      .exactOptional(),
  }),
  response: z.strictObject({
    verified: z.boolean().exactOptional(),
    code_type: z.enum(['totp', 'backup_code']).exactOptional(),
  }),
})

export const deleteUsersUserIdMfaHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: z.strictObject({ user_id: z.string().exactOptional() }),
})

export const deleteUsersUserIdBackupCodeHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: z.strictObject({ user_id: z.string().exactOptional() }),
})

export const deleteUsersUserIdPasskeysPasskeyIdentificationIdHandler = defineHandler({
  param: z.object({ user_id: z.string(), passkey_identification_id: z.string() }),
  response: DeletedObjectSchema,
})

export const getUsersUserIdTrustedDevicesHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: z.object({
    data: z.array(TrustedDeviceSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of trusted devices' }),
  }),
})

export const deleteUsersUserIdTrustedDevicesTrustedDeviceIdHandler = defineHandler({
  param: z.object({ user_id: z.string(), trusted_device_id: z.string() }),
  response: TrustedDeviceSchema,
})

export const deleteUsersUserIdWeb3WalletsWeb3WalletIdentificationIdHandler = defineHandler({
  param: z.object({ user_id: z.string(), web3_wallet_identification_id: z.string() }),
  response: DeletedObjectSchema,
})

export const deleteUsersUserIdTotpHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: z.strictObject({ user_id: z.string().exactOptional() }),
})

export const deleteUsersUserIdExternalAccountsExternalAccountIdHandler = defineHandler({
  param: z.object({ user_id: z.string(), external_account_id: z.string() }),
  response: DeletedObjectSchema,
})

export const postPhoneNumbersHandler = defineHandler({
  json: z.object({
    user_id: z.string().meta({ description: 'The ID representing the user' }),
    phone_number: z
      .string()
      .meta({
        description:
          'The new phone number. Must adhere to the E.164 standard for phone number format.',
      }),
    verified: z
      .boolean()
      .nullable()
      .meta({ description: 'When created, the phone number will be marked as verified.' })
      .exactOptional(),
    primary: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
      })
      .exactOptional(),
    reserved_for_second_factor: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
      })
      .exactOptional(),
  }),
  response: PhoneNumberSchema,
})

export const getPhoneNumbersPhoneNumberIdHandler = defineHandler({
  param: z.object({ phone_number_id: z.string() }),
  response: PhoneNumberSchema,
})

export const deletePhoneNumbersPhoneNumberIdHandler = defineHandler({
  param: z.object({ phone_number_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchPhoneNumbersPhoneNumberIdHandler = defineHandler({
  param: z.object({ phone_number_id: z.string() }),
  json: z.object({
    verified: z
      .boolean()
      .nullable()
      .meta({ description: 'The phone number will be marked as verified.' })
      .exactOptional(),
    primary: z
      .boolean()
      .nullable()
      .meta({ description: 'Set this phone number as the primary phone number for the user.' })
      .exactOptional(),
    reserved_for_second_factor: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
      })
      .exactOptional(),
  }),
  response: PhoneNumberSchema,
})

export const postPhoneNumbersPhoneNumberIdPrepareVerificationHandler = defineHandler({
  param: z.object({ phone_number_id: z.string() }),
  response: z.strictObject({
    object: z
      .string()
      .meta({ description: 'The type of the verification object.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the verification. Pass this to attempt_verification.' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the verification (unverified, verified, expired, or failed).',
      })
      .exactOptional(),
    strategy: z
      .string()
      .meta({ description: 'The verification strategy (email_code or phone_code).' })
      .exactOptional(),
    attempts: z
      .int()
      .nullable()
      .meta({ description: 'The number of attempts made against this verification.' })
      .exactOptional(),
    expire_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Unix timestamp (milliseconds) at which the code expires.' })
      .exactOptional(),
    channel: z
      .string()
      .nullable()
      .meta({ description: 'The channel the code was sent over (phone numbers only).' })
      .exactOptional(),
  }),
})

export const postPhoneNumbersPhoneNumberIdAttemptVerificationHandler = defineHandler({
  param: z.object({ phone_number_id: z.string() }),
  json: z.strictObject({
    verification_id: z
      .string()
      .meta({
        description:
          'The ID of the verification to check, such as one returned by prepare_verification',
      }),
    code: z
      .string()
      .meta({ description: 'The verification code that was sent to the phone number' }),
    honor_lockout: z
      .boolean()
      .default(false)
      .meta({
        description:
          "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
      })
      .exactOptional(),
  }),
  response: z.strictObject({
    object: z
      .string()
      .meta({ description: 'The type of the verification object.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the verification. Pass this to attempt_verification.' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the verification (unverified, verified, expired, or failed).',
      })
      .exactOptional(),
    strategy: z
      .string()
      .meta({ description: 'The verification strategy (email_code or phone_code).' })
      .exactOptional(),
    attempts: z
      .int()
      .nullable()
      .meta({ description: 'The number of attempts made against this verification.' })
      .exactOptional(),
    expire_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Unix timestamp (milliseconds) at which the code expires.' })
      .exactOptional(),
    channel: z
      .string()
      .nullable()
      .meta({ description: 'The channel the code was sent over (phone numbers only).' })
      .exactOptional(),
  }),
})

export const getSessionsHandler = defineHandler({
  query: z.object({
    client_id: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    status: z
      .enum(['abandoned', 'active', 'ended', 'expired', 'removed', 'replaced', 'revoked'])
      .exactOptional(),
    paginated: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(SessionSchema),
})

export const postSessionsHandler = defineHandler({
  json: z.object({
    user_id: z.string().meta({ description: 'The ID representing the user' }),
    active_organization_id: z
      .string()
      .meta({ description: 'The ID of the organization to set as active for this session' })
      .exactOptional(),
  }),
  response: SessionSchema,
})

export const getSessionsSessionIdHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  response: SessionSchema,
})

export const patchSessionsSessionIdHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  json: z.strictObject({
    expire_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
      }),
  }),
  response: SessionSchema,
})

export const postSessionsSessionIdRefreshHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  json: z.strictObject({
    expired_token: z
      .string()
      .meta({
        description:
          'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
      }),
    refresh_token: z
      .string()
      .meta({
        description: "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
      }),
    request_origin: z.string().meta({ description: 'The origin of the request.' }),
    request_headers: z
      .any()
      .nullable()
      .meta({ description: 'The headers of the request.' })
      .exactOptional(),
    format: z
      .enum(['token', 'cookie'])
      .nullable()
      .default('token')
      .meta({ description: 'The format of the response.' })
      .exactOptional(),
    request_originating_ip: z
      .string()
      .nullable()
      .meta({ description: 'The IP address of the request.' })
      .exactOptional(),
  }),
  response: SessionRefreshSchema,
})

export const getSessionsSessionIdReverificationsReverificationIdHandler = defineHandler({
  param: z.object({ session_id: z.string(), reverification_id: z.string() }),
  response: ReverificationSchema,
})

export const postSessionsSessionIdRevokeHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  json: z.strictObject({
    reset_device_trust: z
      .boolean()
      .default(false)
      .meta({
        description:
          "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
      })
      .exactOptional(),
    reset_client_trust: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
        deprecated: true,
      })
      .exactOptional(),
  }),
  response: SessionSchema,
})

export const postSessionsSessionIdTokensHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  json: z.object({
    expires_in_seconds: z
      .int()
      .min(30)
      .max(315360000)
      .nullable()
      .meta({ description: 'Use this parameter to override the default session token lifetime.' })
      .exactOptional(),
  }),
  response: z.object({
    object: z.literal('token').exactOptional(),
    jwt: z.string().exactOptional(),
  }),
})

export const postSessionsSessionIdTokensTemplateNameHandler = defineHandler({
  param: z.object({ session_id: z.string(), template_name: z.string() }),
  json: z.object({
    expires_in_seconds: z
      .int()
      .min(30)
      .max(315360000)
      .nullable()
      .meta({ description: 'Use this parameter to override the JWT lifetime.' })
      .exactOptional(),
  }),
  response: z.object({
    object: z.literal('token').exactOptional(),
    jwt: z.string().exactOptional(),
  }),
})

export const getTemplatesTemplateTypeHandler = defineHandler({
  param: z.object({ template_type: z.enum(['email', 'sms']) }),
  query: z.object({
    paginated: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(TemplateSchema),
})

export const getTemplatesTemplateTypeSlugHandler = defineHandler({
  param: z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() }),
  response: TemplateSchema,
})

export const putTemplatesTemplateTypeSlugHandler = defineHandler({
  param: z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() }),
  json: z.strictObject({
    name: z
      .string()
      .meta({ description: 'The user-friendly name of the template' })
      .exactOptional(),
    subject: z
      .string()
      .nullable()
      .meta({ description: 'The email subject.\nApplicable only to email templates.' })
      .exactOptional(),
    markup: z
      .string()
      .nullable()
      .meta({ description: 'The editor markup used to generate the body of the template' })
      .exactOptional(),
    body: z
      .string()
      .meta({ description: 'The template body before variable interpolation' })
      .exactOptional(),
    delivered_by_clerk: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether Clerk should deliver emails or SMS messages based on the current template',
      })
      .exactOptional(),
    from_email_name: z
      .string()
      .meta({
        description:
          "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
      })
      .exactOptional(),
    reply_to_email_name: z
      .string()
      .meta({
        description:
          "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
      })
      .exactOptional(),
  }),
  response: TemplateSchema,
})

export const postTemplatesTemplateTypeSlugRevertHandler = defineHandler({
  param: z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() }),
  response: TemplateSchema,
})

export const postTemplatesTemplateTypeSlugPreviewHandler = defineHandler({
  param: z.object({ template_type: z.string(), slug: z.string() }),
  json: z.strictObject({
    subject: z
      .string()
      .nullable()
      .meta({ description: 'The email subject.\nApplicable only to email templates.' })
      .exactOptional(),
    body: z
      .string()
      .meta({ description: 'The template body before variable interpolation' })
      .exactOptional(),
    from_email_name: z
      .string()
      .meta({
        description:
          "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
      })
      .exactOptional(),
    reply_to_email_name: z
      .string()
      .meta({
        description:
          "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const postTemplatesTemplateTypeSlugToggleDeliveryHandler = defineHandler({
  param: z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() }),
  json: z.strictObject({
    delivered_by_clerk: z
      .boolean()
      .meta({
        description:
          'Whether Clerk should deliver emails or SMS messages based on the current template',
      })
      .exactOptional(),
  }),
  response: TemplateSchema,
})

export const getInvitationsHandler = defineHandler({
  query: z.object({
    status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
    query: z.string().exactOptional(),
    email_address: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    order_by: z.string().default('-created_at').exactOptional(),
    paginated: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(InvitationSchema),
})

export const postInvitationsHandler = defineHandler({
  json: z.strictObject({
    email_address: z
      .string()
      .meta({ description: 'The email address the invitation will be sent to' }),
    public_metadata: z
      .any()
      .meta({
        description:
          "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description:
          "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
      })
      .exactOptional(),
    notify: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
      })
      .exactOptional(),
    ignore_existing: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
      })
      .exactOptional(),
    expires_in_days: z
      .int()
      .min(1)
      .max(365)
      .nullable()
      .meta({
        description:
          'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
      })
      .exactOptional(),
    template_slug: z
      .enum(['invitation', 'waitlist_invitation'])
      .meta({ description: 'The slug of the email template to use for the invitation email.' })
      .exactOptional(),
  }),
  response: InvitationSchema,
})

export const postInvitationsBulkHandler = defineHandler({
  json: z
    .array(
      z.strictObject({
        email_address: z
          .string()
          .meta({ description: 'The email address the invitation will be sent to' }),
        public_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
          })
          .exactOptional(),
        redirect_url: z
          .string()
          .nullable()
          .meta({
            description:
              'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
          })
          .exactOptional(),
        notify: z
          .boolean()
          .nullable()
          .default(true)
          .meta({
            description:
              'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
          })
          .exactOptional(),
        ignore_existing: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
          })
          .exactOptional(),
        expires_in_days: z
          .int()
          .min(1)
          .max(365)
          .nullable()
          .meta({
            description:
              'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
          })
          .exactOptional(),
        template_slug: z
          .enum(['invitation', 'waitlist_invitation'])
          .default('invitation')
          .meta({ description: 'The slug of the email template to use for the invitation email.' })
          .exactOptional(),
      }),
    )
    .min(1)
    .max(10),
  response: z.array(InvitationSchema),
})

export const deleteInvitationsInvitationIdHandler = defineHandler({
  param: z.object({ invitation_id: z.string() }),
  response: DeletedObjectSchema,
})

export const postInvitationsInvitationIdRevokeHandler = defineHandler({
  param: z.object({ invitation_id: z.string() }),
  response: z.intersection(
    InvitationSchema,
    z.object({
      revoked: z
        .literal(true)
        .meta({ examples: [true] })
        .exactOptional(),
      status: z
        .literal('revoked')
        .meta({ examples: ['revoked'] })
        .exactOptional(),
    }),
  ),
})

export const getOrganizationInvitationsHandler = defineHandler({
  query: z.object({
    order_by: z.string().default('-created_at').exactOptional(),
    status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
    query: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: OrganizationInvitationsWithPublicOrganizationDataSchema,
})

export const getAllowlistIdentifiersHandler = defineHandler({
  query: z.object({
    paginated: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(AllowlistIdentifierSchema),
})

export const postAllowlistIdentifiersHandler = defineHandler({
  json: z.strictObject({
    identifier: z
      .string()
      .meta({
        description:
          'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
      }),
    notify: z
      .boolean()
      .default(false)
      .meta({
        description:
          'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
      })
      .exactOptional(),
  }),
  response: AllowlistIdentifierSchema,
})

export const deleteAllowlistIdentifiersIdentifierIdHandler = defineHandler({
  param: z.object({ identifier_id: z.string() }),
  response: DeletedObjectSchema,
})

export const getBlocklistIdentifiersHandler = defineHandler({
  response: BlocklistIdentifiersSchema,
})

export const postBlocklistIdentifiersHandler = defineHandler({
  json: z.strictObject({
    identifier: z
      .string()
      .meta({
        description:
          'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
      }),
  }),
  response: BlocklistIdentifierSchema,
})

export const deleteBlocklistIdentifiersIdentifierIdHandler = defineHandler({
  param: z.object({ identifier_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchBetaFeaturesInstanceSettingsHandler = defineHandler({
  json: z.strictObject({
    restricted_to_allowlist: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
      })
      .exactOptional(),
    from_email_address: z
      .string()
      .nullable()
      .meta({
        description:
          'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
      })
      .exactOptional(),
    progressive_sign_up: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
      })
      .exactOptional(),
    test_mode: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
      })
      .exactOptional(),
  }),
  response: z.object({
    object: z
      .literal('instance_settings')
      .meta({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    restricted_to_allowlist: z.boolean().exactOptional(),
    from_email_address: z.string().exactOptional(),
    progressive_sign_up: z.boolean().exactOptional(),
    enhanced_email_deliverability: z
      .boolean()
      .meta({
        description:
          "Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.\n",
        deprecated: true,
      })
      .exactOptional(),
  }),
})

export const putBetaFeaturesDomainHandler = defineHandler({
  json: z.strictObject({
    home_url: z
      .string()
      .meta({
        description: 'The new home URL of the production instance e.g. https://www.example.com',
      })
      .exactOptional(),
    is_secondary: z
      .boolean()
      .meta({ description: 'Whether the domain is a secondary app.' })
      .exactOptional(),
  }),
})

export const postActorTokensHandler = defineHandler({
  json: z.strictObject({
    user_id: z.string().meta({ description: 'The ID of the user being impersonated.' }),
    actor: z
      .looseObject({
        sub: z.string().meta({ description: 'The ID of the actor.' }),
        type: z
          .string()
          .meta({
            description:
              'Optional actor type. The value `agent` is reserved for agent task sessions and is rejected.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The actor payload. It needs to include a sub property which should contain the ID of the actor.\nThis whole payload will be also included in the JWT session token.',
        examples: [{ sub: 'user_2OEpKhcCN1Lat9NQ0G6puh7q5Rb' }],
      }),
    expires_in_seconds: z
      .int()
      .default(3600)
      .meta({
        description:
          'Optional parameter to specify the life duration of the actor token in seconds.\nBy default, the duration is 1 hour.',
      })
      .exactOptional(),
    session_max_duration_in_seconds: z
      .int()
      .default(1800)
      .meta({
        description:
          'The maximum duration that the session which will be created by the generated actor token should last.\nBy default, the duration of a session created via an actor token, lasts 30 minutes.',
      })
      .exactOptional(),
  }),
  response: ActorTokenSchema,
})

export const postActorTokensActorTokenIdRevokeHandler = defineHandler({
  param: z.object({ actor_token_id: z.string() }),
  response: ActorTokenSchema,
})

export const getDomainsHandler = defineHandler({ response: DomainsSchema })

export const postDomainsHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .meta({
        description: 'The new domain name. Can contain the port for development instances.',
      }),
    is_satellite: z
      .boolean()
      .meta({
        description:
          'Marks the new domain as satellite. Set to `false` only when migrating a production instance from an active provider domain to a custom domain.',
      }),
    proxy_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. Applicable only to production instances.',
      })
      .exactOptional(),
  }),
  response: DomainSchema,
})

export const deleteDomainsDomainIdHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchDomainsDomainIdHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  json: z.strictObject({
    name: z
      .string()
      .nullable()
      .meta({
        description:
          'The new domain name. For development instances, can contain the port,\ni.e `myhostname:3000`. For production instances, must be a valid FQDN,\ni.e `mysite.com`. Cannot contain protocol scheme.',
      })
      .exactOptional(),
    proxy_url: z
      .string()
      .nullable()
      .meta({
        description:
          "The full URL of the proxy that will forward requests to Clerk's Frontend API.\nCan only be updated for production instances.",
      })
      .exactOptional(),
    is_secondary: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
      })
      .exactOptional(),
  }),
  response: DomainSchema,
})

export const getInstanceHandler = defineHandler({ response: InstanceSchema })

export const patchInstanceHandler = defineHandler({
  json: z.strictObject({
    test_mode: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
      })
      .exactOptional(),
    hibp: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether the instance should be using the HIBP service to check passwords for breaches',
      })
      .exactOptional(),
    support_email: z.string().nullable().exactOptional(),
    clerk_js_version: z.string().nullable().exactOptional(),
    development_origin: z.string().nullable().exactOptional(),
    allowed_origins: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          "For browser-like stacks such as browser extensions, Electron, or Capacitor.js (not officially supported), the instance allowed origins need to be updated with the request origin value. For Chrome extensions popup, background, or service worker pages, the origin is chrome-extension://extension_uuid. For Electron apps using `@clerk/electron`, the origins are the custom renderer scheme registered with `createClerkBridge()`, for example `my-app://renderer`, and, during development, the renderer's dev server origin, for example `http://localhost:5173`. For Capacitor, the origin is capacitor://localhost.\nSend an empty array to remove all allowed origins. A null value leaves the current list unchanged.",
      })
      .exactOptional(),
    allowed_subdomains: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          "Subdomains of the instance's own domains that may originate requests while `subdomain_allowlist_enabled` is true. Each entry is either an exact host (`app.example.com`) or a wildcard anchored on a host beneath one of the instance's domains (`*.preview.example.com`), which covers every host under that anchor but not the anchor itself.\nEntries are stored folded to lower case with any trailing dot removed, the form the origin check compares against, so entries differing only in those respects are one entry. Entries already stored are not validated again, so a list read back from the instance can always be written again unchanged. Send an empty array to remove all entries. A null value leaves the current list unchanged. Production instances only.",
      })
      .exactOptional(),
    subdomain_allowlist_enabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only.",
      })
      .exactOptional(),
    cookieless_dev: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether the instance should operate in cookieless development mode (i.e. without third-party cookies).\nDeprecated: Please use `url_based_session_syncing` instead.',
        deprecated: true,
      })
      .exactOptional(),
    url_based_session_syncing: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether the instance should use URL-based session syncing in development mode (i.e. without third-party cookies).',
      })
      .exactOptional(),
    preferred_sign_in_strategy_when_password_required: z
      .enum(['password', 'otp', ''])
      .nullable()
      .meta({
        description:
          'When password is required at the instance level, sets the preferred sign-in strategy surfaced to Clerk components. Has no effect when password is not required. Defaults to `password`. Set to an empty string to clear the override.',
      })
      .exactOptional(),
  }),
})

export const patchInstanceRestrictionsHandler = defineHandler({
  json: z.strictObject({
    allowlist: z.boolean().nullable().exactOptional(),
    blocklist: z.boolean().nullable().exactOptional(),
    allowlist_blocklist_disabled_on_sign_in: z.boolean().nullable().exactOptional(),
    block_email_subaddresses: z.boolean().nullable().exactOptional(),
    block_disposable_email_domains: z.boolean().nullable().exactOptional(),
  }),
  response: InstanceRestrictionsSchema,
})

export const getInstanceProtectHandler = defineHandler({ response: InstanceProtectSchema })

export const patchInstanceProtectHandler = defineHandler({
  json: z.strictObject({
    rules_enabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Set true to enforce Protect rules on this instance. Set false to stop enforcing and return the instance to its default posture, where traffic is still evaluated in shadow but nothing is blocked. This does not remove the instance from Protect.',
      })
      .exactOptional(),
  }),
  response: InstanceProtectSchema,
})

export const getInstanceCommunicationHandler = defineHandler({
  response: InstanceCommunicationSchema,
})

export const patchInstanceCommunicationHandler = defineHandler({
  json: z.strictObject({
    blocked_country_codes: z
      .array(z.string().regex(/^[A-Z]{2}$/))
      .max(250)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({
        description:
          'ISO 3166-1 alpha-2 country codes to block for SMS delivery. Whole-list replacement. Codes must be uppercase, 2-letter, and unique within the array.',
      })
      .exactOptional(),
  }),
  response: InstanceCommunicationSchema,
})

export const getInstanceOauthApplicationSettingsHandler = defineHandler({
  response: OAuthApplicationSettingsSchema,
})

export const patchInstanceOauthApplicationSettingsHandler = defineHandler({
  json: z.strictObject({
    dynamic_oauth_client_registration: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
      })
      .exactOptional(),
    dynamic_client_allowed_scopes: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
      })
      .exactOptional(),
    default_scopes: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Accepts built-in keys and current custom catalog keys. `advertised` does not affect eligibility. Duplicate keys, unknown keys, and `offline_access` are rejected. An empty array or null resets to Clerk-provided defaults.\n',
      })
      .exactOptional(),
    oauth_jwt_access_tokens: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
      })
      .exactOptional(),
    aud_claim_enabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
      })
      .exactOptional(),
    aud_claim_refresh_backfill_enabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
      })
      .exactOptional(),
    pkce_required: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
      })
      .exactOptional(),
    revoke_oauth_grants_on_session_end: z
      .boolean()
      .nullable()
      .meta({
        description:
          "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
      })
      .exactOptional(),
    client_id_metadata_documents_advertised: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
      })
      .exactOptional(),
    client_id_metadata_documents_only_allow_pre_registered_clients: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
      })
      .exactOptional(),
    client_id_metadata_documents_block_implicitly_allowed_clients: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
      })
      .exactOptional(),
  }),
  response: OAuthApplicationSettingsSchema,
})

export const postInstanceChangeDomainHandler = defineHandler({
  json: z.strictObject({
    home_url: z
      .string()
      .meta({
        description: 'The new home URL of the production instance e.g. https://www.example.com',
      })
      .exactOptional(),
    is_secondary: z
      .boolean()
      .meta({
        description:
          'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
      })
      .exactOptional(),
  }),
})

export const getInstanceOrganizationSettingsHandler = defineHandler({
  response: OrganizationSettingsSchema,
})

export const patchInstanceOrganizationSettingsHandler = defineHandler({
  json: z.strictObject({
    enabled: z.boolean().nullable().exactOptional(),
    max_allowed_memberships: z.int().nullable().exactOptional(),
    admin_delete_enabled: z.boolean().nullable().exactOptional(),
    domains_enabled: z.boolean().nullable().exactOptional(),
    slug_disabled: z.boolean().nullable().exactOptional(),
    domains_enrollment_modes: z
      .array(z.string())
      .meta({
        description:
          "Specify which enrollment modes to enable for your Organization Domains.\nSupported modes are 'automatic_invitation' & 'automatic_suggestion'.",
      })
      .exactOptional(),
    creator_role_id: z
      .string()
      .nullable()
      .meta({
        description: 'Specify what the default organization role is for an organization creator.',
      })
      .exactOptional(),
    domains_default_role_id: z
      .string()
      .nullable()
      .meta({
        description: 'Specify what the default organization role is for the organization domains.',
      })
      .exactOptional(),
  }),
  response: OrganizationSettingsSchema,
})

export const postWebhooksSvixHandler = defineHandler({ response: SvixURLSchema })

export const deleteWebhooksSvixHandler = defineHandler({})

export const postWebhooksSvixUrlHandler = defineHandler({ response: SvixURLSchema })

export const getJwtTemplatesHandler = defineHandler({
  query: z.object({
    paginated: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(JWTTemplateSchema),
})

export const postJwtTemplatesHandler = defineHandler({
  json: z.object({
    name: z.string().meta({ description: 'JWT template name' }),
    claims: z.object({}).meta({ description: 'JWT template claims in JSON format' }),
    lifetime: z
      .int()
      .min(30)
      .max(315360000)
      .nullable()
      .meta({ description: 'JWT lifetime' })
      .exactOptional(),
    allowed_clock_skew: z
      .int()
      .min(0)
      .max(300)
      .nullable()
      .meta({ description: 'JWT allowed clock skew' })
      .exactOptional(),
    custom_signing_key: z
      .boolean()
      .meta({
        description: 'Whether a custom signing key/algorithm is also provided for this template',
      })
      .exactOptional(),
    signing_algorithm: z
      .string()
      .nullable()
      .meta({
        description:
          'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
      })
      .exactOptional(),
    signing_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
      })
      .exactOptional(),
  }),
  response: JWTTemplateSchema,
})

export const getJwtTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  response: JWTTemplateSchema,
})

export const deleteJwtTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchJwtTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'JWT template name' }),
    claims: z.object({}).meta({ description: 'JWT template claims in JSON format' }),
    lifetime: z
      .int()
      .min(30)
      .max(315360000)
      .nullable()
      .meta({ description: 'JWT lifetime' })
      .exactOptional(),
    allowed_clock_skew: z
      .int()
      .min(0)
      .max(300)
      .nullable()
      .meta({ description: 'JWT allowed clock skew' })
      .exactOptional(),
    custom_signing_key: z
      .boolean()
      .meta({
        description: 'Whether a custom signing key/algorithm is also provided for this template',
      })
      .exactOptional(),
    signing_algorithm: z
      .string()
      .nullable()
      .meta({
        description:
          'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
      })
      .exactOptional(),
    signing_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
      })
      .exactOptional(),
  }),
  response: JWTTemplateSchema,
})

export const getMachinesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    query: z.string().exactOptional(),
    order_by: z.string().default('-created_at').exactOptional(),
  }),
  response: z.object({
    data: z.array(MachineSchema),
    total_count: z.int().meta({ description: 'Total number of machines' }),
  }),
})

export const postMachinesHandler = defineHandler({
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'The name of the machine' }),
    scoped_machines: z
      .array(z.string())
      .max(150)
      .meta({
        description:
          'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
      })
      .exactOptional(),
    default_token_ttl: z
      .int()
      .min(1)
      .max(315360000)
      .default(3600)
      .meta({
        description:
          'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
      })
      .exactOptional(),
  }),
  response: z.intersection(
    MachineSchema,
    z.object({
      secret_key: z
        .string()
        .meta({
          description: 'The secret key for the machine, only returned upon creation.',
          readOnly: true,
        }),
    }),
  ),
})

export const getMachinesMachineIdHandler = defineHandler({
  param: z.object({ machine_id: z.string() }),
  response: MachineSchema,
})

export const deleteMachinesMachineIdHandler = defineHandler({
  param: z.object({ machine_id: z.string() }),
  response: z.object({
    object: z.literal('machine').meta({ description: "String representing the object's type." }),
    id: z.string().meta({ description: 'The ID of the deleted machine' }),
    deleted: z.literal(true).meta({ description: 'Whether the machine was successfully deleted' }),
  }),
})

export const patchMachinesMachineIdHandler = defineHandler({
  param: z.object({ machine_id: z.string() }),
  json: z.object({
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The name of the machine' })
      .exactOptional(),
    default_token_ttl: z
      .int()
      .min(1)
      .max(315360000)
      .meta({
        description:
          'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
      })
      .exactOptional(),
  }),
  response: MachineSchema,
})

export const getMachinesMachineIdSecretKeyHandler = defineHandler({
  param: z.object({ machine_id: z.string() }),
  response: z.object({
    object: z
      .literal('machine_secret_key')
      .meta({ description: "String representing the object's type." }),
    secret: z.string().meta({ description: 'The secret key for the machine.', readOnly: true }),
  }),
})

export const postMachinesMachineIdSecretKeyRotateHandler = defineHandler({
  param: z.object({ machine_id: z.string() }),
  json: z.object({
    previous_token_ttl: z
      .int()
      .min(0)
      .max(28800)
      .meta({
        description:
          'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
      }),
  }),
  response: z.object({
    object: z
      .literal('machine_secret_key')
      .meta({ description: "String representing the object's type." }),
    secret: z.string().meta({ description: 'The secret key for the machine.', readOnly: true }),
  }),
})

export const postMachinesMachineIdScopesHandler = defineHandler({
  param: z.object({ machine_id: z.string() }),
  json: z.object({
    to_machine_id: z
      .string()
      .meta({ description: 'The ID of the machine that will be scoped to the current machine' }),
  }),
  response: MachineScopeSchema,
})

export const deleteMachinesMachineIdScopesOtherMachineIdHandler = defineHandler({
  param: z.object({ machine_id: z.string(), other_machine_id: z.string() }),
  response: z.object({
    object: z
      .literal('machine_scope')
      .meta({ description: "String representing the object's type." }),
    from_machine_id: z
      .string()
      .meta({ description: 'The ID of the machine that had access to the target machine' }),
    to_machine_id: z
      .string()
      .meta({ description: 'The ID of the machine that was being accessed' }),
    deleted: z
      .literal(true)
      .meta({ description: 'Whether the machine scope was successfully deleted' }),
  }),
})

export const getOrganizationsHandler = defineHandler({
  query: z.object({
    include_members_count: z.stringbool().exactOptional(),
    include_missing_member_with_elevated_permissions: z.stringbool().exactOptional(),
    query: z.string().exactOptional(),
    user_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    organization_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    order_by: z.string().default('-created_at').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: OrganizationsSchema,
})

export const postOrganizationsHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .meta({
        description:
          'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
      }),
    created_by: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the User who will become the administrator for the new organization',
      })
      .exactOptional(),
    private_metadata: z
      .any()
      .nullable()
      .meta({
        description: 'Metadata saved on the organization, accessible only from the Backend API',
      })
      .exactOptional(),
    public_metadata: z
      .any()
      .nullable()
      .meta({
        description:
          'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
      })
      .exactOptional(),
    slug: z
      .string()
      .nullable()
      .meta({
        description:
          'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
      })
      .exactOptional(),
    max_allowed_memberships: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'The maximum number of memberships allowed for this organization' })
      .exactOptional(),
    created_at: z
      .string()
      .nullable()
      .meta({
        description:
          'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
      })
      .exactOptional(),
    role_set_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
      })
      .exactOptional(),
  }),
  response: OrganizationSchema,
})

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  query: z.object({
    include_members_count: z.stringbool().exactOptional(),
    include_missing_member_with_elevated_permissions: z.stringbool().exactOptional(),
  }),
  response: OrganizationSchema,
})

export const deleteOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  json: z.strictObject({
    public_metadata: z
      .any()
      .nullable()
      .meta({
        description:
          'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
        deprecated: true,
      })
      .exactOptional(),
    private_metadata: z
      .any()
      .nullable()
      .meta({
        description:
          'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description:
          'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
      })
      .exactOptional(),
    slug: z
      .string()
      .nullable()
      .meta({
        description: 'The new slug of the organization, which needs to be unique in the instance',
      })
      .exactOptional(),
    max_allowed_memberships: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'The maximum number of memberships allowed for this organization' })
      .exactOptional(),
    admin_delete_enabled: z
      .boolean()
      .nullable()
      .meta({
        description: 'If true, an admin can delete this organization with the Frontend API.',
      })
      .exactOptional(),
    self_serve_sso_enabled: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether this organization can configure self-serve enterprise SSO.' })
      .exactOptional(),
    self_serve_directory_sync_enabled: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether this organization can configure self-serve Directory Sync (SCIM).',
      })
      .exactOptional(),
    created_at: z
      .string()
      .nullable()
      .meta({
        description:
          'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
      })
      .exactOptional(),
    role_set_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
      })
      .exactOptional(),
    reassignment_mappings: ReassignmentMappingsSchema.nullable()
      .meta({
        description:
          "Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.\nEvery role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.\nMapping a role that both role sets include moves its members to the destination role.\nMemberships are reassigned asynchronously after the response.",
      })
      .exactOptional(),
  }),
  response: OrganizationSchema,
})

export const putOrganizationsOrganizationIdMetadataHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  json: z.strictObject({
    public_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
      })
      .exactOptional(),
    private_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
      })
      .exactOptional(),
  }),
  response: OrganizationSchema,
})

export const patchOrganizationsOrganizationIdMetadataHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  json: z.strictObject({
    public_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
      })
      .exactOptional(),
    private_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
      })
      .exactOptional(),
  }),
  response: OrganizationSchema,
})

export const putOrganizationsOrganizationIdLogoHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  form: z.object({
    uploader_user_id: z
      .string()
      .meta({ description: 'The ID of the user that will be credited with the image upload.' })
      .exactOptional(),
    file: z.file(),
  }),
  response: OrganizationWithLogoSchema,
})

export const deleteOrganizationsOrganizationIdLogoHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  response: OrganizationSchema,
})

export const getOrganizationsOrganizationIdBillingSubscriptionHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  response: CommerceSubscriptionSchema,
})

export const getOrganizationsOrganizationIdBillingCreditsHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  response: CommerceCreditBalanceResponseSchema,
})

export const postOrganizationsOrganizationIdBillingCreditsHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  json: AdjustCreditBalanceRequestSchema,
  response: CommerceCreditLedgerResponseSchema,
})

export const getOrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  query: z.object({
    status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
    email_address: z.string().exactOptional(),
    order_by: z.string().default('-created_at').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: OrganizationInvitationsSchema,
})

export const postOrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  json: z.object({
    email_address: z
      .string()
      .meta({
        description:
          'The email address of the new member that is going to be invited to the organization',
      }),
    inviter_user_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
      })
      .exactOptional(),
    role: z.string().meta({ description: 'The role of the new member in the organization' }),
    public_metadata: z
      .any()
      .nullable()
      .meta({
        description:
          'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
      })
      .exactOptional(),
    private_metadata: z
      .any()
      .nullable()
      .meta({
        description:
          'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
      })
      .exactOptional(),
    expires_in_days: z
      .int()
      .min(1)
      .max(365)
      .nullable()
      .meta({
        description:
          'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
      })
      .exactOptional(),
    notify: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
      })
      .exactOptional(),
  }),
  response: OrganizationInvitationSchema,
})

export const postOrganizationsOrganizationIdInvitationsBulkHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  json: z
    .array(
      z.object({
        email_address: z
          .string()
          .meta({
            description:
              'The email address of the new member that is going to be invited to the organization',
          }),
        inviter_user_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
          })
          .exactOptional(),
        role: z.string().meta({ description: 'The role of the new member in the organization' }),
        public_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
          })
          .exactOptional(),
        redirect_url: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
          })
          .exactOptional(),
        expires_in_days: z
          .int()
          .min(1)
          .max(365)
          .nullable()
          .meta({
            description:
              'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
          })
          .exactOptional(),
        notify: z
          .boolean()
          .nullable()
          .default(true)
          .meta({
            description:
              'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          })
          .exactOptional(),
      }),
    )
    .min(1)
    .max(10),
  response: OrganizationInvitationsSchema,
})

export const getOrganizationsOrganizationIdInvitationsPendingHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: OrganizationInvitationsSchema,
})

export const getOrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: z.object({ organization_id: z.string(), invitation_id: z.string() }),
  response: OrganizationInvitationSchema,
})

export const postOrganizationsOrganizationIdInvitationsInvitationIdRevokeHandler = defineHandler({
  param: z.object({ organization_id: z.string(), invitation_id: z.string() }),
  json: z.object({
    requesting_user_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
      })
      .exactOptional(),
  }),
  response: OrganizationInvitationSchema,
})

export const getOrganizationsOrganizationIdMembershipsHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  query: z.object({
    order_by: z.string().exactOptional(),
    user_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    email_address: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    phone_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    username: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    web3_wallet: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    role: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    query: z.string().exactOptional(),
    email_address_query: z.string().exactOptional(),
    phone_number_query: z.string().exactOptional(),
    username_query: z.string().exactOptional(),
    name_query: z.string().exactOptional(),
    last_active_at_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    last_active_at_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    created_at_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    created_at_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: OrganizationMembershipsSchema,
})

export const postOrganizationsOrganizationIdMembershipsHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  json: z.object({
    user_id: z
      .string()
      .meta({
        description:
          'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
      }),
    role: z
      .string()
      .meta({ description: 'The role that the new member will have in the organization.' }),
    public_metadata: z
      .any()
      .nullable()
      .meta({
        description:
          'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
      })
      .exactOptional(),
    private_metadata: z
      .any()
      .nullable()
      .meta({
        description:
          'Metadata saved on the organization membership that is only visible to your backend.',
      })
      .exactOptional(),
  }),
  response: OrganizationMembershipSchema,
})

export const deleteOrganizationsOrganizationIdMembershipsUserIdHandler = defineHandler({
  param: z.object({ organization_id: z.string(), user_id: z.string() }),
  response: OrganizationMembershipSchema,
})

export const patchOrganizationsOrganizationIdMembershipsUserIdHandler = defineHandler({
  param: z.object({ organization_id: z.string(), user_id: z.string() }),
  json: z.object({
    role: z.string().meta({ description: 'The new role of the given membership.' }),
  }),
  response: OrganizationMembershipSchema,
})

export const patchOrganizationsOrganizationIdMembershipsUserIdMetadataHandler = defineHandler({
  param: z.object({ organization_id: z.string(), user_id: z.string() }),
  json: z.strictObject({
    public_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
      })
      .exactOptional(),
    private_metadata: z
      .any()
      .meta({
        description:
          'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
      })
      .exactOptional(),
  }),
  response: OrganizationMembershipSchema,
})

export const getOrganizationsOrganizationIdDomainsHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  query: z.object({
    verified: z.string().exactOptional(),
    enrollment_mode: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: OrganizationDomainsSchema,
})

export const postOrganizationsOrganizationIdDomainsHandler = defineHandler({
  param: z.object({ organization_id: z.string() }),
  json: z.strictObject({
    name: z.string().meta({ description: 'The name of the new domain' }).exactOptional(),
    enrollment_mode: z
      .string()
      .meta({
        description:
          'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
      })
      .exactOptional(),
    verified: z
      .boolean()
      .nullable()
      .meta({ description: "The status of domain's verification. Defaults to true" })
      .exactOptional(),
  }),
  response: OrganizationDomainSchema,
})

export const deleteOrganizationsOrganizationIdDomainsDomainIdHandler = defineHandler({
  param: z.object({ organization_id: z.string(), domain_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchOrganizationsOrganizationIdDomainsDomainIdHandler = defineHandler({
  param: z.object({ organization_id: z.string(), domain_id: z.string() }),
  json: z.object({
    enrollment_mode: z
      .string()
      .nullable()
      .meta({
        description:
          'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
      })
      .exactOptional(),
    verified: z
      .boolean()
      .nullable()
      .meta({ description: "The status of the domain's verification" })
      .exactOptional(),
  }),
  response: OrganizationDomainSchema,
})

export const postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnershipHandler = defineHandler({
  param: z.object({ organization_id: z.string(), domain_id: z.string() }),
  response: OrganizationDomainSchema,
})

export const getOrganizationRolesHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    order_by: z.string().default('-created_at').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: RolesSchema,
})

export const postOrganizationRolesHandler = defineHandler({
  json: z.strictObject({
    name: z.string().meta({ description: 'The name of the new organization role' }),
    key: z
      .string()
      .meta({
        description:
          "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
      }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Optional description for the role' })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Array of permission IDs to assign to the role' })
      .exactOptional(),
    include_in_initial_role_set: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether this role should be included in the initial role set' })
      .exactOptional(),
  }),
  response: RoleSchema,
})

export const getOrganizationRolesOrganizationRoleIdHandler = defineHandler({
  param: z.object({ organization_role_id: z.string() }),
  response: RoleSchema,
})

export const deleteOrganizationRolesOrganizationRoleIdHandler = defineHandler({
  param: z.object({ organization_role_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchOrganizationRolesOrganizationRoleIdHandler = defineHandler({
  param: z.object({ organization_role_id: z.string() }),
  json: z.object({
    name: z
      .string()
      .nullable()
      .meta({ description: 'The new name for the organization role' })
      .exactOptional(),
    key: z
      .string()
      .nullable()
      .meta({
        description:
          "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Optional description for the role' })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
      })
      .exactOptional(),
  }),
  response: RoleSchema,
})

export const postOrganizationRolesOrganizationRoleIdPermissionsPermissionIdHandler = defineHandler({
  param: z.object({ organization_role_id: z.string(), permission_id: z.string() }),
  response: RoleSchema,
})

export const deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionIdHandler =
  defineHandler({
    param: z.object({ organization_role_id: z.string(), permission_id: z.string() }),
    response: RoleSchema,
  })

export const getOrganizationDomainsHandler = defineHandler({
  query: z.object({
    organization_id: z.string().exactOptional(),
    verified: z.enum(['true', 'false']).exactOptional(),
    enrollment_mode: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    query: z.string().exactOptional(),
    domains: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    order_by: z.string().default('-created_at').exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
  }),
  response: OrganizationDomainsSchema,
})

export const postProxyChecksHandler = defineHandler({
  json: z.object({
    domain_id: z
      .string()
      .meta({ description: 'The ID of the domain that will be updated.' })
      .exactOptional(),
    proxy_url: z
      .string()
      .meta({
        description:
          'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
      })
      .exactOptional(),
  }),
  response: ProxyCheckSchema,
})

export const getRedirectUrlsHandler = defineHandler({
  query: z.object({
    paginated: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(RedirectURLSchema),
})

export const postRedirectUrlsHandler = defineHandler({
  json: z.object({
    url: z
      .string()
      .meta({
        description:
          'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
      }),
  }),
  response: RedirectURLSchema,
})

export const getRedirectUrlsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RedirectURLSchema,
})

export const deleteRedirectUrlsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeletedObjectSchema,
})

export const postSignInTokensHandler = defineHandler({
  json: z.object({
    user_id: z
      .string()
      .meta({ description: 'The ID of the user that can use the newly created sign in token' }),
    org_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the organization to activate when the user signs in.\nOrganizations must be enabled for the instance, and the user must be a member of the organization.',
      })
      .exactOptional(),
    expires_in_seconds: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'Optional parameter to specify the life duration of the sign in token in seconds.\nBy default, the duration is 30 days, or 10 minutes when `second_factor_verification` is set.',
      })
      .exactOptional(),
    second_factor_verification: z
      .enum(['fresh', 'stale'])
      .nullable()
      .meta({
        description:
          "Optional parameter that lets a user with a second factor enabled complete the sign in without being prompted for it.\nWhen omitted, redeeming the token completes only the first factor, and the user must still complete their second factor.\n`fresh`: the second factor is treated as verified at sign in. The session token's `fva` claim reports a second factor age of 0.\n`stale`: the second factor is treated as unverified. The session token's `fva` claim reports the maximum second factor age of 99999, so any reverification that requires a second factor prompts the user to complete one.\nHas no effect for users without a second factor enabled.\nA token created with this parameter signs in a user with a second factor enabled without prompting for it, so `expires_in_seconds` defaults to 10 minutes. We recommend keeping it short.",
      })
      .exactOptional(),
    honor_lockout: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When `true`, creating the token is rejected with a `user_locked` error if the user is locked, and so is redeeming it. A token rejected on redemption stays pending and can be redeemed once the user is unlocked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.',
      })
      .exactOptional(),
  }),
  response: SignInTokenSchema,
})

export const postSignInTokensSignInTokenIdRevokeHandler = defineHandler({
  param: z.object({ sign_in_token_id: z.string() }),
  response: SignInTokenSchema,
})

export const getSignUpsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SignUpSchema,
})

export const patchSignUpsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    external_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
      })
      .exactOptional(),
    custom_action: z
      .boolean()
      .nullable()
      .meta({ description: 'If true, the sign-up will be marked as a custom action.' })
      .exactOptional(),
  }),
  response: SignUpSchema,
})

export const getOauthApplicationsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z.string().default('+created_at').exactOptional(),
    name_query: z.string().exactOptional(),
    client_id_metadata_document: z.stringbool().default(false).exactOptional(),
  }),
  response: OAuthApplicationsSchema,
})

export const postOauthApplicationsHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .meta({
        description:
          "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
      })
      .exactOptional(),
    client_id_metadata_document_url: z
      .string()
      .meta({
        description:
          "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
        examples: ['https://mcp-client.example.com/oauth/client-metadata.json'],
      })
      .exactOptional(),
    redirect_uris: z
      .array(z.string())
      .nullable()
      .meta({ description: 'An array of redirect URIs of the new OAuth application' })
      .exactOptional(),
    callback_url: z
      .string()
      .max(1024)
      .nullable()
      .meta({ description: 'The callback URL of the new OAuth application', deprecated: true })
      .exactOptional(),
    scopes: z
      .string()
      .max(1024)
      .nullable()
      .default('profile email')
      .meta({
        description:
          "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
        examples: ['profile email public_metadata'],
      })
      .exactOptional(),
    consent_screen_enabled: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description: 'True to enable a consent screen to display in the authentication flow.',
      })
      .exactOptional(),
    pkce_required: z
      .boolean()
      .nullable()
      .default(false)
      .meta({ description: 'True to require the Proof Key of Code Exchange (PKCE) flow.' })
      .exactOptional(),
    audience_uri: z
      .string()
      .nullable()
      .meta({
        description:
          'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
      })
      .exactOptional(),
    token_exchange_enabled: z
      .boolean()
      .meta({
        description:
          'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
      })
      .exactOptional(),
    adopt_audience_resource: z
      .boolean()
      .meta({
        description:
          "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
      })
      .exactOptional(),
    device_authorization_grant_enabled: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
      })
      .exactOptional(),
    public: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
      })
      .exactOptional(),
  }),
  response: OAuthApplicationWithSecretSchema,
})

export const getOauthApplicationsOauthApplicationIdHandler = defineHandler({
  param: z.object({ oauth_application_id: z.string() }),
  response: OAuthApplicationSchema,
})

export const deleteOauthApplicationsOauthApplicationIdHandler = defineHandler({
  param: z.object({ oauth_application_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchOauthApplicationsOauthApplicationIdHandler = defineHandler({
  param: z.object({ oauth_application_id: z.string() }),
  json: z.strictObject({
    name: z
      .string()
      .nullable()
      .meta({ description: 'The new name of the OAuth application.\nMax length: 256' })
      .exactOptional(),
    redirect_uris: z
      .array(z.string())
      .nullable()
      .meta({ description: 'An array of redirect URIs of the new OAuth application' })
      .exactOptional(),
    callback_url: z
      .string()
      .max(1024)
      .nullable()
      .meta({ description: 'The new callback URL of the OAuth application', deprecated: true })
      .exactOptional(),
    scopes: z
      .string()
      .max(1024)
      .nullable()
      .meta({
        description:
          "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
        examples: ['profile email offline_access public_metadata private_metadata'],
      })
      .exactOptional(),
    consent_screen_enabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
      })
      .exactOptional(),
    pkce_required: z
      .boolean()
      .nullable()
      .meta({ description: 'True to require the Proof Key of Code Exchange (PKCE) flow.' })
      .exactOptional(),
    audience_uri: z
      .string()
      .nullable()
      .meta({
        description:
          'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
      })
      .exactOptional(),
    token_exchange_enabled: z
      .boolean()
      .meta({
        description:
          'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
      })
      .exactOptional(),
    adopt_audience_resource: z
      .boolean()
      .meta({
        description:
          "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
      })
      .exactOptional(),
    device_authorization_grant_enabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
      })
      .exactOptional(),
    public: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
      })
      .exactOptional(),
  }),
  response: OAuthApplicationSchema,
})

export const putOauthApplicationsOauthApplicationIdLogoHandler = defineHandler({
  param: z.object({ oauth_application_id: z.string() }),
  form: z.object({
    uploader_user_id: z
      .string()
      .meta({ description: 'The ID of the user that will be credited with the image upload.' })
      .exactOptional(),
    file: z.file(),
  }),
  response: OAuthApplicationSchema,
})

export const postOauthApplicationsOauthApplicationIdRotateSecretHandler = defineHandler({
  param: z.object({ oauth_application_id: z.string() }),
  response: OAuthApplicationWithSecretSchema,
})

export const postOauthApplicationsOauthApplicationIdRevokeTokenHandler = defineHandler({
  param: z.object({ oauth_application_id: z.string() }),
  json: z.strictObject({
    token: z
      .string()
      .meta({
        description:
          'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
      }),
  }),
})

export const postOauthApplicationsAccessTokensVerifyHandler = defineHandler({
  json: z.object({
    access_token: z
      .string()
      .meta({ description: 'The access token to verify.', examples: ['XXXXXXXXXXXXXX'] })
      .exactOptional(),
    secret: z
      .string()
      .meta({
        description: 'The access token to verify. This is deprecated, use `access_token` instead.',
        examples: ['XXXXXXXXXXXXXX'],
        deprecated: true,
      })
      .exactOptional(),
  }),
  response: z.union([
    z.strictObject({
      object: z
        .literal('clerk_idp_oauth_access_token')
        .meta({ examples: ['clerk_idp_oauth_access_token'] }),
      id: z
        .string()
        .regex(/^oat_[0-9A-Fa-f]{32}$/)
        .meta({ examples: ['oat_0ef5a7a33d87ed87ee7954c845d80450'] }),
      client_id: z.string().meta({ examples: ['client_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      subject: z
        .string()
        .regex(/^user_\w{27}$/)
        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
      aud: z
        .array(z.string())
        .meta({
          description: 'The audiences of the access token. Omitted when no audience is set.',
          examples: [['https://api.example.com']],
        })
        .exactOptional(),
      act: z
        .object({
          iss: z.string().exactOptional(),
          sub: z.string(),
          act: z.object({ iss: z.string().exactOptional(), sub: z.string() }).exactOptional(),
        })
        .meta({
          description:
            'The actor chain of an access token issued by an OAuth 2.0 Token Exchange (RFC 8693 section 4.1). Omitted for other access tokens.',
          examples: [
            {
              iss: 'https://clerk.example.com',
              sub: 'client_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
              act: { iss: 'https://clerk.example.com', sub: 'client_3yiGkFJ6Y3rXSwuW24CaTk9I7El' },
            },
          ],
        })
        .exactOptional(),
      org_id: z
        .string()
        .meta({
          description: 'The default organization of the grant. Omitted when the grant has none.',
        })
        .exactOptional(),
      granted_orgs: z
        .array(z.object({ id: z.string().min(1), name: z.string() }))
        .meta({
          description:
            'The organizations the user granted in one consent, default first. Present only when two or more were granted.',
        })
        .exactOptional(),
      revoked: z.boolean().meta({ examples: [false] }),
      revocation_reason: z
        .string()
        .nullable()
        .meta({ examples: ['Revoked by user'] }),
      expired: z.boolean().meta({ examples: [false] }),
      expiration: z
        .number()
        .nullable()
        .meta({ examples: [1716883200] }),
      created_at: z.number().meta({ examples: [1716883200] }),
      updated_at: z.number().meta({ examples: [1716883200] }),
    }),
    z.strictObject({
      active: z
        .literal(false)
        .meta({
          description: 'Indicates that a JWT access token is not active (expired)',
          examples: [false],
        }),
    }),
  ]),
})

export const getSamlConnectionsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    query: z.string().exactOptional(),
    order_by: z.string().exactOptional(),
    organization_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: SAMLConnectionsSchema,
})

export const postSamlConnectionsHandler = defineHandler({
  json: z.union([z.any(), z.any()]),
  response: SAMLConnectionSchema,
})

export const getSamlConnectionsSamlConnectionIdHandler = defineHandler({
  param: z.object({ saml_connection_id: z.string() }),
  response: SAMLConnectionSchema,
})

export const deleteSamlConnectionsSamlConnectionIdHandler = defineHandler({
  param: z.object({ saml_connection_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchSamlConnectionsSamlConnectionIdHandler = defineHandler({
  param: z.object({ saml_connection_id: z.string() }),
  json: z.strictObject({
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the new SAML Connection' })
      .exactOptional(),
    domain: z
      .string()
      .nullable()
      .meta({ description: 'The domain to use for the new SAML Connection', deprecated: true })
      .exactOptional(),
    domains: z
      .array(z.string())
      .nullable()
      .meta({ description: 'A list of the domains on use for the SAML connection' })
      .exactOptional(),
    idp_entity_id: z
      .string()
      .nullable()
      .meta({ description: 'The Entity ID as provided by the IdP' })
      .exactOptional(),
    idp_sso_url: z
      .string()
      .nullable()
      .meta({ description: 'The SSO URL as provided by the IdP' })
      .exactOptional(),
    idp_certificate: z
      .string()
      .nullable()
      .meta({
        description:
          "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
        deprecated: true,
      })
      .exactOptional(),
    idp_certificates: z
      .array(z.string())
      .min(1)
      .max(5)
      .meta({
        description:
          "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
      })
      .exactOptional(),
    idp_metadata_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
      })
      .exactOptional(),
    idp_metadata: z
      .string()
      .nullable()
      .meta({
        description:
          'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
      })
      .exactOptional(),
    organization_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the organization to which users of this SAML Connection will be added',
      })
      .exactOptional(),
    attribute_mapping: z
      .strictObject({
        user_id: z.string().exactOptional(),
        email_address: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "Define the attribute name mapping between Identity Provider and Clerk's user properties",
      })
      .exactOptional(),
    active: z
      .boolean()
      .nullable()
      .meta({ description: 'Activate or de-activate the SAML Connection' })
      .exactOptional(),
    sync_user_attributes: z
      .boolean()
      .nullable()
      .meta({ description: "Controls whether to update the user's attributes in each sign-in" })
      .exactOptional(),
    allow_subdomains: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Allow users with an email address subdomain to use this connection in order to authenticate',
      })
      .exactOptional(),
    allow_idp_initiated: z
      .boolean()
      .nullable()
      .meta({ description: 'Enable or deactivate IdP-initiated flows' })
      .exactOptional(),
    disable_additional_identifications: z
      .boolean()
      .nullable()
      .meta({ description: 'Enable or deactivate additional identifications' })
      .exactOptional(),
    allow_organization_account_linking: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether this connection supports account linking via organization membership',
      })
      .exactOptional(),
    force_authn: z
      .boolean()
      .meta({ description: 'Enable or deactivate ForceAuthn' })
      .exactOptional(),
    login_hint: z
      .strictObject({
        mode: z
          .enum(['email_address', 'custom_attribute', 'off'])
          .meta({ description: 'Controls the login_hint sent to the IdP on SSO sign-in' }),
        source: z
          .string()
          .meta({
            description:
              'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Configuration for the login_hint sent to the IdP on SSO sign-in' })
      .exactOptional(),
    consent_verified_domains_deletion: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
      })
      .exactOptional(),
  }),
  response: SAMLConnectionSchema,
})

export const getEnterpriseConnectionsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    organization_id: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
  }),
  response: EnterpriseConnectionsSchema,
})

export const postEnterpriseConnectionsHandler = defineHandler({
  json: z.strictObject({
    name: z.string().meta({ description: 'The display name of the connection' }),
    provider: z
      .enum([
        'saml_custom',
        'saml_okta',
        'saml_google',
        'saml_microsoft',
        'oidc_custom',
        'oidc_github_enterprise',
        'oidc_gitlab',
      ])
      .meta({
        description:
          'The identity provider (e.g. saml_custom, oidc_custom, oidc_github_enterprise, oidc_gitlab)',
      }),
    domains: z
      .array(z.string())
      .min(1)
      .meta({
        description:
          'Domains associated with the enterprise connection (required; at least one). Values are normalized to lowercase. Each domain must be a valid fully qualified domain name.',
      }),
    organization_id: z
      .string()
      .nullable()
      .meta({ description: 'Organization ID when the connection is linked to an organization' })
      .exactOptional(),
    allow_organization_account_linking: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether this connection supports account linking via organization membership',
      })
      .exactOptional(),
    active: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether the enterprise connection is active. When true, IdP metadata must be provided via the `saml` object.',
      })
      .exactOptional(),
    saml: z
      .strictObject({
        idp_entity_id: z.string().nullable().meta({ description: 'IdP entity ID' }).exactOptional(),
        idp_sso_url: z.string().nullable().meta({ description: 'IdP SSO URL' }).exactOptional(),
        idp_certificate: z
          .string()
          .nullable()
          .meta({
            description:
              "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
            deprecated: true,
          })
          .exactOptional(),
        idp_certificates: z
          .array(z.string())
          .min(1)
          .max(5)
          .meta({
            description:
              "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
          })
          .exactOptional(),
        idp_metadata_url: z
          .string()
          .nullable()
          .meta({ description: 'URL to IdP metadata' })
          .exactOptional(),
        idp_metadata: z
          .string()
          .nullable()
          .meta({ description: 'Raw IdP metadata XML' })
          .exactOptional(),
        attribute_mapping: z
          .strictObject({
            user_id: z.string().nullable().exactOptional(),
            email_address: z.string().nullable().exactOptional(),
            first_name: z.string().nullable().exactOptional(),
            last_name: z.string().nullable().exactOptional(),
          })
          .nullable()
          .meta({ description: 'Attribute mapping for SAML attributes' })
          .exactOptional(),
        allow_subdomains: z.boolean().nullable().exactOptional(),
        allow_idp_initiated: z.boolean().nullable().exactOptional(),
        force_authn: z.boolean().nullable().exactOptional(),
        login_hint: z
          .strictObject({
            mode: z
              .enum(['email_address', 'custom_attribute', 'off'])
              .meta({ description: 'Controls the login_hint sent to the IdP on SSO sign-in' }),
            source: z
              .string()
              .meta({
                description:
                  'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Configuration for the login_hint sent to the IdP on SSO sign-in' })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'SAML connection-specific properties. Only applied when the enterprise connection uses SAML (e.g. provider is saml_custom).\nUse this to set IdP configuration, attribute mapping, and other SAML-specific settings at creation time.',
      })
      .exactOptional(),
    oidc: z
      .strictObject({
        client_id: z.string().nullable().meta({ description: 'OIDC client ID' }).exactOptional(),
        client_secret: z
          .string()
          .nullable()
          .meta({ description: 'OIDC client secret' })
          .exactOptional(),
        discovery_url: z
          .string()
          .nullable()
          .meta({ description: 'OIDC discovery URL' })
          .exactOptional(),
        auth_url: z
          .string()
          .nullable()
          .meta({ description: 'OIDC authorization URL' })
          .exactOptional(),
        token_url: z.string().nullable().meta({ description: 'OIDC token URL' }).exactOptional(),
        user_info_url: z
          .string()
          .nullable()
          .meta({ description: 'OIDC userinfo URL' })
          .exactOptional(),
        requires_pkce: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether PKCE is required (must be true for public clients with no client secret)',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. provider is oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
      })
      .exactOptional(),
    custom_attributes: z
      .array(
        z.strictObject({
          name: z.string().min(1).meta({ description: 'Display name for the custom attribute' }),
          key: z
            .string()
            .regex(/^[^_][A-Za-z0-9_-]*$/)
            .min(1)
            .meta({ description: "Key used to store the attribute in the user's metadata" }),
          sso_path: z
            .string()
            .meta({ description: 'Path to extract the attribute value from SSO claims' })
            .exactOptional(),
          scim_path: z
            .string()
            .meta({
              description: 'GJSON path to extract the attribute value from SCIM user resources',
            })
            .exactOptional(),
          directory_path: z
            .string()
            .meta({
              description:
                'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
            })
            .exactOptional(),
          multi_valued: z
            .boolean()
            .meta({
              description:
                'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
      })
      .exactOptional(),
  }),
  response: EnterpriseConnectionSchema,
})

export const getEnterpriseConnectionsEnterpriseConnectionIdHandler = defineHandler({
  param: z.object({ enterprise_connection_id: z.string() }),
  response: EnterpriseConnectionSchema,
})

export const deleteEnterpriseConnectionsEnterpriseConnectionIdHandler = defineHandler({
  param: z.object({ enterprise_connection_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchEnterpriseConnectionsEnterpriseConnectionIdHandler = defineHandler({
  param: z.object({ enterprise_connection_id: z.string() }),
  json: z.strictObject({
    name: z
      .string()
      .nullable()
      .meta({ description: 'The display name of the enterprise connection' })
      .exactOptional(),
    domains: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Domains associated with the enterprise connection. Values are normalized to lowercase.\nEmpty array means ignored (no change); non-empty array means set domains to the given list (replaces existing).',
      })
      .exactOptional(),
    active: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether the enterprise connection is active. When set to true (enabling), any existing verified organization domains for the same domain(s) will be removed so the connection can be enabled.',
      })
      .exactOptional(),
    sync_user_attributes: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether to sync user attributes on sign-in' })
      .exactOptional(),
    disable_additional_identifications: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether to disable additional identifications' })
      .exactOptional(),
    allow_organization_account_linking: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether this connection supports account linking via organization membership',
      })
      .exactOptional(),
    organization_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Organization ID to link to this enterprise connection. Only linking is supported; sending this field sets or changes the linked organization. There is no way to unlink an organization once linked.',
      })
      .exactOptional(),
    saml: z
      .strictObject({
        name: z
          .string()
          .nullable()
          .meta({ description: 'Display name of the SAML connection' })
          .exactOptional(),
        idp_entity_id: z.string().nullable().meta({ description: 'IdP entity ID' }).exactOptional(),
        idp_sso_url: z.string().nullable().meta({ description: 'IdP SSO URL' }).exactOptional(),
        idp_certificate: z
          .string()
          .nullable()
          .meta({
            description:
              "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
            deprecated: true,
          })
          .exactOptional(),
        idp_certificates: z
          .array(z.string())
          .min(1)
          .max(5)
          .meta({
            description:
              "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
          })
          .exactOptional(),
        idp_metadata_url: z
          .string()
          .nullable()
          .meta({ description: 'URL to IdP metadata' })
          .exactOptional(),
        idp_metadata: z
          .string()
          .nullable()
          .meta({ description: 'Raw IdP metadata XML' })
          .exactOptional(),
        attribute_mapping: z
          .strictObject({
            user_id: z.string().nullable().exactOptional(),
            email_address: z.string().nullable().exactOptional(),
            first_name: z.string().nullable().exactOptional(),
            last_name: z.string().nullable().exactOptional(),
          })
          .nullable()
          .meta({ description: 'Attribute mapping for SAML attributes' })
          .exactOptional(),
        allow_subdomains: z.boolean().nullable().exactOptional(),
        allow_idp_initiated: z.boolean().nullable().exactOptional(),
        force_authn: z.boolean().nullable().exactOptional(),
        login_hint: z
          .strictObject({
            mode: z
              .enum(['email_address', 'custom_attribute', 'off'])
              .meta({ description: 'Controls the login_hint sent to the IdP on SSO sign-in' }),
            source: z
              .string()
              .meta({
                description:
                  'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Configuration for the login_hint sent to the IdP on SSO sign-in' })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'SAML connection-specific properties. Only applied when the enterprise connection uses SAML.\nUse this to update IdP configuration, attribute mapping, and other SAML-specific settings.',
      })
      .exactOptional(),
    oidc: z
      .strictObject({
        client_id: z.string().nullable().meta({ description: 'OIDC client ID' }).exactOptional(),
        client_secret: z
          .string()
          .nullable()
          .meta({ description: 'OIDC client secret' })
          .exactOptional(),
        discovery_url: z
          .string()
          .nullable()
          .meta({ description: 'OIDC discovery URL' })
          .exactOptional(),
        auth_url: z
          .string()
          .nullable()
          .meta({ description: 'OIDC authorization URL' })
          .exactOptional(),
        token_url: z.string().nullable().meta({ description: 'OIDC token URL' }).exactOptional(),
        user_info_url: z
          .string()
          .nullable()
          .meta({ description: 'OIDC userinfo URL' })
          .exactOptional(),
        requires_pkce: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether PKCE is required (must be true for public clients with no client secret)',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
      })
      .exactOptional(),
    custom_attributes: z
      .array(
        z.strictObject({
          name: z.string().min(1).meta({ description: 'Display name for the custom attribute' }),
          key: z
            .string()
            .regex(/^[^_][A-Za-z0-9_-]*$/)
            .min(1)
            .meta({ description: "Key used to store the attribute in the user's metadata" }),
          sso_path: z
            .string()
            .meta({ description: 'Path to extract the attribute value from SSO claims' })
            .exactOptional(),
          scim_path: z
            .string()
            .meta({
              description: 'GJSON path to extract the attribute value from SCIM user resources',
            })
            .exactOptional(),
          directory_path: z
            .string()
            .meta({
              description:
                'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
            })
            .exactOptional(),
          multi_valued: z
            .boolean()
            .meta({
              description:
                'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
            })
            .exactOptional(),
        }),
      )
      .nullable()
      .meta({
        description:
          "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
      })
      .exactOptional(),
  }),
  response: EnterpriseConnectionSchema,
})

export const getEnterpriseConnectionsEnterpriseConnectionIdTestRunsHandler = defineHandler({
  param: z.object({ enterprise_connection_id: z.string() }),
  query: z.object({
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['pending', 'success', 'failed'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: EnterpriseConnectionTestRunsSchema,
})

export const postEnterpriseConnectionsEnterpriseConnectionIdTestRunsHandler = defineHandler({
  param: z.object({ enterprise_connection_id: z.string() }),
  response: EnterpriseConnectionTestRunResponseSchema,
})

export const postTestingTokensHandler = defineHandler({ response: TestingTokenSchema })

export const getOrganizationMembershipsHandler = defineHandler({
  query: z.object({
    order_by: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: OrganizationMembershipsSchema,
})

export const getWaitlistEntriesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    query: z.string().exactOptional(),
    status: z.enum(['pending', 'invited', 'completed', 'rejected']).exactOptional(),
    order_by: z.string().default('-created_at').exactOptional(),
  }),
  response: z.object({
    data: z.array(WaitlistEntrySchema),
    total_count: z.int().meta({ description: 'Total number of waitlist entries' }),
  }),
})

export const postWaitlistEntriesHandler = defineHandler({
  json: z.object({
    email_address: z.string().meta({ description: 'The email address to add to the waitlist' }),
    notify: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
      })
      .exactOptional(),
  }),
  response: WaitlistEntrySchema,
})

export const deleteWaitlistEntriesWaitlistEntryIdHandler = defineHandler({
  param: z.object({ waitlist_entry_id: z.string() }),
  response: DeletedObjectSchema,
})

export const postWaitlistEntriesWaitlistEntryIdInviteHandler = defineHandler({
  param: z.object({ waitlist_entry_id: z.string() }),
  json: z.object({
    ignore_existing: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
      })
      .exactOptional(),
  }),
  response: WaitlistEntrySchema,
})

export const postWaitlistEntriesWaitlistEntryIdRejectHandler = defineHandler({
  param: z.object({ waitlist_entry_id: z.string() }),
  response: WaitlistEntrySchema,
})

export const getCommercePlansHandler = defineHandler({
  query: z.object({
    paginated: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    payer_type: z.enum(['user', 'org']).exactOptional(),
  }),
  response: PaginatedCommercePlanResponseSchema,
})

export const getCommerceSubscriptionItemsHandler = defineHandler({
  query: z.object({
    paginated: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    status: z.enum(['active', 'ended', 'past_due', 'upcoming', 'free_trial']).exactOptional(),
    payer_type: z.enum(['user', 'org']).exactOptional(),
    plan_id: z.string().exactOptional(),
    include_free: z.stringbool().default(false).exactOptional(),
    query: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    organization_id: z.string().exactOptional(),
  }),
  response: PaginatedCommerceSubscriptionItemResponseSchema,
})

export const deleteCommerceSubscriptionItemsSubscriptionItemIdHandler = defineHandler({
  param: z.object({ subscription_item_id: z.string() }),
  query: z.object({ end_now: z.stringbool().default(false).exactOptional() }),
  response: CommerceSubscriptionItemSchema,
})

export const postBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrialHandler = defineHandler({
  param: z.object({ subscription_item_id: z.string() }),
  json: ExtendFreeTrialRequestSchema,
  response: CommerceSubscriptionItemSchema,
})

export const postBillingSubscriptionItemsSubscriptionItemIdPriceTransitionHandler = defineHandler({
  param: z.object({ subscription_item_id: z.string() }),
  json: PriceTransitionRequestSchema,
  response: CommercePriceTransitionResponseSchema,
})

export const postBillingSubscriptionItemsSubscriptionItemIdDiscountsHandler = defineHandler({
  param: z.object({ subscription_item_id: z.string() }),
  json: ApplyCommerceDiscountRequestSchema,
  response: CommerceDiscountRedemptionResponseSchema,
})

export const deleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountIdHandler =
  defineHandler({
    param: z.object({ subscription_item_id: z.string(), discount_id: z.string() }),
    response: CommerceDiscountRedemptionResponseSchema,
  })

export const getOrganizationPermissionsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    order_by: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: PermissionsSchema,
})

export const postOrganizationPermissionsHandler = defineHandler({
  json: z.object({
    name: z.string().meta({ description: 'The name of the permission.' }),
    key: z
      .string()
      .meta({
        description:
          'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
      }),
    description: z
      .string()
      .meta({ description: 'A description of the permission.' })
      .exactOptional(),
  }),
  response: PermissionSchema,
})

export const getOrganizationPermissionsPermissionIdHandler = defineHandler({
  param: z.object({ permission_id: z.string() }),
  response: PermissionSchema,
})

export const deleteOrganizationPermissionsPermissionIdHandler = defineHandler({
  param: z.object({ permission_id: z.string() }),
  response: DeletedObjectSchema,
})

export const patchOrganizationPermissionsPermissionIdHandler = defineHandler({
  param: z.object({ permission_id: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'The name of the permission.' }).exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the permission.' })
      .exactOptional(),
  }),
  response: PermissionSchema,
})

export const getRoleSetsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    order_by: z.string().default('-created_at').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: RoleSetsSchema,
})

export const postRoleSetsHandler = defineHandler({
  json: z.strictObject({
    name: z.string().meta({ description: 'The name of the new role set' }),
    key: z
      .string()
      .meta({
        description:
          "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Optional description for the role set' })
      .exactOptional(),
    default_role_key: z
      .string()
      .meta({
        description:
          'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
      }),
    creator_role_key: z
      .string()
      .meta({
        description:
          'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
      }),
    type: z
      .enum(['initial', 'custom'])
      .meta({
        description:
          'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
      })
      .exactOptional(),
    roles: z
      .array(z.string())
      .meta({
        description:
          'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
      }),
  }),
  response: RoleSetSchema,
})

export const getRoleSetsRoleSetKeyOrIdHandler = defineHandler({
  param: z.object({ role_set_key_or_id: z.string() }),
  response: RoleSetSchema,
})

export const patchRoleSetsRoleSetKeyOrIdHandler = defineHandler({
  param: z.object({ role_set_key_or_id: z.string() }),
  json: z.object({
    name: z
      .string()
      .nullable()
      .meta({ description: 'The new name for the role set' })
      .exactOptional(),
    key: z
      .string()
      .nullable()
      .meta({
        description:
          "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Optional description for the role set' })
      .exactOptional(),
    type: z
      .literal('initial')
      .nullable()
      .meta({
        description:
          'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
      })
      .exactOptional(),
    default_role_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
      })
      .exactOptional(),
    creator_role_key: z
      .string()
      .nullable()
      .meta({
        description:
          'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
      })
      .exactOptional(),
  }),
  response: RoleSetSchema,
})

export const postRoleSetsRoleSetKeyOrIdReplaceHandler = defineHandler({
  param: z.object({ role_set_key_or_id: z.string() }),
  json: z.object({
    dest_role_set_key: z.string().meta({ description: 'The key of the destination role set' }),
    reassignment_mappings: ReassignmentMappingsSchema.meta({
      description:
        'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
    }).exactOptional(),
  }),
  response: DeletedObjectSchema,
})

export const postRoleSetsRoleSetKeyOrIdRolesHandler = defineHandler({
  param: z.object({ role_set_key_or_id: z.string() }),
  json: z.object({
    role_keys: z
      .array(z.string())
      .meta({
        description:
          'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
      }),
    default_role_key: z
      .string()
      .meta({ description: 'Optionally update the default role to one of the newly added roles.' })
      .exactOptional(),
    creator_role_key: z
      .string()
      .meta({ description: 'Optionally update the creator role to one of the newly added roles.' })
      .exactOptional(),
  }),
  response: RoleSetSchema,
})

export const postRoleSetsRoleSetKeyOrIdRolesReplaceHandler = defineHandler({
  param: z.object({ role_set_key_or_id: z.string() }),
  json: z.object({
    role_key: z.string().meta({ description: 'The key of the role to remove from the role set' }),
    to_role_key: z.string().meta({ description: 'The key of the role to reassign members to' }),
  }),
  response: RoleSetSchema,
})

export const getLogsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    starting_after: z.string().exactOptional(),
    ending_before: z.string().exactOptional(),
    subject: z.string().exactOptional(),
    actor: z.string().exactOptional(),
    user_id: z
      .string()
      .meta({ examples: ['user_2abcDEF'] })
      .exactOptional(),
    identifier: z
      .string()
      .meta({ examples: ['ana@example.com'] })
      .exactOptional(),
    trace_id: z
      .string()
      .regex(/^[0-9a-f]{32}$/)
      .meta({ examples: ['1234567890abcdef1234567890abcdef'] })
      .exactOptional(),
    type: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    session_id: z
      .string()
      .meta({ examples: ['sess_2abcDEF'] })
      .exactOptional(),
    impersonator_user_id: z.string().exactOptional(),
    ip_address: z.string().exactOptional(),
    payload_filter: z.record(z.string(), z.string()).exactOptional(),
    payload_fields: z.string().exactOptional(),
    filter_match: z.enum(['all', 'any']).default('all').exactOptional(),
    event_time_after: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [1705315800000] })
      .exactOptional(),
    event_time_before: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [1705319400000] })
      .exactOptional(),
    end_user_facing_only: z.stringbool().exactOptional(),
    view: z.enum(['flat', 'grouped']).default('grouped').exactOptional(),
    group_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .array(
        z.xor([
          z.intersection(LogSchema, z.object({ object: z.literal('log') })),
          z.intersection(LogGroupSchema, z.object({ object: z.literal('log_group') })),
        ]),
      )
      .meta({
        description:
          'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
      }),
    cursor: z
      .object({
        starting_after: z
          .string()
          .nullable()
          .meta({ description: 'Cursor to fetch the next page of results.' })
          .exactOptional(),
        ending_before: z
          .string()
          .nullable()
          .meta({ description: 'Cursor to fetch the previous page of results.' })
          .exactOptional(),
        has_next_page: z
          .boolean()
          .meta({
            description:
              'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
          })
          .exactOptional(),
        next_page_status: z
          .enum(['true', 'false', 'unknown'])
          .meta({
            description:
              'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
          })
          .exactOptional(),
        retention_limit_reached: z
          .boolean()
          .meta({
            description:
              'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
          })
          .exactOptional(),
        retention_days: z
          .int()
          .meta({
            description:
              "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
          })
          .exactOptional(),
        retention_floor: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
          })
          .exactOptional(),
        searched_from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
          })
          .exactOptional(),
        searched_to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursor information for pagination.' })
      .exactOptional(),
  }),
})

export const getLogsSchemasHandler = defineHandler({
  query: z.object({ type: z.string().meta({ examples: ['sign_in.*'] }) }),
  response: LogSchemaSchema,
})

export const getLogsTypesHandler = defineHandler({ response: LogSchemaListSchema })

export const getLogsGroupsGroupIdEventsHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  query: z.object({
    started_at: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    starting_after: z.string().exactOptional(),
  }),
  response: z.object({
    data: z
      .array(
        z.xor([
          z.intersection(LogSchema, z.object({ object: z.literal('log') })),
          z.intersection(LogGroupSchema, z.object({ object: z.literal('log_group') })),
        ]),
      )
      .meta({
        description:
          'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
      }),
    cursor: z
      .object({
        starting_after: z
          .string()
          .nullable()
          .meta({ description: 'Cursor to fetch the next page of results.' })
          .exactOptional(),
        ending_before: z
          .string()
          .nullable()
          .meta({ description: 'Cursor to fetch the previous page of results.' })
          .exactOptional(),
        has_next_page: z
          .boolean()
          .meta({
            description:
              'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
          })
          .exactOptional(),
        next_page_status: z
          .enum(['true', 'false', 'unknown'])
          .meta({
            description:
              'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
          })
          .exactOptional(),
        retention_limit_reached: z
          .boolean()
          .meta({
            description:
              'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
          })
          .exactOptional(),
        retention_days: z
          .int()
          .meta({
            description:
              "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
          })
          .exactOptional(),
        retention_floor: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
          })
          .exactOptional(),
        searched_from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
          })
          .exactOptional(),
        searched_to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursor information for pagination.' })
      .exactOptional(),
  }),
})

export const getLogsEventTimeAndIdHandler = defineHandler({
  param: z.object({
    event_time_and_id: z
      .string()
      .meta({ examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'] }),
  }),
  response: LogWithPayloadSchema,
})

export const postAdminPortalLinkTokensHandler = defineHandler({
  json: z.strictObject({
    organization_id: z
      .string()
      .regex(/^org_\w{27}$/)
      .exactOptional(),
    it_contact_id: z.string().min(1).exactOptional(),
    scopes: z.array(z.string().min(1)).exactOptional(),
    seconds_until_expiration: z.int().positive().max(86400).default(3600).exactOptional(),
  }),
  response: z.strictObject({
    object: z.literal('admin_portal_link_token'),
    id: z
      .string()
      .regex(/^aplt_[0-9A-Fa-f]{32}$/)
      .meta({ examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'] }),
    admin_portal_link_id: z
      .string()
      .regex(/^apl_\w{27}$/)
      .meta({
        description: 'The origin-level admin_portal_link this token was issued for.',
        examples: ['apl_3beecc9c60adb5f9b850e91a8d2'],
      }),
    instance_id: z
      .string()
      .regex(/^ins_\w{27}$/)
      .meta({ examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    organization_id: z
      .string()
      .regex(/^org_\w{27}$/)
      .nullable()
      .meta({
        description: 'Optional. Present only when the link is scoped to an existing org.',
        examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
      }),
    it_contact_id: z
      .string()
      .nullable()
      .meta({
        description: 'Optional opaque reference to the IT contact associated with this link.',
        examples: ['usr_abc123'],
      }),
    scopes: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'Caller-provided scopes for this token.',
        examples: [['admin_portal:read']],
      }),
    token: z
      .string()
      .meta({
        description:
          'The single-use admin portal link token. Returned only on creation. URL-borne; treat as a secret.',
        examples: ['aplt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'],
      }),
    revoked: z.boolean().meta({ examples: [false] }),
    revocation_reason: z
      .string()
      .nullable()
      .meta({ examples: ['Revoked by user'] }),
    expired: z.boolean().meta({ examples: [false] }),
    expiration: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the token will expire, in milliseconds.',
        examples: [1716883200000],
      }),
    created_at: z
      .number()
      .meta({
        description: 'The timestamp for when the token was created, in milliseconds.',
        examples: [1716883200000],
      }),
    updated_at: z
      .number()
      .meta({
        description: 'The timestamp for when the token was last updated, in milliseconds.',
        examples: [1716883200000],
      }),
  }),
})

export const postAdminPortalLinkTokensAdminPortalLinkTokenIDRevokeHandler = defineHandler({
  param: z.object({ adminPortalLinkTokenID: z.string().regex(/^aplt_[0-9A-Fa-f]{32}$/) }),
  json: z.strictObject({ revocation_reason: z.string().nullable().exactOptional() }),
  response: z.strictObject({
    object: z.literal('admin_portal_link_token'),
    id: z
      .string()
      .regex(/^aplt_[0-9A-Fa-f]{32}$/)
      .meta({ examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'] }),
    admin_portal_link_id: z
      .string()
      .regex(/^apl_\w{27}$/)
      .meta({
        description: 'The origin-level admin_portal_link this token was issued for.',
        examples: ['apl_3beecc9c60adb5f9b850e91a8d2'],
      }),
    instance_id: z
      .string()
      .regex(/^ins_\w{27}$/)
      .meta({ examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    organization_id: z
      .string()
      .regex(/^org_\w{27}$/)
      .nullable()
      .meta({
        description: 'Optional. Present only when the link is scoped to an existing org.',
        examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
      }),
    it_contact_id: z
      .string()
      .nullable()
      .meta({
        description: 'Optional opaque reference to the IT contact associated with this link.',
        examples: ['usr_abc123'],
      }),
    scopes: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'Caller-provided scopes for this token.',
        examples: [['admin_portal:read']],
      }),
    revoked: z.boolean().meta({ examples: [false] }),
    revocation_reason: z
      .string()
      .nullable()
      .meta({ examples: ['Revoked by user'] }),
    expired: z.boolean().meta({ examples: [false] }),
    expiration: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the token will expire, in milliseconds.',
        examples: [1716883200000],
      }),
    created_at: z
      .number()
      .meta({
        description: 'The timestamp for when the token was created, in milliseconds.',
        examples: [1716883200000],
      }),
    updated_at: z
      .number()
      .meta({
        description: 'The timestamp for when the token was last updated, in milliseconds.',
        examples: [1716883200000],
      }),
  }),
})

export const getApiKeysHandler = defineHandler({
  query: z.object({
    type: z.string().min(3).default('api_key').exactOptional(),
    subject: z.string().regex(/^(user|org|mch|scim)_\w{27}$/),
    include_invalid: z.enum(['true', 'false']).default('false').exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
          .nullable()
          .default(0),
      )
      .exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: z.object({
    data: z.array(
      z.strictObject({
        object: z.literal('api_key'),
        id: z
          .string()
          .regex(/^ak_[0-9A-Fa-f]{32}$/)
          .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
        type: z
          .string()
          .min(3)
          .meta({ examples: ['api_key'] }),
        subject: z
          .string()
          .regex(/^(user|org|mch)_\w{27}$/)
          .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
        description: z
          .string()
          .max(255)
          .nullable()
          .meta({ examples: ['This is my API Key'] })
          .exactOptional(),
        claims: z
          .any()
          .nullable()
          .meta({ examples: [{ foo: 'bar' }] }),
        scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
        revoked: z.boolean().meta({ examples: [false] }),
        revocation_reason: z
          .string()
          .nullable()
          .meta({ examples: ['Revoked by user'] }),
        expired: z.boolean().meta({ examples: [false] }),
        expiration: z
          .number()
          .nullable()
          .meta({
            description: 'The timestamp for when the API key will expire, in milliseconds',
            examples: [1716883200],
          }),
        created_by: z
          .string()
          .regex(/^user_\w{27}$/)
          .nullable()
          .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        last_used_at: z
          .number()
          .nullable()
          .meta({
            description: 'The timestamp for when the API key was last used, in milliseconds',
            examples: [1716883200],
          }),
        created_at: z
          .number()
          .meta({
            description: 'The timestamp for when the API key was created, in milliseconds',
            examples: [1716883200],
          }),
        updated_at: z
          .number()
          .meta({
            description: 'The timestamp for when the API key was last updated, in milliseconds',
            examples: [1716883200],
          }),
      }),
    ),
    total_count: z.number(),
  }),
})

export const postApiKeysHandler = defineHandler({
  json: z.strictObject({
    type: z.string().min(3).max(25).default('api_key').exactOptional(),
    name: z
      .string()
      .regex(/^(\S(.*\S)?)?$/)
      .min(3),
    description: z.string().max(255).nullable().exactOptional(),
    subject: z.string().regex(/^(user|org|mch|scim)_\w{27}$/),
    claims: z.any().nullable().exactOptional(),
    scopes: z.array(z.string()).default([]).exactOptional(),
    created_by: z
      .string()
      .regex(/^user_\w{27}$/)
      .nullable()
      .exactOptional(),
    seconds_until_expiration: z.number().positive().max(2147483647).nullable().exactOptional(),
  }),
  response: z.strictObject({
    object: z.literal('api_key'),
    id: z
      .string()
      .regex(/^ak_[0-9A-Fa-f]{32}$/)
      .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
    type: z
      .string()
      .min(3)
      .meta({ examples: ['api_key'] }),
    subject: z
      .string()
      .regex(/^(user|org|mch)_\w{27}$/)
      .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ examples: ['This is my API Key'] })
      .exactOptional(),
    claims: z
      .any()
      .nullable()
      .meta({ examples: [{ foo: 'bar' }] }),
    scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
    secret: z.string().meta({ examples: ['ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
    revoked: z.boolean().meta({ examples: [false] }),
    revocation_reason: z
      .string()
      .nullable()
      .meta({ examples: ['Revoked by user'] }),
    expired: z.boolean().meta({ examples: [false] }),
    expiration: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the API key will expire, in milliseconds',
        examples: [1716883200],
      }),
    created_by: z
      .string()
      .regex(/^user_\w{27}$/)
      .nullable()
      .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    last_used_at: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the API key was last used, in milliseconds',
        examples: [1716883200],
      }),
    created_at: z
      .number()
      .meta({
        description: 'The timestamp for when the API key was created, in milliseconds',
        examples: [1716883200],
      }),
    updated_at: z
      .number()
      .meta({
        description: 'The timestamp for when the API key was last updated, in milliseconds',
        examples: [1716883200],
      }),
  }),
})

export const getApiKeysApiKeyIDHandler = defineHandler({
  param: z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }),
  response: z.strictObject({
    object: z.literal('api_key'),
    id: z
      .string()
      .regex(/^ak_[0-9A-Fa-f]{32}$/)
      .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
    type: z
      .string()
      .min(3)
      .meta({ examples: ['api_key'] }),
    subject: z
      .string()
      .regex(/^(user|org|mch)_\w{27}$/)
      .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ examples: ['This is my API Key'] })
      .exactOptional(),
    claims: z
      .any()
      .nullable()
      .meta({ examples: [{ foo: 'bar' }] }),
    scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
    revoked: z.boolean().meta({ examples: [false] }),
    revocation_reason: z
      .string()
      .nullable()
      .meta({ examples: ['Revoked by user'] }),
    expired: z.boolean().meta({ examples: [false] }),
    expiration: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the API key will expire, in milliseconds',
        examples: [1716883200],
      }),
    created_by: z
      .string()
      .regex(/^user_\w{27}$/)
      .nullable()
      .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    last_used_at: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the API key was last used, in milliseconds',
        examples: [1716883200],
      }),
    created_at: z
      .number()
      .meta({
        description: 'The timestamp for when the API key was created, in milliseconds',
        examples: [1716883200],
      }),
    updated_at: z
      .number()
      .meta({
        description: 'The timestamp for when the API key was last updated, in milliseconds',
        examples: [1716883200],
      }),
  }),
})

export const deleteApiKeysApiKeyIDHandler = defineHandler({
  param: z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }),
  response: z.object({
    id: z.string().meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
    object: z.literal('api_key'),
    deleted: z.literal(true),
  }),
})

export const patchApiKeysApiKeyIDHandler = defineHandler({
  param: z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }),
  json: z.strictObject({
    claims: z.any().nullable().exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
    description: z.string().max(255).nullable().exactOptional(),
    subject: z
      .string()
      .regex(/^(user|org|mch|scim)_\w{27}$/)
      .exactOptional(),
    seconds_until_expiration: z.number().positive().max(2147483647).nullable().exactOptional(),
  }),
  response: z.strictObject({
    object: z.literal('api_key'),
    id: z
      .string()
      .regex(/^ak_[0-9A-Fa-f]{32}$/)
      .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
    type: z
      .string()
      .min(3)
      .meta({ examples: ['api_key'] }),
    subject: z
      .string()
      .regex(/^(user|org|mch)_\w{27}$/)
      .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ examples: ['This is my API Key'] })
      .exactOptional(),
    claims: z
      .any()
      .nullable()
      .meta({ examples: [{ foo: 'bar' }] }),
    scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
    revoked: z.boolean().meta({ examples: [false] }),
    revocation_reason: z
      .string()
      .nullable()
      .meta({ examples: ['Revoked by user'] }),
    expired: z.boolean().meta({ examples: [false] }),
    expiration: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the API key will expire, in milliseconds',
        examples: [1716883200],
      }),
    created_by: z
      .string()
      .regex(/^user_\w{27}$/)
      .nullable()
      .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    last_used_at: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the API key was last used, in milliseconds',
        examples: [1716883200],
      }),
    created_at: z
      .number()
      .meta({
        description: 'The timestamp for when the API key was created, in milliseconds',
        examples: [1716883200],
      }),
    updated_at: z
      .number()
      .meta({
        description: 'The timestamp for when the API key was last updated, in milliseconds',
        examples: [1716883200],
      }),
  }),
})

export const getApiKeysApiKeyIDSecretHandler = defineHandler({
  param: z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }),
  response: z.object({ secret: z.string() }),
})

export const postApiKeysApiKeyIDRevokeHandler = defineHandler({
  param: z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }),
  json: z.strictObject({ revocation_reason: z.string().nullable().exactOptional() }),
  response: z.strictObject({
    object: z.literal('api_key'),
    id: z
      .string()
      .regex(/^ak_[0-9A-Fa-f]{32}$/)
      .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
    type: z
      .string()
      .min(3)
      .meta({ examples: ['api_key'] }),
    subject: z
      .string()
      .regex(/^(user|org|mch)_\w{27}$/)
      .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ examples: ['This is my API Key'] })
      .exactOptional(),
    claims: z
      .any()
      .nullable()
      .meta({ examples: [{ foo: 'bar' }] }),
    scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
    revoked: z.boolean().meta({ examples: [false] }),
    revocation_reason: z
      .string()
      .nullable()
      .meta({ examples: ['Revoked by user'] }),
    expired: z.boolean().meta({ examples: [false] }),
    expiration: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the API key will expire, in milliseconds',
        examples: [1716883200],
      }),
    created_by: z
      .string()
      .regex(/^user_\w{27}$/)
      .nullable()
      .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    last_used_at: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the API key was last used, in milliseconds',
        examples: [1716883200],
      }),
    created_at: z
      .number()
      .meta({
        description: 'The timestamp for when the API key was created, in milliseconds',
        examples: [1716883200],
      }),
    updated_at: z
      .number()
      .meta({
        description: 'The timestamp for when the API key was last updated, in milliseconds',
        examples: [1716883200],
      }),
  }),
})

export const postApiKeysVerifyHandler = defineHandler({
  json: z.strictObject({ secret: z.string() }),
  response: z.strictObject({
    object: z.literal('api_key'),
    id: z
      .string()
      .regex(/^ak_[0-9A-Fa-f]{32}$/)
      .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
    type: z
      .string()
      .min(3)
      .meta({ examples: ['api_key'] }),
    subject: z
      .string()
      .regex(/^(user|org|mch)_\w{27}$/)
      .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ examples: ['This is my API Key'] })
      .exactOptional(),
    claims: z
      .any()
      .nullable()
      .meta({ examples: [{ foo: 'bar' }] }),
    scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
    revoked: z.boolean().meta({ examples: [false] }),
    revocation_reason: z
      .string()
      .nullable()
      .meta({ examples: ['Revoked by user'] }),
    expired: z.boolean().meta({ examples: [false] }),
    expiration: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the API key will expire, in milliseconds',
        examples: [1716883200],
      }),
    created_by: z
      .string()
      .regex(/^user_\w{27}$/)
      .nullable()
      .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    last_used_at: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the API key was last used, in milliseconds',
        examples: [1716883200],
      }),
    created_at: z
      .number()
      .meta({
        description: 'The timestamp for when the API key was created, in milliseconds',
        examples: [1716883200],
      }),
    updated_at: z
      .number()
      .meta({
        description: 'The timestamp for when the API key was last updated, in milliseconds',
        examples: [1716883200],
      }),
  }),
})

export const getM2mTokensHandler = defineHandler({
  query: z.object({
    subject: z.string().regex(/^mch_\w{27}$/),
    revoked: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable().default(false))
      .exactOptional(),
    expired: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable().default(false))
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
          .nullable()
          .default(0),
      )
      .exactOptional(),
  }),
  response: z.strictObject({
    m2m_tokens: z.array(
      z.strictObject({
        object: z.literal('machine_to_machine_token'),
        id: z
          .string()
          .regex(/^mt_[0-9A-Fa-f]{32}$/)
          .meta({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
        subject: z
          .string()
          .regex(/^mch_\w{27}$/)
          .meta({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        claims: z
          .any()
          .nullable()
          .meta({ examples: [{ important_metadata: 'Some useful data' }] })
          .exactOptional(),
        scopes: z
          .array(z.string().regex(/^mch_\w{27}$/))
          .default([])
          .meta({
            examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
          })
          .exactOptional(),
        revoked: z.boolean().meta({ examples: [false] }),
        revocation_reason: z
          .string()
          .nullable()
          .meta({ examples: ['Revoked by user'] }),
        expired: z.boolean().meta({ examples: [false] }),
        expiration: z
          .number()
          .nullable()
          .meta({
            description: 'The timestamp for when the token will expire, in milliseconds',
            examples: [1716883200000],
          }),
        last_used_at: z
          .number()
          .nullable()
          .meta({
            description: 'The timestamp for when the token was last used, in milliseconds',
            examples: [1716883200000],
          }),
        created_at: z
          .number()
          .meta({
            description: 'The timestamp for when the token was created, in milliseconds',
            examples: [1716883200000],
          }),
        updated_at: z
          .number()
          .meta({
            description: 'The timestamp for when the token was last updated, in milliseconds',
            examples: [1716883200000],
          }),
      }),
    ),
    total_count: z.number(),
  }),
})

export const postM2mTokensHandler = defineHandler({
  json: z.strictObject({
    token_format: z.enum(['opaque', 'jwt']).default('opaque').exactOptional(),
    seconds_until_expiration: z.number().positive().max(2147483647).nullable().exactOptional(),
    claims: z.any().nullable().exactOptional(),
    min_remaining_ttl_seconds: z
      .int()
      .min(0)
      .meta({
        description:
          "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
        examples: [240],
      })
      .exactOptional(),
  }),
  response: z.strictObject({
    object: z.literal('machine_to_machine_token'),
    id: z
      .string()
      .regex(/^mt_[0-9A-Fa-f]{32}$/)
      .meta({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
    subject: z
      .string()
      .regex(/^mch_\w{27}$/)
      .meta({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    claims: z
      .any()
      .nullable()
      .meta({ examples: [{ important_metadata: 'Some useful data' }] })
      .exactOptional(),
    scopes: z
      .array(z.string().regex(/^mch_\w{27}$/))
      .default([])
      .meta({ examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']] })
      .exactOptional(),
    token: z.string().meta({ examples: ['mt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
    revoked: z.boolean().meta({ examples: [false] }),
    revocation_reason: z
      .string()
      .nullable()
      .meta({ examples: ['Revoked by user'] }),
    expired: z.boolean().meta({ examples: [false] }),
    expiration: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the token will expire, in milliseconds',
        examples: [1716883200000],
      }),
    last_used_at: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the token was last used, in milliseconds',
        examples: [1716883200000],
      }),
    created_at: z
      .number()
      .meta({
        description: 'The timestamp for when the token was created, in milliseconds',
        examples: [1716883200000],
      }),
    updated_at: z
      .number()
      .meta({
        description: 'The timestamp for when the token was last updated, in milliseconds',
        examples: [1716883200000],
      }),
  }),
})

export const postM2mTokensM2mTokenIdRevokeHandler = defineHandler({
  param: z.object({ m2m_token_id: z.string().regex(/^mt_[0-9A-Fa-f]{32}$/) }),
  json: z.strictObject({ revocation_reason: z.string().nullable().exactOptional() }),
  response: z.strictObject({
    object: z.literal('machine_to_machine_token'),
    id: z
      .string()
      .regex(/^mt_[0-9A-Fa-f]{32}$/)
      .meta({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
    subject: z
      .string()
      .regex(/^mch_\w{27}$/)
      .meta({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    claims: z
      .any()
      .nullable()
      .meta({ examples: [{ important_metadata: 'Some useful data' }] })
      .exactOptional(),
    scopes: z
      .array(z.string().regex(/^mch_\w{27}$/))
      .default([])
      .meta({ examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']] })
      .exactOptional(),
    revoked: z.boolean().meta({ examples: [false] }),
    revocation_reason: z
      .string()
      .nullable()
      .meta({ examples: ['Revoked by user'] }),
    expired: z.boolean().meta({ examples: [false] }),
    expiration: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the token will expire, in milliseconds',
        examples: [1716883200000],
      }),
    last_used_at: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the token was last used, in milliseconds',
        examples: [1716883200000],
      }),
    created_at: z
      .number()
      .meta({
        description: 'The timestamp for when the token was created, in milliseconds',
        examples: [1716883200000],
      }),
    updated_at: z
      .number()
      .meta({
        description: 'The timestamp for when the token was last updated, in milliseconds',
        examples: [1716883200000],
      }),
  }),
})

export const postM2mTokensVerifyHandler = defineHandler({
  json: z.strictObject({ token: z.string() }),
  response: z.strictObject({
    object: z.literal('machine_to_machine_token'),
    id: z
      .string()
      .regex(/^mt_[0-9A-Fa-f]{32}$/)
      .meta({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
    subject: z
      .string()
      .regex(/^mch_\w{27}$/)
      .meta({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
    claims: z
      .any()
      .nullable()
      .meta({ examples: [{ important_metadata: 'Some useful data' }] })
      .exactOptional(),
    scopes: z
      .array(z.string().regex(/^mch_\w{27}$/))
      .default([])
      .meta({ examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']] })
      .exactOptional(),
    revoked: z.boolean().meta({ examples: [false] }),
    revocation_reason: z
      .string()
      .nullable()
      .meta({ examples: ['Revoked by user'] }),
    expired: z.boolean().meta({ examples: [false] }),
    expiration: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the token will expire, in milliseconds',
        examples: [1716883200000],
      }),
    last_used_at: z
      .number()
      .nullable()
      .meta({
        description: 'The timestamp for when the token was last used, in milliseconds',
        examples: [1716883200000],
      }),
    created_at: z
      .number()
      .meta({
        description: 'The timestamp for when the token was created, in milliseconds',
        examples: [1716883200000],
      }),
    updated_at: z
      .number()
      .meta({
        description: 'The timestamp for when the token was last updated, in milliseconds',
        examples: [1716883200000],
      }),
  }),
})
