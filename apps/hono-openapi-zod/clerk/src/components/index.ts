import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const JWKSEd25519PublicKeySchema = z
  .object({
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
  .meta({ ref: 'JWKS.ed25519.PublicKey' })

export type JWKSEd25519PublicKey = z.infer<typeof JWKSEd25519PublicKeySchema>

export const JWKSEcdsaPublicKeySchema = z
  .object({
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
  .meta({ ref: 'JWKS.ecdsa.PublicKey' })

export type JWKSEcdsaPublicKey = z.infer<typeof JWKSEcdsaPublicKeySchema>

export const JWKSRsaPublicKeySchema = z
  .object({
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
  .meta({ ref: 'JWKS.rsa.PublicKey' })

export type JWKSRsaPublicKey = z.infer<typeof JWKSRsaPublicKeySchema>

export const JWKSEd25519PrivateKeySchema = z
  .object({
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
  .meta({ ref: 'JWKS.ed25519.PrivateKey' })

export type JWKSEd25519PrivateKey = z.infer<typeof JWKSEd25519PrivateKeySchema>

export const JWKSEcdsaPrivateKeySchema = z
  .object({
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
  .meta({ ref: 'JWKS.ecdsa.PrivateKey' })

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
  .meta({ ref: 'JWKS.rsa.PrivateKey' })

export type JWKSRsaPrivateKey = z.infer<typeof JWKSRsaPrivateKeySchema>

export const JWKSSymmetricKeySchema = z
  .object({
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
  .meta({ ref: 'JWKS.symmetric.Key' })

export type JWKSSymmetricKey = z.infer<typeof JWKSSymmetricKeySchema>

export const JWKSSchema = z
  .strictObject({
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
  .meta({ ref: 'JWKS' })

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
  .meta({ ref: 'SessionActivityResponse' })

export type SessionActivityResponse = z.infer<typeof SessionActivityResponseSchema>

export const SessionTaskSchema = z.object({ key: z.string() }).meta({ ref: 'SessionTask' })

export type SessionTask = z.infer<typeof SessionTaskSchema>

export const SessionSchema = z
  .strictObject({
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
  .meta({ ref: 'Session' })

export type Session = z.infer<typeof SessionSchema>

export const ClientSchema = z
  .strictObject({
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
    last_active_session_id: z
      .string()
      .nullable()
      .meta({ description: 'Last active session_id.\n' }),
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
  .meta({ ref: 'Client' })

export type Client = z.infer<typeof ClientSchema>

export const ClerkErrorSchema = z
  .object({
    message: z.string(),
    long_message: z.string(),
    code: z.string(),
    meta: z.any().exactOptional(),
  })
  .meta({ ref: 'ClerkError' })

export type ClerkError = z.infer<typeof ClerkErrorSchema>

export const ClerkErrorsSchema = z
  .object({
    errors: z.array(ClerkErrorSchema),
    meta: z.any().exactOptional(),
    clerk_trace_id: z.string().exactOptional(),
  })
  .meta({ ref: 'ClerkErrors' })

export type ClerkErrors = z.infer<typeof ClerkErrorsSchema>

export const Session2Schema = z
  .strictObject({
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
  .meta({ ref: 'Session-2' })

export type Session2 = z.infer<typeof Session2Schema>

export const Client2Schema = z
  .strictObject({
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
    last_active_session_id: z
      .string()
      .nullable()
      .meta({ description: 'Last active session_id.\n' }),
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
  .meta({ ref: 'Client-2' })

export type Client2 = z.infer<typeof Client2Schema>

export const VerificationOtpSchema = z
  .strictObject({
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
  .meta({ ref: 'verification_otp' })

export type VerificationOtp = z.infer<typeof VerificationOtpSchema>

export const VerificationAdminSchema = z
  .strictObject({
    object: z.literal('verification_admin').exactOptional(),
    status: z.literal('verified'),
    strategy: z.literal('admin'),
    attempts: z.int().nullable(),
    expire_at: z.int().nullable(),
    verified_at_client: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'verification_admin' })

export type VerificationAdmin = z.infer<typeof VerificationAdminSchema>

export const VerificationFromOauthSchema = z
  .strictObject({
    object: z.literal('verification_from_oauth').exactOptional(),
    status: z.enum(['unverified', 'verified']),
    strategy: z.string().regex(/^from_oauth_(?:(?:token_)|(?:custom_))?[a-z]+$/),
    error: z.xor([ClerkErrorSchema]).nullable().exactOptional(),
    expire_at: z.int().nullable(),
    attempts: z.int().nullable(),
    verified_at_client: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'verification_from_oauth' })

export type VerificationFromOauth = z.infer<typeof VerificationFromOauthSchema>

export const VerificationTicketSchema = z
  .strictObject({
    object: z.literal('verification_ticket').exactOptional(),
    status: z.enum(['unverified', 'verified', 'expired']),
    strategy: z.literal('ticket'),
    attempts: z.int().nullable(),
    expire_at: z.int().nullable(),
    verified_at_client: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'verification_ticket' })

export type VerificationTicket = z.infer<typeof VerificationTicketSchema>

export const VerificationSamlSchema = z
  .strictObject({
    object: z.literal('verification_saml').exactOptional(),
    status: z.enum(['unverified', 'verified', 'failed', 'expired', 'transferable']),
    strategy: z.literal('saml'),
    external_verification_redirect_url: z.string().nullable().exactOptional(),
    error: z.xor([ClerkErrorSchema]).nullable().exactOptional(),
    expire_at: z.int().nullable().exactOptional(),
    attempts: z.int().nullable(),
    verified_at_client: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'verification_saml' })

export type VerificationSaml = z.infer<typeof VerificationSamlSchema>

export const VerificationEmailLinkSchema = z
  .strictObject({
    object: z.literal('verification_email_link').exactOptional(),
    status: z.enum(['unverified', 'verified', 'failed', 'expired']),
    strategy: z.literal('email_link'),
    attempts: z.int().nullable(),
    expire_at: z.int().nullable(),
    verified_at_client: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'verification_email_link' })

export type VerificationEmailLink = z.infer<typeof VerificationEmailLinkSchema>

export const VerificationScimSchema = z
  .strictObject({
    object: z.literal('verification_scim').exactOptional(),
    status: z.literal('verified'),
    strategy: z.literal('scim'),
    attempts: z.int().nullable(),
    expire_at: z.int().nullable(),
  })
  .meta({ ref: 'verification_scim' })

export type VerificationScim = z.infer<typeof VerificationScimSchema>

export const IdentificationLinkSchema = z
  .strictObject({ type: z.string().regex(/^oauth_[a-z]+$/), id: z.string() })
  .meta({ ref: 'IdentificationLink' })

export type IdentificationLink = z.infer<typeof IdentificationLinkSchema>

export const EmailAddressSchema = z
  .strictObject({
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
        z.intersection(
          VerificationSamlSchema,
          z.object({ object: z.literal('verification_saml') }),
        ),
        z.intersection(
          VerificationEmailLinkSchema,
          z.object({ object: z.literal('verification_email_link') }),
        ),
        z.intersection(
          VerificationScimSchema,
          z.object({ object: z.literal('verification_scim') }),
        ),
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
  .meta({ ref: 'EmailAddress' })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const DeletedObjectSchema = z
  .strictObject({
    object: z.string(),
    id: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    deleted: z.boolean(),
    external_id: z.string().exactOptional(),
  })
  .meta({ ref: 'DeletedObject' })

export type DeletedObject = z.infer<typeof DeletedObjectSchema>

export const PhoneNumberSchema = z
  .strictObject({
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
  .meta({ ref: 'PhoneNumber' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const TokenSchema = z
  .strictObject({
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
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const CookiesSchema = z
  .strictObject({
    object: z
      .literal('cookies')
      .meta({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    cookies: z.array(z.string()).meta({ description: 'Array of cookie directives.' }),
  })
  .meta({ ref: 'Cookies' })

export type Cookies = z.infer<typeof CookiesSchema>

export const SessionRefreshSchema = z
  .xor([TokenSchema, CookiesSchema])
  .meta({ ref: 'SessionRefresh' })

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
  .meta({ ref: 'Reverification' })

export type Reverification = z.infer<typeof ReverificationSchema>

export const TemplateSchema = z
  .strictObject({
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
    position: z
      .int()
      .meta({ description: 'position with the listing of templates' })
      .exactOptional(),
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
  .meta({ ref: 'Template' })

export type Template = z.infer<typeof TemplateSchema>

export const VerificationWeb3Schema = z
  .strictObject({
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
  .meta({ ref: 'verification_web3' })

export type VerificationWeb3 = z.infer<typeof VerificationWeb3Schema>

export const Web3WalletSchema = z
  .strictObject({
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
        z.intersection(
          VerificationWeb3Schema,
          z.object({ object: z.literal('verification_web3') }),
        ),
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
  .meta({ ref: 'Web3Wallet' })

export type Web3Wallet = z.infer<typeof Web3WalletSchema>

export const VerificationPasskeySchema = z
  .strictObject({
    object: z.literal('verification_passkey').exactOptional(),
    status: z.literal('verified'),
    strategy: z.literal('passkey'),
    nonce: z.literal('nonce').exactOptional(),
    message: z.string().nullable().exactOptional(),
    attempts: z.int().nullable(),
    expire_at: z.int().nullable(),
    verified_at_client: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'verification_passkey' })

export type VerificationPasskey = z.infer<typeof VerificationPasskeySchema>

export const PasskeySchema = z
  .strictObject({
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
  .meta({ ref: 'Passkey' })

export type Passkey = z.infer<typeof PasskeySchema>

export const VerificationOauthSchema = z
  .strictObject({
    object: z.literal('verification_oauth').exactOptional(),
    status: z.enum(['unverified', 'verified', 'failed', 'expired', 'transferable']),
    strategy: z.string().regex(/^oauth_(?:(?:token_)|(?:custom_))?[a-z]+$/),
    external_verification_redirect_url: z.string().exactOptional(),
    error: z.xor([ClerkErrorSchema]).nullable().exactOptional(),
    expire_at: z.int(),
    attempts: z.int().nullable(),
    verified_at_client: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'verification_oauth' })

export type VerificationOauth = z.infer<typeof VerificationOauthSchema>

export const VerificationGoogleOneTapSchema = z
  .strictObject({
    object: z.literal('verification_google_one_tap').exactOptional(),
    status: z.enum(['unverified', 'verified']),
    strategy: z.literal('google_one_tap'),
    expire_at: z.int().nullable(),
    attempts: z.int().nullable(),
    verified_at_client: z.string().nullable().exactOptional(),
    error: z.xor([ClerkErrorSchema]).nullable().exactOptional(),
  })
  .meta({ ref: 'verification_google_one_tap' })

export type VerificationGoogleOneTap = z.infer<typeof VerificationGoogleOneTapSchema>

export const ExternalAccountWithVerificationSchema = z
  .looseObject({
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
  .meta({ ref: 'ExternalAccountWithVerification' })

export type ExternalAccountWithVerification = z.infer<typeof ExternalAccountWithVerificationSchema>

export const SAMLAccountConnectionSchema = z
  .union([z.any(), z.any()])
  .meta({ ref: 'SAMLAccountConnection' })

export type SAMLAccountConnection = z.infer<typeof SAMLAccountConnectionSchema>

export const SAMLAccountSchema = z
  .strictObject({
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
        z.intersection(
          VerificationSamlSchema,
          z.object({ object: z.literal('verification_saml') }),
        ),
        z.intersection(
          VerificationTicketSchema,
          z.object({ object: z.literal('verification_ticket') }),
        ),
      ])
      .nullable(),
    saml_connection: z.xor([SAMLAccountConnectionSchema]).nullable().exactOptional(),
  })
  .meta({ ref: 'SAMLAccount' })

export type SAMLAccount = z.infer<typeof SAMLAccountSchema>

export const EnterpriseAccountConnectionSchema = z
  .union([z.any(), z.any()])
  .meta({ ref: 'EnterpriseAccountConnection' })

export type EnterpriseAccountConnection = z.infer<typeof EnterpriseAccountConnectionSchema>

export const EnterpriseAccountSchema = z
  .strictObject({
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
        z.intersection(
          VerificationSamlSchema,
          z.object({ object: z.literal('verification_saml') }),
        ),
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
  .meta({ ref: 'EnterpriseAccount' })

export type EnterpriseAccount = z.infer<typeof EnterpriseAccountSchema>

export const OrganizationSchema = z
  .object({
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
  .meta({ ref: 'Organization' })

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
  .meta({ ref: 'OrganizationMembershipPublicUserData' })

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
  .meta({ ref: 'OrganizationMembership' })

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
  .meta({ ref: 'SCIMUserMetadata' })

export type SCIMUserMetadata = z.infer<typeof SCIMUserMetadataSchema>

export const UserSchema = z
  .strictObject({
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
        description:
          'The maximum number of organizations the user can create. 0 means unlimited.\n',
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
  .meta({ ref: 'User' })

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
  .meta({ ref: 'UserCursorPage' })

export type UserCursorPage = z.infer<typeof UserCursorPageSchema>

export const PasswordHasherSchema = z
  .string()
  .meta({
    description:
      'The hashing algorithm that was used to generate the password digest.\n\nThe algorithms we support at the moment are [`bcrypt`](https://en.wikipedia.org/wiki/Bcrypt), [`bcrypt_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/), [`md5`](https://en.wikipedia.org/wiki/MD5), `pbkdf2_sha1`, `pbkdf2_sha256`, [`pbkdf2_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/),\n`pbkdf2_sha512`, [`phpass`](https://www.openwall.com/phpass/), `md5_phpass`, [`scrypt_firebase`](https://firebaseopensource.com/projects/firebase/scrypt/),\n[`scrypt_werkzeug`](https://werkzeug.palletsprojects.com/en/3.0.x/utils/#werkzeug.security.generate_password_hash), [`sha256`](https://en.wikipedia.org/wiki/SHA-2),\n[`ldap_ssha`](https://www.openldap.org/faq/data/cache/347.html), the [`argon2`](https://argon2.online/) variants: `argon2i` and `argon2id`, `sha512_symfony`, the SHA-512 variant of the [Symfony](https://symfony.com/doc/current/security/passwords.html) legacy hasher,\nand `pbkdf2_sha512_hex`, a variant of `pbkdf2_sha512` that accepts hex-encoded salt and hash.\n\nEach of the supported hashers expects the incoming digest to be in a particular format. See the [Clerk docs](https://clerk.com/docs/references/backend/user/create-user) for more information.',
  })
  .meta({ ref: 'PasswordHasher' })

export type PasswordHasher = z.infer<typeof PasswordHasherSchema>

export const TotalCountSchema = z
  .strictObject({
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
  .meta({ ref: 'TotalCount' })

export type TotalCount = z.infer<typeof TotalCountSchema>

export const CommerceMoneyResponseSchema = z
  .strictObject({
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
  .meta({ ref: 'CommerceMoneyResponse' })

export type CommerceMoneyResponse = z.infer<typeof CommerceMoneyResponseSchema>

export const CommerceSubscriptionCreditResponseSchema = z
  .strictObject({
    amount: CommerceMoneyResponseSchema.nullable()
      .meta({ description: 'Credit amount.' })
      .exactOptional(),
    cycle_remaining_percent: z
      .float32()
      .meta({ description: 'Percentage of the billing cycle remaining.' })
      .exactOptional(),
  })
  .meta({ ref: 'CommerceSubscriptionCreditResponse' })

export type CommerceSubscriptionCreditResponse = z.infer<
  typeof CommerceSubscriptionCreditResponseSchema
>

export const FeatureResponseSchema = z
  .strictObject({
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
  .meta({ ref: 'FeatureResponse' })

export type FeatureResponse = z.infer<typeof FeatureResponseSchema>

export const CommercePlanSchema = z
  .strictObject({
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
  .meta({ ref: 'CommercePlan' })

export type CommercePlan = z.infer<typeof CommercePlanSchema>

export const CommercePaymentSourceResponseSchema = z
  .strictObject({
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
    last4: z
      .string()
      .meta({ description: 'Last 4 digits of the card (for card payment sources).' }),
    status: z
      .enum(['active', 'disconnected'])
      .meta({ description: 'Status of the payment source.' }),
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
      .meta({
        description: 'Unix timestamp (in milliseconds) when the payment source was created.',
      }),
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
  .meta({ ref: 'CommercePaymentSourceResponse' })

export type CommercePaymentSourceResponse = z.infer<typeof CommercePaymentSourceResponseSchema>

export const CommercePerUnitTotalTierSchema = z
  .strictObject({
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
  .meta({ ref: 'CommercePerUnitTotalTier' })

export type CommercePerUnitTotalTier = z.infer<typeof CommercePerUnitTotalTierSchema>

export const CommercePerUnitTotalSchema = z
  .strictObject({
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
  .meta({ ref: 'CommercePerUnitTotal' })

export type CommercePerUnitTotal = z.infer<typeof CommercePerUnitTotalSchema>

export const CommerceProrationCreditDetailResponseSchema = z
  .strictObject({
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
  .meta({ ref: 'CommerceProrationCreditDetailResponse' })

export type CommerceProrationCreditDetailResponse = z.infer<
  typeof CommerceProrationCreditDetailResponseSchema
>

export const CommercePayerCreditResponseSchema = z
  .strictObject({
    remaining_balance: CommerceMoneyResponseSchema,
    applied_amount: CommerceMoneyResponseSchema,
  })
  .meta({ ref: 'CommercePayerCreditResponse' })

export type CommercePayerCreditResponse = z.infer<typeof CommercePayerCreditResponseSchema>

export const CommerceCreditsResponseSchema = z
  .strictObject({
    proration: CommerceProrationCreditDetailResponseSchema.nullable(),
    payer: CommercePayerCreditResponseSchema.nullable(),
    total: CommerceMoneyResponseSchema,
  })
  .meta({ ref: 'CommerceCreditsResponse' })

export type CommerceCreditsResponse = z.infer<typeof CommerceCreditsResponseSchema>

export const CommerceProrationDiscountResponseSchema = z
  .strictObject({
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
  .meta({ ref: 'CommerceProrationDiscountResponse' })

export type CommerceProrationDiscountResponse = z.infer<
  typeof CommerceProrationDiscountResponseSchema
>

export const CommerceDiscountsResponseSchema = z
  .strictObject({
    proration: CommerceProrationDiscountResponseSchema.nullable(),
    total: CommerceMoneyResponseSchema,
  })
  .meta({ ref: 'CommerceDiscountsResponse' })

export type CommerceDiscountsResponse = z.infer<typeof CommerceDiscountsResponseSchema>

export const CommerceTotalsResponseSchema = z
  .strictObject({
    subtotal: CommerceMoneyResponseSchema,
    base_fee: CommerceMoneyResponseSchema,
    tax_total: CommerceMoneyResponseSchema,
    grand_total: CommerceMoneyResponseSchema,
    per_unit_totals: z.array(CommercePerUnitTotalSchema).exactOptional(),
    credits: CommerceCreditsResponseSchema.nullable().exactOptional(),
    discounts: CommerceDiscountsResponseSchema.nullable().exactOptional(),
  })
  .meta({ ref: 'CommerceTotalsResponse' })

export type CommerceTotalsResponse = z.infer<typeof CommerceTotalsResponseSchema>

export const CommerceSubscriptionItemNextPaymentResponseSchema = z
  .strictObject({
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
  .meta({ ref: 'CommerceSubscriptionItemNextPaymentResponse' })

export type CommerceSubscriptionItemNextPaymentResponse = z.infer<
  typeof CommerceSubscriptionItemNextPaymentResponseSchema
>

export const CommercePayerResponseSchema = z
  .strictObject({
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
  .meta({ ref: 'CommercePayerResponse' })

export type CommercePayerResponse = z.infer<typeof CommercePayerResponseSchema>

export const CommerceSubscriptionItemSchema = z
  .strictObject({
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
    payment_source_id: z
      .string()
      .meta({ description: 'Unique identifier for the payment source.' }),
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
  .meta({ ref: 'CommerceSubscriptionItem' })

export type CommerceSubscriptionItem = z.infer<typeof CommerceSubscriptionItemSchema>

export const CommerceSubscriptionNextPaymentSchema = z
  .strictObject({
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
  .meta({ ref: 'CommerceSubscriptionNextPayment' })

export type CommerceSubscriptionNextPayment = z.infer<typeof CommerceSubscriptionNextPaymentSchema>

export const CommerceSubscriptionSchema = z
  .strictObject({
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
  .meta({ ref: 'CommerceSubscription' })

export type CommerceSubscription = z.infer<typeof CommerceSubscriptionSchema>

export const CommerceCreditBalanceResponseSchema = z
  .strictObject({
    object: z
      .string()
      .meta({
        description: 'String representing the object\'s type. Always "commerce_credit_balance".',
      }),
    balance: CommerceMoneyResponseSchema.nullable().meta({
      description: 'The current credit balance. Null when the payer has never had credits.',
    }),
  })
  .meta({ ref: 'CommerceCreditBalanceResponse' })

export type CommerceCreditBalanceResponse = z.infer<typeof CommerceCreditBalanceResponseSchema>

export const AdjustCreditBalanceRequestSchema = z
  .strictObject({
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
  .meta({ ref: 'AdjustCreditBalanceRequest' })

export type AdjustCreditBalanceRequest = z.infer<typeof AdjustCreditBalanceRequestSchema>

export const CommerceCreditLedgerResponseSchema = z
  .strictObject({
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
  .meta({ ref: 'CommerceCreditLedgerResponse' })

export type CommerceCreditLedgerResponse = z.infer<typeof CommerceCreditLedgerResponseSchema>

export const OAuthAccessTokenSchema = z
  .array(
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
  .meta({ ref: 'OAuthAccessToken' })

export type OAuthAccessToken = z.infer<typeof OAuthAccessTokenSchema>

export const OrganizationMembershipsSchema = z
  .strictObject({
    data: z.array(OrganizationMembershipSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of organization memberships\n' }),
  })
  .meta({ ref: 'OrganizationMemberships' })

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
  .meta({ ref: 'OrganizationInvitationPublicUserData' })

export type OrganizationInvitationPublicUserData = z.infer<
  typeof OrganizationInvitationPublicUserDataSchema
>

export const OrganizationInvitationPublicOrganizationDataSchema = z
  .strictObject({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    image_url: z.string().exactOptional(),
    has_image: z.boolean(),
  })
  .meta({ ref: 'OrganizationInvitationPublicOrganizationData' })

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
  .meta({ ref: 'OrganizationInvitationWithPublicOrganizationData' })

export type OrganizationInvitationWithPublicOrganizationData = z.infer<
  typeof OrganizationInvitationWithPublicOrganizationDataSchema
>

export const OrganizationInvitationsWithPublicOrganizationDataSchema = z
  .strictObject({
    data: z.array(OrganizationInvitationWithPublicOrganizationDataSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of organization invitations\n' }),
  })
  .meta({ ref: 'OrganizationInvitationsWithPublicOrganizationData' })

export type OrganizationInvitationsWithPublicOrganizationData = z.infer<
  typeof OrganizationInvitationsWithPublicOrganizationDataSchema
>

export const TrustedDeviceSchema = z
  .strictObject({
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
  .meta({ ref: 'TrustedDevice' })

export type TrustedDevice = z.infer<typeof TrustedDeviceSchema>

export const InvitationSchema = z
  .strictObject({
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
  .meta({ ref: 'Invitation' })

export type Invitation = z.infer<typeof InvitationSchema>

export const AllowlistIdentifierSchema = z
  .strictObject({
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
  .meta({ ref: 'AllowlistIdentifier' })

export type AllowlistIdentifier = z.infer<typeof AllowlistIdentifierSchema>

export const BlocklistIdentifierSchema = z
  .strictObject({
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
  .meta({ ref: 'BlocklistIdentifier' })

export type BlocklistIdentifier = z.infer<typeof BlocklistIdentifierSchema>

export const BlocklistIdentifiersSchema = z
  .strictObject({
    data: z.array(BlocklistIdentifierSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of blocklist identifiers\n' }),
  })
  .meta({ ref: 'BlocklistIdentifiers' })

export type BlocklistIdentifiers = z.infer<typeof BlocklistIdentifiersSchema>

export const ActorTokenSchema = z
  .strictObject({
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
  .meta({ ref: 'ActorToken' })

export type ActorToken = z.infer<typeof ActorTokenSchema>

export const CNameTargetSchema = z
  .strictObject({
    host: z.string(),
    value: z.string(),
    required: z
      .boolean()
      .meta({
        description:
          'Denotes whether this CNAME target is required to be set in order for the domain to be considered deployed.\n',
      }),
  })
  .meta({ ref: 'CNameTarget' })

export type CNameTarget = z.infer<typeof CNameTargetSchema>

export const DNSTargetSchema = z
  .strictObject({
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
  .meta({ ref: 'DNSTarget' })

export type DNSTarget = z.infer<typeof DNSTargetSchema>

export const DomainSchema = z
  .object({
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
  .meta({ ref: 'Domain' })

export type Domain = z.infer<typeof DomainSchema>

export const DomainsSchema = z
  .strictObject({
    data: z.array(DomainSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of domains\n' }),
  })
  .meta({ ref: 'Domains' })

export type Domains = z.infer<typeof DomainsSchema>

export const InstanceSchema = z
  .object({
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
  .meta({ ref: 'Instance' })

export type Instance = z.infer<typeof InstanceSchema>

export const InstanceRestrictionsSchema = z
  .object({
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
  .meta({ ref: 'InstanceRestrictions' })

export type InstanceRestrictions = z.infer<typeof InstanceRestrictionsSchema>

export const InstanceProtectSchema = z
  .object({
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
  .meta({ ref: 'InstanceProtect' })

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
  .meta({ ref: 'InstanceCommunication' })

export type InstanceCommunication = z.infer<typeof InstanceCommunicationSchema>

export const OAuthApplicationSettingsSchema = z
  .object({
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
  .meta({ ref: 'OAuthApplicationSettings' })

export type OAuthApplicationSettings = z.infer<typeof OAuthApplicationSettingsSchema>

export const OrganizationSettingsSchema = z
  .strictObject({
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
  .meta({ ref: 'OrganizationSettings' })

export type OrganizationSettings = z.infer<typeof OrganizationSettingsSchema>

export const SvixURLSchema = z.strictObject({ svix_url: z.string() }).meta({ ref: 'SvixURL' })

export type SvixURL = z.infer<typeof SvixURLSchema>

export const JWTTemplateSchema = z
  .strictObject({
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
  .meta({ ref: 'JWTTemplate' })

export type JWTTemplate = z.infer<typeof JWTTemplateSchema>

export const MachineWithoutScopedMachinesSchema = z
  .object({
    object: z.literal('machine'),
    id: z.string().meta({ description: 'Unique identifier for the machine.' }),
    name: z.string().min(1).max(255).meta({ description: 'The name of the machine.' }),
    instance_id: z
      .string()
      .meta({ description: 'The ID of the instance this machine belongs to.' }),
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
        description:
          'The default time-to-live (TTL) in seconds for tokens created by this machine.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'MachineWithoutScopedMachines' })

export type MachineWithoutScopedMachines = z.infer<typeof MachineWithoutScopedMachinesSchema>

export const MachineSchema = z
  .intersection(
    MachineWithoutScopedMachinesSchema,
    z.object({
      scoped_machines: z
        .array(MachineWithoutScopedMachinesSchema)
        .meta({ description: 'Array of machines this machine has access to.' }),
    }),
  )
  .meta({ ref: 'Machine' })

export type Machine = z.infer<typeof MachineSchema>

export const MachineScopeSchema = z
  .object({
    object: z.literal('machine_scope'),
    from_machine_id: z
      .string()
      .meta({ description: 'The ID of the machine that has access to the target machine.' }),
    to_machine_id: z
      .string()
      .meta({ description: 'The ID of the machine that is being accessed.' }),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of creation.' }),
  })
  .meta({ ref: 'MachineScope' })

export type MachineScope = z.infer<typeof MachineScopeSchema>

export const OrganizationsSchema = z
  .strictObject({
    data: z.array(OrganizationSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of organizations\n' }),
  })
  .meta({ ref: 'Organizations' })

export type Organizations = z.infer<typeof OrganizationsSchema>

export const ReassignmentMappingsSchema = z
  .record(z.string(), z.string())
  .meta({
    description: 'Mappings from source role keys to destination role keys for role reassignment',
  })
  .meta({ ref: 'ReassignmentMappings' })

export type ReassignmentMappings = z.infer<typeof ReassignmentMappingsSchema>

export const OrganizationWithLogoSchema = z
  .intersection(
    OrganizationSchema,
    z.object({
      logo_url: z.string().meta({ deprecated: true }).exactOptional(),
      image_url: z.string(),
      has_image: z.boolean(),
    }),
  )
  .meta({ ref: 'OrganizationWithLogo' })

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
  .meta({ ref: 'OrganizationInvitation' })

export type OrganizationInvitation = z.infer<typeof OrganizationInvitationSchema>

export const OrganizationInvitationsSchema = z
  .strictObject({
    data: z.array(OrganizationInvitationSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of organization invitations\n' }),
  })
  .meta({ ref: 'OrganizationInvitations' })

export type OrganizationInvitations = z.infer<typeof OrganizationInvitationsSchema>

export const PermissionSchema = z
  .object({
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
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const RoleSchema = z
  .strictObject({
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
  .meta({ ref: 'Role' })

export type Role = z.infer<typeof RoleSchema>

export const RolesSchema = z
  .strictObject({
    data: z.array(RoleSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of roles\n' }),
  })
  .meta({ ref: 'Roles' })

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
  .meta({ ref: 'OrganizationDomainVerification' })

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
  .meta({ ref: 'OrganizationDomain' })

export type OrganizationDomain = z.infer<typeof OrganizationDomainSchema>

export const OrganizationDomainsSchema = z
  .strictObject({
    data: z.array(OrganizationDomainSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of organization domains\n' }),
  })
  .meta({ ref: 'OrganizationDomains' })

export type OrganizationDomains = z.infer<typeof OrganizationDomainsSchema>

export const ProxyCheckSchema = z
  .strictObject({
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
  .meta({ ref: 'ProxyCheck' })

export type ProxyCheck = z.infer<typeof ProxyCheckSchema>

export const RedirectURLSchema = z
  .strictObject({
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
  .meta({ ref: 'RedirectURL' })

export type RedirectURL = z.infer<typeof RedirectURLSchema>

export const SignInTokenSchema = z
  .strictObject({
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
  .meta({ ref: 'SignInToken' })

export type SignInToken = z.infer<typeof SignInTokenSchema>

export const SignUpVerificationSchema = z
  .looseObject({
    next_action: z.enum(['needs_prepare', 'needs_attempt', '']).exactOptional(),
    supported_strategies: z.array(z.string()).exactOptional(),
  })
  .nullable()
  .meta({ ref: 'SignUpVerification' })

export type SignUpVerification = z.infer<typeof SignUpVerificationSchema>

export const SignUpVerificationsSchema = z
  .strictObject({
    email_address: SignUpVerificationSchema,
    phone_number: SignUpVerificationSchema,
    web3_wallet: SignUpVerificationSchema,
    external_account: z.object({}).nullable(),
  })
  .meta({ ref: 'SignUpVerifications' })

export type SignUpVerifications = z.infer<typeof SignUpVerificationsSchema>

export const SignUpSchema = z
  .strictObject({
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
        description:
          'The user locale preference for the sign-up specified as a BCP-47 language tag.',
        examples: ['en-US'],
      })
      .exactOptional(),
    external_account: z.object({}).meta({ deprecated: true }).exactOptional(),
  })
  .meta({ ref: 'SignUp' })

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
  .meta({ ref: 'OAuthApplicationClientIDMetadataDocumentDetails' })

export type OAuthApplicationClientIDMetadataDocumentDetails = z.infer<
  typeof OAuthApplicationClientIDMetadataDocumentDetailsSchema
>

export const OAuthApplicationSchema = z
  .object({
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
  .meta({ ref: 'OAuthApplication' })

export type OAuthApplication = z.infer<typeof OAuthApplicationSchema>

export const OAuthApplicationsSchema = z
  .strictObject({
    data: z.array(OAuthApplicationSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of OAuth applications\n' }),
  })
  .meta({ ref: 'OAuthApplications' })

export type OAuthApplications = z.infer<typeof OAuthApplicationsSchema>

export const OAuthApplicationWithSecretSchema = z
  .intersection(
    OAuthApplicationSchema,
    z.object({
      client_secret: z.string().meta({ description: 'Empty if public client.\n' }).exactOptional(),
    }),
  )
  .meta({ ref: 'OAuthApplicationWithSecret' })

export type OAuthApplicationWithSecret = z.infer<typeof OAuthApplicationWithSecretSchema>

export const SAMLConnectionAttributeMappingSchema = z
  .strictObject({
    user_id: z.string(),
    email_address: z.string(),
    first_name: z.string(),
    last_name: z.string(),
  })
  .meta({ ref: 'SAMLConnectionAttributeMapping' })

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
  .meta({ ref: 'SAMLConnectionLoginHint' })

export type SAMLConnectionLoginHint = z.infer<typeof SAMLConnectionLoginHintSchema>

export const SAMLConnectionSchema = z.union([z.any(), z.any()]).meta({ ref: 'SAMLConnection' })

export type SAMLConnection = z.infer<typeof SAMLConnectionSchema>

export const SAMLConnectionsSchema = z
  .strictObject({
    data: z.array(SAMLConnectionSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of SAML Connections\n' }),
  })
  .meta({ ref: 'SAMLConnections' })

export type SAMLConnections = z.infer<typeof SAMLConnectionsSchema>

export const EnterpriseConnectionSchema = z
  .object({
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
            description:
              "Unix timestamp (milliseconds) of the primary certificate's X.509 NotBefore",
          })
          .exactOptional(),
        idp_certificate_expires_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              "Unix timestamp (milliseconds) of the primary certificate's X.509 NotAfter",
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
  .meta({ ref: 'EnterpriseConnection' })

export type EnterpriseConnection = z.infer<typeof EnterpriseConnectionSchema>

export const EnterpriseConnectionsSchema = z
  .strictObject({
    data: z.array(EnterpriseConnectionSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of enterprise connections' }),
  })
  .meta({ ref: 'EnterpriseConnections' })

export type EnterpriseConnections = z.infer<typeof EnterpriseConnectionsSchema>

export const EnterpriseConnectionTestRunSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The test run ID' }),
    status: z
      .enum(['pending', 'success', 'failed'])
      .meta({ description: 'The status of the test run' }),
    connection_type: z
      .enum(['saml', 'oauth'])
      .meta({
        description: 'The type of enterprise connection the test run was performed against',
      }),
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
  .meta({ ref: 'EnterpriseConnectionTestRun' })

export type EnterpriseConnectionTestRun = z.infer<typeof EnterpriseConnectionTestRunSchema>

export const EnterpriseConnectionTestRunsSchema = z
  .strictObject({
    data: z.array(EnterpriseConnectionTestRunSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of test runs' }),
  })
  .meta({ ref: 'EnterpriseConnectionTestRuns' })

export type EnterpriseConnectionTestRuns = z.infer<typeof EnterpriseConnectionTestRunsSchema>

export const EnterpriseConnectionTestRunResponseSchema = z
  .strictObject({
    url: z
      .string()
      .meta({ description: 'A short-lived URL that can be used to initiate the test run flow' }),
  })
  .meta({ ref: 'EnterpriseConnectionTestRunResponse' })

export type EnterpriseConnectionTestRunResponse = z.infer<
  typeof EnterpriseConnectionTestRunResponseSchema
>

export const TestingTokenSchema = z
  .object({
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
  .meta({ ref: 'TestingToken' })

export type TestingToken = z.infer<typeof TestingTokenSchema>

export const WaitlistEntrySchema = z
  .strictObject({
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
  .meta({ ref: 'WaitlistEntry' })

export type WaitlistEntry = z.infer<typeof WaitlistEntrySchema>

export const PaginatedCommercePlanResponseSchema = z
  .strictObject({
    data: z.array(CommercePlanSchema).meta({ description: 'Array of commerce plans.' }),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of commerce plans.' }),
  })
  .meta({ ref: 'PaginatedCommercePlanResponse' })

export type PaginatedCommercePlanResponse = z.infer<typeof PaginatedCommercePlanResponseSchema>

export const PaginatedCommerceSubscriptionItemResponseSchema = z
  .strictObject({
    data: z
      .array(CommerceSubscriptionItemSchema)
      .meta({ description: 'Array of commerce subscription items.' }),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of commerce subscription items.' }),
  })
  .meta({ ref: 'PaginatedCommerceSubscriptionItemResponse' })

export type PaginatedCommerceSubscriptionItemResponse = z.infer<
  typeof PaginatedCommerceSubscriptionItemResponseSchema
>

export const ExtendFreeTrialRequestSchema = z
  .strictObject({
    extend_to: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'RFC3339 timestamp to extend the free trial to.\nMust be in the future and not more than 365 days from now.',
        examples: ['2026-01-08T00:00:00Z'],
      }),
  })
  .meta({ ref: 'ExtendFreeTrialRequest' })

export type ExtendFreeTrialRequest = z.infer<typeof ExtendFreeTrialRequestSchema>

export const PriceTransitionRequestSchema = z
  .strictObject({
    from_price_id: z
      .string()
      .meta({ description: 'The current price ID of the subscription item.' }),
    to_price_id: z.string().meta({ description: 'The target price ID to transition to.' }),
  })
  .meta({ ref: 'PriceTransitionRequest' })

export type PriceTransitionRequest = z.infer<typeof PriceTransitionRequestSchema>

export const BillingPriceResponseSchema = z
  .strictObject({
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
  .meta({ ref: 'BillingPriceResponse' })

export type BillingPriceResponse = z.infer<typeof BillingPriceResponseSchema>

export const CommercePriceTransitionDetailsSchema = z
  .strictObject({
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
  .meta({ ref: 'CommercePriceTransitionDetails' })

export type CommercePriceTransitionDetails = z.infer<typeof CommercePriceTransitionDetailsSchema>

export const CommercePriceTransitionResponseSchema = z
  .strictObject({
    object: z
      .literal('commerce_price_transition')
      .meta({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    subscription_item: CommerceSubscriptionItemSchema,
    transition: CommercePriceTransitionDetailsSchema,
  })
  .meta({ ref: 'CommercePriceTransitionResponse' })

export type CommercePriceTransitionResponse = z.infer<typeof CommercePriceTransitionResponseSchema>

export const ApplyCommerceDiscountRequestSchema = z
  .strictObject({
    discount_id: z
      .string()
      .meta({ description: 'The ID of the discount to apply to the subscription item.' }),
  })
  .meta({ ref: 'ApplyCommerceDiscountRequest' })

export type ApplyCommerceDiscountRequest = z.infer<typeof ApplyCommerceDiscountRequestSchema>

export const CommerceDiscountRedemptionResponseSchema = z
  .strictObject({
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
  .meta({ ref: 'CommerceDiscountRedemptionResponse' })

export type CommerceDiscountRedemptionResponse = z.infer<
  typeof CommerceDiscountRedemptionResponseSchema
>

export const PermissionsSchema = z
  .strictObject({
    data: z.array(PermissionSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of permissions\n' }),
  })
  .meta({ ref: 'Permissions' })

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
  .meta({ ref: 'RoleSetItem' })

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
  .meta({ ref: 'RoleSetMigration' })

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
  .meta({ ref: 'RoleSet' })

export type RoleSet = z.infer<typeof RoleSetSchema>

export const RoleSetsSchema = z
  .strictObject({
    data: z.array(RoleSetSchema),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of role sets' }),
  })
  .meta({ ref: 'RoleSets' })

export type RoleSets = z.infer<typeof RoleSetsSchema>

export const LogApplicationContextSchema = z
  .object({
    id: z.string().nullable().meta({ description: 'The application ID.' }).exactOptional(),
    name: z.string().nullable().meta({ description: 'The application name.' }).exactOptional(),
  })
  .meta({ description: 'Application context information.' })
  .meta({ ref: 'LogApplicationContext' })

export type LogApplicationContext = z.infer<typeof LogApplicationContextSchema>

export const LogDomainContextSchema = z
  .object({
    id: z.string().nullable().meta({ description: 'The domain ID.' }).exactOptional(),
    name: z.string().nullable().meta({ description: 'The domain name.' }).exactOptional(),
  })
  .meta({ description: 'Domain context information.' })
  .meta({ ref: 'LogDomainContext' })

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
  .meta({ ref: 'LogEnvironmentContext' })

export type LogEnvironmentContext = z.infer<typeof LogEnvironmentContextSchema>

export const LogBrowserContextSchema = z
  .object({
    name: z.string().nullable().meta({ description: 'The browser name.' }).exactOptional(),
    version: z.string().nullable().meta({ description: 'The browser version.' }).exactOptional(),
  })
  .meta({ description: 'Browser information.' })
  .meta({ ref: 'LogBrowserContext' })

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
  .meta({ ref: 'LogLocationContext' })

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
  .meta({ ref: 'LogDeviceContext' })

export type LogDeviceContext = z.infer<typeof LogDeviceContextSchema>

export const LogContextSchema = z
  .object({
    environment: LogEnvironmentContextSchema.exactOptional(),
    device: LogDeviceContextSchema.nullable().exactOptional(),
  })
  .meta({
    description: 'Context information about the environment and device where the event occurred.',
  })
  .meta({ ref: 'LogContext' })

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
  .meta({ ref: 'Log' })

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
  .meta({ ref: 'LogGroup' })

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
  .meta({ ref: 'LogSchemaField' })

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
  .meta({ ref: 'LogSchema' })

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
  .meta({ ref: 'LogSchemaList' })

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
  .meta({ ref: 'LogWithPayload' })

export type LogWithPayload = z.infer<typeof LogWithPayloadSchema>

export const PaginatedParamsSchema = resolver(z.stringbool())
export const LimitParameterParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(500),
    )
    .default(10),
)
export const OffsetParameterParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    )
    .default(0),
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
  content: { 'application/json': { schema: resolver(z.array(ClientSchema)) } },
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
        z.strictObject({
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
  content: { 'application/json': { schema: resolver(z.array(SessionSchema)) } },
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
  content: { 'application/json': { schema: resolver(z.array(TemplateSchema)) } },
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
    'application/json': { schema: resolver(z.xor([z.array(UserSchema), UserCursorPageSchema])) },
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
  content: { 'application/json': { schema: resolver(z.array(UserSchema)) } },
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
        z.object({
          data: z.array(TrustedDeviceSchema),
          total_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Total number of trusted devices' }),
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
  content: { 'application/json': { schema: resolver(z.array(InvitationSchema)) } },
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
        z.intersection(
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
      ),
    },
  },
}
export const AllowlistIdentifierListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(z.array(AllowlistIdentifierSchema)) } },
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
        z.object({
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
  content: { 'application/json': { schema: resolver(z.array(JWTTemplateSchema)) } },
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
        z.object({
          data: z.array(MachineSchema),
          total_count: z.int().meta({ description: 'Total number of machines' }),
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
        z.intersection(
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
        z.object({
          object: z
            .literal('machine')
            .meta({ description: "String representing the object's type." }),
          id: z.string().meta({ description: 'The ID of the deleted machine' }),
          deleted: z
            .literal(true)
            .meta({ description: 'Whether the machine was successfully deleted' }),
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
        z.object({
          object: z
            .literal('machine_secret_key')
            .meta({ description: "String representing the object's type." }),
          secret: z
            .string()
            .meta({ description: 'The secret key for the machine.', readOnly: true }),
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
        z.object({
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
  content: { 'application/json': { schema: resolver(z.array(RedirectURLSchema)) } },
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
        z.object({
          data: z.array(WaitlistEntrySchema),
          total_count: z.int().meta({ description: 'Total number of waitlist entries' }),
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
        z.object({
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
