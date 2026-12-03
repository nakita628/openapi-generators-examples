import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const JWKSEd25519PublicKeySchema = Type.Object(
  {
    kid: Type.String(),
    alg: Type.String(),
    use: Type.String(),
    kty: Type.Literal('OKP'),
    crv: Type.Literal('Ed25519'),
    x: Type.String(),
    x5c: Type.Optional(Type.Array(Type.String())),
    x5t: Type.Optional(Type.String()),
    'x5t#S256': Type.Optional(Type.String()),
    x5u: Type.Optional(Type.String()),
  },
  { ref: 'JWKS.ed25519.PublicKey' },
)

export type JWKSEd25519PublicKey = Static<typeof JWKSEd25519PublicKeySchema>

export const JWKSEcdsaPublicKeySchema = Type.Object(
  {
    kid: Type.String(),
    alg: Type.String(),
    use: Type.String(),
    kty: Type.Literal('EC'),
    crv: Type.String(),
    x: Type.String(),
    y: Type.String(),
    x5c: Type.Optional(Type.Array(Type.String())),
    x5t: Type.Optional(Type.String()),
    'x5t#S256': Type.Optional(Type.String()),
    x5u: Type.Optional(Type.String()),
  },
  { ref: 'JWKS.ecdsa.PublicKey' },
)

export type JWKSEcdsaPublicKey = Static<typeof JWKSEcdsaPublicKeySchema>

export const JWKSRsaPublicKeySchema = Type.Object(
  {
    kid: Type.String(),
    alg: Type.String(),
    use: Type.String(),
    kty: Type.Literal('RSA'),
    n: Type.String(),
    e: Type.String(),
    x5c: Type.Optional(Type.Array(Type.String())),
    x5t: Type.Optional(Type.String()),
    'x5t#S256': Type.Optional(Type.String()),
    x5u: Type.Optional(Type.String()),
  },
  { ref: 'JWKS.rsa.PublicKey' },
)

export type JWKSRsaPublicKey = Static<typeof JWKSRsaPublicKeySchema>

export const JWKSEd25519PrivateKeySchema = Type.Object(
  {
    kid: Type.String(),
    alg: Type.String(),
    use: Type.String(),
    kty: Type.Literal('OKP'),
    crv: Type.Literal('Ed25519'),
    x: Type.String(),
    d: Type.String(),
    x5c: Type.Optional(Type.Array(Type.String())),
    x5t: Type.Optional(Type.String()),
    'x5t#S256': Type.Optional(Type.String()),
    x5u: Type.Optional(Type.String()),
  },
  { ref: 'JWKS.ed25519.PrivateKey' },
)

export type JWKSEd25519PrivateKey = Static<typeof JWKSEd25519PrivateKeySchema>

export const JWKSEcdsaPrivateKeySchema = Type.Object(
  {
    kid: Type.String(),
    alg: Type.String(),
    use: Type.String(),
    kty: Type.Literal('EC'),
    crv: Type.String(),
    x: Type.String(),
    y: Type.String(),
    d: Type.String(),
    x5c: Type.Optional(Type.Array(Type.String())),
    x5t: Type.Optional(Type.String()),
    'x5t#S256': Type.Optional(Type.String()),
    x5u: Type.Optional(Type.String()),
  },
  { ref: 'JWKS.ecdsa.PrivateKey' },
)

export type JWKSEcdsaPrivateKey = Static<typeof JWKSEcdsaPrivateKeySchema>

export const JWKSRsaPrivateKeySchema = Type.Object(
  {
    kid: Type.String(),
    alg: Type.String(),
    use: Type.String(),
    kty: Type.Literal('RSA'),
    n: Type.String(),
    e: Type.String(),
    d: Type.String(),
    p: Type.String(),
    q: Type.String(),
    dp: Type.Optional(Type.String()),
    dq: Type.Optional(Type.String()),
    qi: Type.Optional(Type.String()),
    x5c: Type.Optional(Type.Array(Type.String())),
    x5t: Type.Optional(Type.String()),
    'x5t#S256': Type.Optional(Type.String()),
    x5u: Type.Optional(Type.String()),
    crv: Type.Unknown(),
  },
  { ref: 'JWKS.rsa.PrivateKey' },
)

export type JWKSRsaPrivateKey = Static<typeof JWKSRsaPrivateKeySchema>

export const JWKSSymmetricKeySchema = Type.Object(
  {
    kid: Type.String(),
    alg: Type.String(),
    use: Type.String(),
    kty: Type.Literal('oct'),
    k: Type.String(),
    x5c: Type.Optional(Type.Array(Type.String())),
    x5t: Type.Optional(Type.String()),
    'x5t#S256': Type.Optional(Type.String()),
    x5u: Type.Optional(Type.String()),
  },
  { ref: 'JWKS.symmetric.Key' },
)

export type JWKSSymmetricKey = Static<typeof JWKSSymmetricKeySchema>

export const JWKSSchema = Type.Object(
  {
    keys: Type.Optional(
      Type.Array(
        Type.Union([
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
  },
  { ref: 'JWKS', additionalProperties: false },
)

export type JWKS = Static<typeof JWKSSchema>

export const SessionActivityResponseSchema = Type.Union([
  Type.Object(
    {
      object: Type.String(),
      id: Type.String(),
      device_type: Type.Optional(Type.String()),
      is_mobile: Type.Boolean(),
      browser_name: Type.Optional(Type.String()),
      browser_version: Type.Optional(Type.String()),
      ip_address: Type.Optional(Type.String()),
      city: Type.Optional(Type.String()),
      country: Type.Optional(Type.String()),
    },
    { ref: 'SessionActivityResponse' },
  ),
  Type.Null(),
])

export type SessionActivityResponse = Static<typeof SessionActivityResponseSchema>

export const SessionTaskSchema = Type.Object({ key: Type.String() }, { ref: 'SessionTask' })

export type SessionTask = Static<typeof SessionTaskSchema>

export const SessionSchema = Type.Object(
  {
    object: Type.Literal('session', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: Type.String(),
    user_id: Type.String(),
    client_id: Type.String(),
    actor: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    status: Type.Union([
      Type.Literal('active'),
      Type.Literal('revoked'),
      Type.Literal('ended'),
      Type.Literal('expired'),
      Type.Literal('removed'),
      Type.Literal('abandoned'),
      Type.Literal('replaced'),
      Type.Literal('pending'),
    ]),
    last_active_organization_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_active_at: Type.Integer(),
    latest_activity: Type.Optional(SessionActivityResponseSchema),
    expire_at: Type.Integer({ description: 'Unix timestamp in milliseconds of expiration.\n' }),
    abandon_at: Type.Integer({ description: 'Unix timestamp in milliseconds of abandonment.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    tasks: Type.Optional(Type.Union([Type.Array(SessionTaskSchema), Type.Null()])),
  },
  { ref: 'Session', additionalProperties: false },
)

export type Session = Static<typeof SessionSchema>

export const ClientSchema = Type.Object(
  {
    object: Type.Literal('client', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: Type.String({ description: 'String representing the identifier of the session.\n' }),
    revoked_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Unix timestamp in milliseconds when this client was revoked.',
        }),
        Type.Null(),
      ]),
    ),
    session_ids: Type.Array(Type.String()),
    sessions: Type.Array(SessionSchema),
    sign_in_id: Type.Union([Type.String(), Type.Null()]),
    sign_up_id: Type.Union([Type.String(), Type.Null()]),
    last_active_session_id: Type.Union([
      Type.String({ description: 'Last active session_id.\n' }),
      Type.Null(),
    ]),
    last_authentication_strategy: Type.Union([
      Type.String({
        description:
          'The authentication strategy that was last used to authenticate the user on this client.\n',
      }),
      Type.Null(),
    ]),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
  },
  { ref: 'Client', additionalProperties: false },
)

export type Client = Static<typeof ClientSchema>

export const ClerkErrorSchema = Type.Object(
  {
    message: Type.String(),
    long_message: Type.String(),
    code: Type.String(),
    meta: Type.Optional(Type.Any()),
  },
  { ref: 'ClerkError' },
)

export type ClerkError = Static<typeof ClerkErrorSchema>

export const ClerkErrorsSchema = Type.Object(
  {
    errors: Type.Array(ClerkErrorSchema),
    meta: Type.Optional(Type.Any()),
    clerk_trace_id: Type.Optional(Type.String()),
  },
  { ref: 'ClerkErrors' },
)

export type ClerkErrors = Static<typeof ClerkErrorsSchema>

export const Session2Schema = Type.Object(
  {
    object: Type.Literal('session', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: Type.String(),
    user_id: Type.String(),
    client_id: Type.String(),
    actor: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    status: Type.Union([
      Type.Literal('active'),
      Type.Literal('revoked'),
      Type.Literal('ended'),
      Type.Literal('expired'),
      Type.Literal('removed'),
      Type.Literal('abandoned'),
      Type.Literal('replaced'),
    ]),
    last_active_organization_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_active_at: Type.Integer(),
    latest_activity: Type.Optional(SessionActivityResponseSchema),
    expire_at: Type.Integer({ description: 'Unix timestamp in milliseconds of expiration.\n' }),
    abandon_at: Type.Integer({ description: 'Unix timestamp in milliseconds of abandonment.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
  },
  { ref: 'Session-2', additionalProperties: false },
)

export type Session2 = Static<typeof Session2Schema>

export const Client2Schema = Type.Object(
  {
    object: Type.Literal('client', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: Type.String({ description: 'String representing the identifier of the session.\n' }),
    revoked_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Unix timestamp in milliseconds when this client was revoked.',
        }),
        Type.Null(),
      ]),
    ),
    session_ids: Type.Array(Type.String()),
    sessions: Type.Array(Session2Schema),
    sign_in_id: Type.Union([Type.String(), Type.Null()]),
    sign_up_id: Type.Union([Type.String(), Type.Null()]),
    last_active_session_id: Type.Union([
      Type.String({ description: 'Last active session_id.\n' }),
      Type.Null(),
    ]),
    last_authentication_strategy: Type.Union([
      Type.String({
        description:
          'The authentication strategy that was last used to authenticate the user on this client.\n',
      }),
      Type.Null(),
    ]),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
  },
  { ref: 'Client-2', additionalProperties: false },
)

export type Client2 = Static<typeof Client2Schema>

export const VerificationOtpSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('verification_otp')),
    status: Type.Union([
      Type.Literal('unverified'),
      Type.Literal('verified'),
      Type.Literal('failed'),
      Type.Literal('expired'),
    ]),
    strategy: Type.Union([
      Type.Literal('phone_code'),
      Type.Literal('email_code'),
      Type.Literal('reset_password_email_code'),
    ]),
    attempts: Type.Union([Type.Integer(), Type.Null()]),
    expire_at: Type.Union([Type.Integer(), Type.Null()]),
    channel: Type.Optional(
      Type.Union([
        Type.String({ description: 'The delivery channel of the code (phone codes only).' }),
        Type.Null(),
      ]),
    ),
    verified_at_client: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'verification_otp', additionalProperties: false },
)

export type VerificationOtp = Static<typeof VerificationOtpSchema>

export const VerificationAdminSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('verification_admin')),
    status: Type.Literal('verified'),
    strategy: Type.Literal('admin'),
    attempts: Type.Union([Type.Integer(), Type.Null()]),
    expire_at: Type.Union([Type.Integer(), Type.Null()]),
    verified_at_client: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'verification_admin', additionalProperties: false },
)

export type VerificationAdmin = Static<typeof VerificationAdminSchema>

export const VerificationFromOauthSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('verification_from_oauth')),
    status: Type.Union([Type.Literal('unverified'), Type.Literal('verified')]),
    strategy: Type.String({ pattern: '^from_oauth_(?:(?:token_)|(?:custom_))?[a-z]+$' }),
    error: Type.Optional(Type.Union([Type.Union([ClerkErrorSchema]), Type.Null()])),
    expire_at: Type.Union([Type.Integer(), Type.Null()]),
    attempts: Type.Union([Type.Integer(), Type.Null()]),
    verified_at_client: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'verification_from_oauth', additionalProperties: false },
)

export type VerificationFromOauth = Static<typeof VerificationFromOauthSchema>

export const VerificationTicketSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('verification_ticket')),
    status: Type.Union([
      Type.Literal('unverified'),
      Type.Literal('verified'),
      Type.Literal('expired'),
    ]),
    strategy: Type.Literal('ticket'),
    attempts: Type.Union([Type.Integer(), Type.Null()]),
    expire_at: Type.Union([Type.Integer(), Type.Null()]),
    verified_at_client: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'verification_ticket', additionalProperties: false },
)

export type VerificationTicket = Static<typeof VerificationTicketSchema>

export const VerificationSamlSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('verification_saml')),
    status: Type.Union([
      Type.Literal('unverified'),
      Type.Literal('verified'),
      Type.Literal('failed'),
      Type.Literal('expired'),
      Type.Literal('transferable'),
    ]),
    strategy: Type.Literal('saml'),
    external_verification_redirect_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    error: Type.Optional(Type.Union([Type.Union([ClerkErrorSchema]), Type.Null()])),
    expire_at: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    attempts: Type.Union([Type.Integer(), Type.Null()]),
    verified_at_client: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'verification_saml', additionalProperties: false },
)

export type VerificationSaml = Static<typeof VerificationSamlSchema>

export const VerificationEmailLinkSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('verification_email_link')),
    status: Type.Union([
      Type.Literal('unverified'),
      Type.Literal('verified'),
      Type.Literal('failed'),
      Type.Literal('expired'),
    ]),
    strategy: Type.Literal('email_link'),
    attempts: Type.Union([Type.Integer(), Type.Null()]),
    expire_at: Type.Union([Type.Integer(), Type.Null()]),
    verified_at_client: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'verification_email_link', additionalProperties: false },
)

export type VerificationEmailLink = Static<typeof VerificationEmailLinkSchema>

export const VerificationScimSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('verification_scim')),
    status: Type.Literal('verified'),
    strategy: Type.Literal('scim'),
    attempts: Type.Union([Type.Integer(), Type.Null()]),
    expire_at: Type.Union([Type.Integer(), Type.Null()]),
  },
  { ref: 'verification_scim', additionalProperties: false },
)

export type VerificationScim = Static<typeof VerificationScimSchema>

export const IdentificationLinkSchema = Type.Object(
  { type: Type.String({ pattern: '^oauth_[a-z]+$' }), id: Type.String() },
  { ref: 'IdentificationLink', additionalProperties: false },
)

export type IdentificationLink = Static<typeof IdentificationLinkSchema>

export const EmailAddressSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    object: Type.Literal('email_address', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    email_address: Type.String(),
    reserved: Type.Boolean(),
    verification: Type.Union([
      Type.Union([
        Type.Intersect([
          VerificationOtpSchema,
          Type.Object({ object: Type.Literal('verification_otp') }),
        ]),
        Type.Intersect([
          VerificationAdminSchema,
          Type.Object({ object: Type.Literal('verification_admin') }),
        ]),
        Type.Intersect([
          VerificationFromOauthSchema,
          Type.Object({ object: Type.Literal('verification_from_oauth') }),
        ]),
        Type.Intersect([
          VerificationTicketSchema,
          Type.Object({ object: Type.Literal('verification_ticket') }),
        ]),
        Type.Intersect([
          VerificationSamlSchema,
          Type.Object({ object: Type.Literal('verification_saml') }),
        ]),
        Type.Intersect([
          VerificationEmailLinkSchema,
          Type.Object({ object: Type.Literal('verification_email_link') }),
        ]),
        Type.Intersect([
          VerificationScimSchema,
          Type.Object({ object: Type.Literal('verification_scim') }),
        ]),
      ]),
      Type.Null(),
    ]),
    linked_to: Type.Array(IdentificationLinkSchema),
    matches_sso_connection: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this email address domain matches an active enterprise connection.\n',
      }),
    ),
    created_at: Type.Integer({ description: 'Unix timestamp of creation\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of creation\n' }),
  },
  { ref: 'EmailAddress', additionalProperties: false },
)

export type EmailAddress = Static<typeof EmailAddressSchema>

export const DeletedObjectSchema = Type.Object(
  {
    object: Type.String(),
    id: Type.Optional(Type.String()),
    slug: Type.Optional(Type.String()),
    deleted: Type.Boolean(),
    external_id: Type.Optional(Type.String()),
  },
  { ref: 'DeletedObject', additionalProperties: false },
)

export type DeletedObject = Static<typeof DeletedObjectSchema>

export const PhoneNumberSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    object: Type.Literal('phone_number', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    phone_number: Type.String(),
    reserved_for_second_factor: Type.Optional(Type.Boolean()),
    default_second_factor: Type.Optional(Type.Boolean()),
    reserved: Type.Boolean(),
    verification: Type.Union([
      Type.Union([
        Type.Intersect([
          VerificationOtpSchema,
          Type.Object({ object: Type.Literal('verification_otp') }),
        ]),
        Type.Intersect([
          VerificationAdminSchema,
          Type.Object({ object: Type.Literal('verification_admin') }),
        ]),
      ]),
      Type.Null(),
    ]),
    linked_to: Type.Array(IdentificationLinkSchema),
    backup_codes: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    created_at: Type.Integer({ description: 'Unix timestamp of creation\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of creation\n' }),
  },
  { ref: 'PhoneNumber', additionalProperties: false },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const TokenSchema = Type.Object(
  {
    object: Type.Literal('token', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    jwt: Type.String({
      description: 'String representing the encoded JSON Web Token (JWT) value.\n',
    }),
  },
  { ref: 'Token', additionalProperties: false },
)

export type Token = Static<typeof TokenSchema>

export const CookiesSchema = Type.Object(
  {
    object: Type.Literal('cookies', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    cookies: Type.Array(Type.String(), { description: 'Array of cookie directives.' }),
  },
  { ref: 'Cookies', additionalProperties: false },
)

export type Cookies = Static<typeof CookiesSchema>

export const SessionRefreshSchema = Type.Union([TokenSchema, CookiesSchema], {
  ref: 'SessionRefresh',
})

export type SessionRefresh = Static<typeof SessionRefreshSchema>

export const ReverificationSchema = Type.Object(
  {
    object: Type.Literal('reverification', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: Type.String(),
    session_id: Type.String(),
    user_id: Type.String(),
    level: Type.Union(
      [Type.Literal('first_factor'), Type.Literal('second_factor'), Type.Literal('multi_factor')],
      { description: 'The level used for the reverification' },
    ),
    status: Type.Union([
      Type.Literal('needs_first_factor'),
      Type.Literal('needs_second_factor'),
      Type.Literal('complete'),
    ]),
    first_factor_verified_at: Type.Union([
      Type.Integer({
        description:
          'Unix timestamp (ms) of the first factor verification, or null if not verified.\n',
      }),
      Type.Null(),
    ]),
    second_factor_verified_at: Type.Union([
      Type.Integer({
        description:
          'Unix timestamp (ms) of the second factor verification, or null if not verified.\n',
      }),
      Type.Null(),
    ]),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
  },
  {
    ref: 'Reverification',
    additionalProperties: false,
    description:
      'A reverification scoped to a session. Returned so a resource server can validate a reverification id received from its client.\n',
  },
)

export type Reverification = Static<typeof ReverificationSchema>

export const TemplateSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    object: Type.Optional(
      Type.Literal('template', {
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    ),
    instance_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ID of the instance to which the template belongs' }),
        Type.Null(),
      ]),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'whether this is a system (default) or user overridden) template',
      }),
    ),
    template_type: Type.Optional(
      Type.String({ description: 'whether this is an email or SMS template' }),
    ),
    name: Type.Optional(Type.String({ description: 'user-friendly name of the template' })),
    slug: Type.Optional(Type.String({ description: 'machine-friendly name of the template' })),
    position: Type.Optional(
      Type.Integer({ description: 'position with the listing of templates' }),
    ),
    can_revert: Type.Optional(
      Type.Boolean({
        description: 'whether this template can be reverted to the corresponding system default',
      }),
    ),
    can_delete: Type.Optional(
      Type.Boolean({ description: 'whether this template can be deleted' }),
    ),
    can_edit_body: Type.Optional(
      Type.Boolean({ description: 'whether the body of this template can be edited' }),
    ),
    can_toggle: Type.Optional(
      Type.Boolean({
        description:
          'whether this template can be enabled or disabled, true only for notification SMS templates',
      }),
    ),
    subject: Type.Optional(
      Type.Union([Type.String({ description: 'email subject' }), Type.Null()]),
    ),
    markup: Type.Optional(
      Type.String({ description: 'the editor markup used to generate the body of the template' }),
    ),
    body: Type.Optional(
      Type.String({ description: 'the template body before variable interpolation' }),
    ),
    available_variables: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of variables that are available for use in the template body',
      }),
    ),
    required_variables: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of variables that must be contained in the template body',
      }),
    ),
    from_email_name: Type.Optional(Type.String()),
    reply_to_email_name: Type.Optional(Type.String()),
    delivered_by_clerk: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean()),
    flagged_as_suspicious: Type.Optional(Type.Boolean()),
    updated_at: Type.Optional(Type.Integer({ description: 'Unix timestamp of last update.\n' })),
    created_at: Type.Optional(Type.Integer({ description: 'Unix timestamp of creation.\n' })),
  },
  { ref: 'Template', additionalProperties: false },
)

export type Template = Static<typeof TemplateSchema>

export const VerificationWeb3Schema = Type.Object(
  {
    object: Type.Optional(Type.Literal('verification_web3')),
    status: Type.Union([
      Type.Literal('unverified'),
      Type.Literal('verified'),
      Type.Literal('failed'),
      Type.Literal('expired'),
    ]),
    strategy: Type.Union([
      Type.Literal('web3_metamask_signature'),
      Type.Literal('web3_base_signature'),
      Type.Literal('web3_coinbase_wallet_signature'),
      Type.Literal('web3_okx_wallet_signature'),
      Type.Literal('web3_solana_signature'),
    ]),
    nonce: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    attempts: Type.Union([Type.Integer(), Type.Null()]),
    expire_at: Type.Union([Type.Integer(), Type.Null()]),
    verified_at_client: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'verification_web3', additionalProperties: false },
)

export type VerificationWeb3 = Static<typeof VerificationWeb3Schema>

export const Web3WalletSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    object: Type.Literal('web3_wallet', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    web3_wallet: Type.String(),
    verification: Type.Union([
      Type.Union([
        Type.Intersect([
          VerificationWeb3Schema,
          Type.Object({ object: Type.Literal('verification_web3') }),
        ]),
        Type.Intersect([
          VerificationAdminSchema,
          Type.Object({ object: Type.Literal('verification_admin') }),
        ]),
      ]),
      Type.Null(),
    ]),
    created_at: Type.Integer({ description: 'Unix timestamp of creation\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of creation\n' }),
  },
  { ref: 'Web3Wallet', additionalProperties: false },
)

export type Web3Wallet = Static<typeof Web3WalletSchema>

export const VerificationPasskeySchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('verification_passkey')),
    status: Type.Literal('verified'),
    strategy: Type.Literal('passkey'),
    nonce: Type.Optional(Type.Literal('nonce')),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    attempts: Type.Union([Type.Integer(), Type.Null()]),
    expire_at: Type.Union([Type.Integer(), Type.Null()]),
    verified_at_client: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'verification_passkey', additionalProperties: false },
)

export type VerificationPasskey = Static<typeof VerificationPasskeySchema>

export const PasskeySchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    object: Type.Literal('passkey', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    name: Type.String(),
    last_used_at: Type.Integer({
      description: 'Unix timestamp of when the passkey was last used.\n',
    }),
    verification: Type.Union([
      Type.Union([
        Type.Intersect([
          VerificationPasskeySchema,
          Type.Object({ object: Type.Literal('verification_passkey') }),
        ]),
      ]),
      Type.Null(),
    ]),
  },
  { ref: 'Passkey', additionalProperties: false },
)

export type Passkey = Static<typeof PasskeySchema>

export const VerificationOauthSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('verification_oauth')),
    status: Type.Union([
      Type.Literal('unverified'),
      Type.Literal('verified'),
      Type.Literal('failed'),
      Type.Literal('expired'),
      Type.Literal('transferable'),
    ]),
    strategy: Type.String({ pattern: '^oauth_(?:(?:token_)|(?:custom_))?[a-z]+$' }),
    external_verification_redirect_url: Type.Optional(Type.String()),
    error: Type.Optional(Type.Union([Type.Union([ClerkErrorSchema]), Type.Null()])),
    expire_at: Type.Integer(),
    attempts: Type.Union([Type.Integer(), Type.Null()]),
    verified_at_client: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'verification_oauth', additionalProperties: false },
)

export type VerificationOauth = Static<typeof VerificationOauthSchema>

export const VerificationGoogleOneTapSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('verification_google_one_tap')),
    status: Type.Union([Type.Literal('unverified'), Type.Literal('verified')]),
    strategy: Type.Literal('google_one_tap'),
    expire_at: Type.Union([Type.Integer(), Type.Null()]),
    attempts: Type.Union([Type.Integer(), Type.Null()]),
    verified_at_client: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    error: Type.Optional(Type.Union([Type.Union([ClerkErrorSchema]), Type.Null()])),
  },
  { ref: 'verification_google_one_tap', additionalProperties: false },
)

export type VerificationGoogleOneTap = Static<typeof VerificationGoogleOneTapSchema>

export const ExternalAccountWithVerificationSchema = Type.Object(
  {
    object: Type.Union(
      [
        Type.Literal('external_account'),
        Type.Literal('facebook_account'),
        Type.Literal('google_account'),
      ],
      {
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      },
    ),
    id: Type.String(),
    provider: Type.String(),
    identification_id: Type.String(),
    provider_user_id: Type.String({
      description: "The unique ID of the user in the external provider's system",
    }),
    approved_scopes: Type.String(),
    email_address: Type.String(),
    email_address_verified: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether the email was verified by the OAuth provider at creation time. null = unknown (pre-migration data or custom OAuth providers), true = provider confirmed email was verified, false = provider confirmed email was NOT verified\n',
        }),
        Type.Null(),
      ]),
    ),
    first_name: Type.String(),
    last_name: Type.String(),
    avatar_url: Type.Optional(
      Type.String({ description: 'Please use `image_url` instead', deprecated: true }),
    ),
    image_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    public_metadata: Type.Any(),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created_at: Type.Integer({ description: 'Unix timestamp of creation\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of creation\n' }),
    verification: Type.Union([
      Type.Union([
        Type.Intersect([
          VerificationOauthSchema,
          Type.Object({ object: Type.Literal('verification_oauth') }),
        ]),
        Type.Intersect([
          VerificationGoogleOneTapSchema,
          Type.Object({ object: Type.Literal('verification_google_one_tap') }),
        ]),
      ]),
      Type.Null(),
    ]),
  },
  { ref: 'ExternalAccountWithVerification' },
)

export type ExternalAccountWithVerification = Static<typeof ExternalAccountWithVerificationSchema>

export const SAMLAccountConnectionSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'SAMLAccountConnection',
})

export type SAMLAccountConnection = Static<typeof SAMLAccountConnectionSchema>

export const SAMLAccountSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Literal('saml_account', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    provider: Type.String(),
    active: Type.Boolean(),
    email_address: Type.String(),
    first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    provider_user_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_authenticated_at: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Unix timestamp of last authentication.\n' }),
        Type.Null(),
      ]),
    ),
    public_metadata: Type.Optional(Type.Any()),
    verification: Type.Union([
      Type.Union([
        Type.Intersect([
          VerificationSamlSchema,
          Type.Object({ object: Type.Literal('verification_saml') }),
        ]),
        Type.Intersect([
          VerificationTicketSchema,
          Type.Object({ object: Type.Literal('verification_ticket') }),
        ]),
      ]),
      Type.Null(),
    ]),
    saml_connection: Type.Optional(
      Type.Union([Type.Union([SAMLAccountConnectionSchema]), Type.Null()]),
    ),
  },
  { ref: 'SAMLAccount', additionalProperties: false },
)

export type SAMLAccount = Static<typeof SAMLAccountSchema>

export const EnterpriseAccountConnectionSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'EnterpriseAccountConnection',
})

export type EnterpriseAccountConnection = Static<typeof EnterpriseAccountConnectionSchema>

export const EnterpriseAccountSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Literal('enterprise_account', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    protocol: Type.Optional(
      Type.Union([Type.Literal('oauth'), Type.Literal('saml')], {
        description: 'The authentication protocol used to sign in.\n',
      }),
    ),
    provider: Type.String(),
    active: Type.Boolean(),
    email_address: Type.String(),
    first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    provider_user_id: Type.Optional(
      Type.Union([
        Type.String({ description: "The unique ID of the user in the external provider's system" }),
        Type.Null(),
      ]),
    ),
    enterprise_connection_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    public_metadata: Type.Optional(Type.Any()),
    verification: Type.Union([
      Type.Union([
        Type.Intersect([
          VerificationTicketSchema,
          Type.Object({ object: Type.Literal('verification_ticket') }),
        ]),
        Type.Intersect([
          VerificationSamlSchema,
          Type.Object({ object: Type.Literal('verification_saml') }),
        ]),
        Type.Intersect([
          VerificationOauthSchema,
          Type.Object({ object: Type.Literal('verification_oauth') }),
        ]),
      ]),
      Type.Null(),
    ]),
    enterprise_connection: Type.Optional(
      Type.Union([Type.Union([EnterpriseAccountConnectionSchema]), Type.Null()]),
    ),
    last_authenticated_at: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Unix timestamp of last authentication.\n' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EnterpriseAccount', additionalProperties: false },
)

export type EnterpriseAccount = Static<typeof EnterpriseAccountSchema>

export const OrganizationSchema = Type.Object(
  {
    object: Type.Literal('organization'),
    id: Type.String(),
    name: Type.String(),
    slug: Type.String(),
    image_url: Type.Optional(Type.String()),
    has_image: Type.Boolean(),
    members_count: Type.Optional(Type.Integer()),
    missing_member_with_elevated_permissions: Type.Optional(Type.Boolean()),
    pending_invitations_count: Type.Optional(Type.Integer()),
    max_allowed_memberships: Type.Integer(),
    admin_delete_enabled: Type.Boolean(),
    self_serve_sso_enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether this organization can configure self-serve enterprise SSO.\n',
      }),
    ),
    self_serve_directory_sync_enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether this organization can configure self-serve Directory Sync (SCIM).\n',
      }),
    ),
    public_metadata: Type.Any(),
    private_metadata: Type.Optional(Type.Any()),
    created_by: Type.Optional(Type.String()),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
    last_active_at: Type.Optional(
      Type.Integer({ description: 'Unix timestamp of last activity.\n' }),
    ),
    role_set_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) assigned to this organization.\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const OrganizationMembershipPublicUserDataSchema = Type.Object(
  {
    user_id: Type.String(),
    first_name: Type.Union([Type.String(), Type.Null()]),
    last_name: Type.Union([Type.String(), Type.Null()]),
    profile_image_url: Type.Union([Type.String({ deprecated: true }), Type.Null()]),
    image_url: Type.String(),
    has_image: Type.Boolean(),
    identifier: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    banned: Type.Optional(Type.Boolean()),
    deprovisioned: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'OrganizationMembershipPublicUserData',
    additionalProperties: false,
    description: 'An organization membership with public user data populated',
  },
)

export type OrganizationMembershipPublicUserData = Static<
  typeof OrganizationMembershipPublicUserDataSchema
>

export const OrganizationMembershipSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Literal('organization_membership', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    role: Type.String(),
    role_name: Type.Optional(Type.String()),
    permissions: Type.Array(Type.String()),
    public_metadata: Type.Any({
      description:
        'Metadata saved on the organization membership, accessible from both Frontend and Backend APIs',
    }),
    private_metadata: Type.Optional(
      Type.Any({
        description:
          'Metadata saved on the organization membership, accessible only from the Backend API',
      }),
    ),
    organization: OrganizationSchema,
    public_user_data: Type.Optional(OrganizationMembershipPublicUserDataSchema),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.' }),
  },
  { ref: 'OrganizationMembership', description: "A user's membership in an organization" },
)

export type OrganizationMembership = Static<typeof OrganizationMembershipSchema>

export const SCIMUserMetadataSchema = Type.Object(
  {
    id: Type.String({ description: "The user's resource ID in this directory." }),
    directory_name: Type.String(),
    provider: Type.String(),
    enterprise_connection_id: Type.Union([Type.String(), Type.Null()]),
    groups: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String(), display_name: Type.String() },
          { additionalProperties: false },
        ),
        {
          description:
            'Omitted when groups were not loaded; an empty array means no group memberships.',
        },
      ),
    ),
    directory_id: Type.String({
      description: 'The ID of the directory the user is provisioned from.\n',
    }),
    directory_enabled: Type.Boolean({
      description: 'Whether the directory is currently enabled.\n',
    }),
    external_id: Type.Union([
      Type.String({
        description: "The user's external ID as reported by the directory, if any.\n",
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'SCIMUserMetadata',
    additionalProperties: false,
    description:
      "Metadata describing a user's linkage to a directory. Included in user responses when directory data is requested, and in directory-triggered user webhooks. Its absence does not necessarily mean the user is not managed by a directory.\n",
  },
)

export type SCIMUserMetadata = Static<typeof SCIMUserMetadataSchema>

export const UserSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Literal('user', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    external_id: Type.Union([Type.String(), Type.Null()]),
    primary_email_address_id: Type.Union([Type.String(), Type.Null()]),
    primary_phone_number_id: Type.Union([Type.String(), Type.Null()]),
    primary_web3_wallet_id: Type.Union([Type.String(), Type.Null()]),
    username: Type.Union([Type.String(), Type.Null()]),
    first_name: Type.Union([Type.String(), Type.Null()]),
    last_name: Type.Union([Type.String(), Type.Null()]),
    locale: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    profile_image_url: Type.Optional(Type.String({ deprecated: true })),
    image_url: Type.Optional(Type.String()),
    has_image: Type.Boolean(),
    public_metadata: Type.Any(),
    private_metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    unsafe_metadata: Type.Optional(Type.Any()),
    email_addresses: Type.Array(EmailAddressSchema),
    phone_numbers: Type.Array(PhoneNumberSchema),
    web3_wallets: Type.Array(Web3WalletSchema),
    passkeys: Type.Array(PasskeySchema),
    password_enabled: Type.Boolean(),
    two_factor_enabled: Type.Boolean(),
    totp_enabled: Type.Boolean(),
    backup_code_enabled: Type.Boolean(),
    mfa_enabled_at: Type.Union([
      Type.Integer({
        description:
          'Unix timestamp of when MFA was last enabled for this user. It should be noted that this field is not nullified if MFA is disabled.\n',
      }),
      Type.Null(),
    ]),
    mfa_disabled_at: Type.Union([
      Type.Integer({
        description:
          'Unix timestamp of when MFA was last disabled for this user. It should be noted that this field is not nullified if MFA is enabled again.\n',
      }),
      Type.Null(),
    ]),
    password_last_updated_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: "Unix timestamp of when the user's password was last updated.\n",
        }),
        Type.Null(),
      ]),
    ),
    external_accounts: Type.Array(ExternalAccountWithVerificationSchema),
    saml_accounts: Type.Array(SAMLAccountSchema),
    enterprise_accounts: Type.Array(EnterpriseAccountSchema),
    organization_memberships: Type.Optional(Type.Array(OrganizationMembershipSchema)),
    last_sign_in_at: Type.Union([
      Type.Integer({ description: 'Unix timestamp of last sign-in.\n' }),
      Type.Null(),
    ]),
    banned: Type.Boolean({ description: 'Flag to denote whether user is banned or not.\n' }),
    locked: Type.Boolean({
      description:
        'Flag to denote whether user is currently locked, i.e. restricted from signing in or not.\n',
    }),
    deprovisioned: Type.Optional(
      Type.Boolean({
        description:
          'Flag to denote whether user has been deprovisioned and is restricted from signing in.\n',
      }),
    ),
    lockout_expires_in_seconds: Type.Union([
      Type.Integer({
        description:
          'The number of seconds remaining until the lockout period expires for a locked user. A null value for a locked user indicates that lockout never expires.\n',
      }),
      Type.Null(),
    ]),
    verification_attempts_remaining: Type.Union([
      Type.Integer({
        description:
          'The number of verification attempts remaining until the user is locked. Null if account lockout is not enabled. Note: if a user is locked explicitly via the Backend API, they may still have verification attempts remaining.\n',
      }),
      Type.Null(),
    ]),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    delete_self_enabled: Type.Boolean({
      description: 'If enabled, user can delete themselves via FAPI.\n',
    }),
    create_organization_enabled: Type.Boolean({
      description: 'If enabled, user can create organizations via FAPI.\n',
    }),
    create_organizations_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The maximum number of organizations the user can create. 0 means unlimited.\n',
        }),
        Type.Null(),
      ]),
    ),
    last_active_at: Type.Union([
      Type.Integer({
        description: 'Unix timestamp of the latest session activity, with day precision.\n',
        examples: [1700690400000],
      }),
      Type.Null(),
    ]),
    legal_accepted_at: Type.Union([
      Type.Integer({
        description: 'Unix timestamp of when the user accepted the legal requirements.\n',
        examples: [1700690400000],
      }),
      Type.Null(),
    ]),
    bypass_client_trust: Type.Optional(
      Type.Boolean({
        description: 'When set to `true`, the user will bypass Device Trust checks during sign-in.',
        default: false,
      }),
    ),
    directories: Type.Optional(
      Type.Array(SCIMUserMetadataSchema, {
        description:
          'All loaded directory links. Omitted when links were not loaded; an empty array means the user has no directory links.\n',
      }),
    ),
    directory: Type.Optional(SCIMUserMetadataSchema),
    scim: Type.Optional(Type.Union([SCIMUserMetadataSchema, Type.Null()])),
  },
  { ref: 'User', additionalProperties: false },
)

export type User = Static<typeof UserSchema>

export const UserCursorPageSchema = Type.Object(
  {
    data: Type.Array(UserSchema),
    cursor: Type.Object(
      {
        starting_after: Type.Union([
          Type.String({
            description:
              'Cursor to fetch the next page of results. Pass it back as `starting_after` on the next request. Null on the last page.',
          }),
          Type.Null(),
        ]),
        ending_before: Type.Union([
          Type.String({
            description:
              'Cursor to fetch the previous page of results. Pass it back as `ending_before` on the next request. Null on the first page.',
          }),
          Type.Null(),
        ]),
        has_next_page: Type.Boolean({
          description: 'Whether more results can be fetched using the `starting_after` cursor.',
        }),
        remaining_count_exact: Type.Optional(
          Type.Integer({
            description:
              'The number of users from the start of this page onward, this page included. Present when `remaining_count` was `exact`, or was a number and there are fewer users than it.',
          }),
        ),
        remaining_count_at_least: Type.Optional(
          Type.Integer({
            description:
              'A lower bound on the number of users from the start of this page onward, this page included. Present when `remaining_count` was a number and the count stopped at it.',
          }),
        ),
      },
      { description: 'Cursor information for pagination.' },
    ),
  },
  {
    ref: 'UserCursorPage',
    description: 'A page of users from `GET /v1/users` with `pagination=cursor`.',
  },
)

export type UserCursorPage = Static<typeof UserCursorPageSchema>

export const PasswordHasherSchema = Type.String({
  ref: 'PasswordHasher',
  description:
    'The hashing algorithm that was used to generate the password digest.\n\nThe algorithms we support at the moment are [`bcrypt`](https://en.wikipedia.org/wiki/Bcrypt), [`bcrypt_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/), [`md5`](https://en.wikipedia.org/wiki/MD5), `pbkdf2_sha1`, `pbkdf2_sha256`, [`pbkdf2_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/),\n`pbkdf2_sha512`, [`phpass`](https://www.openwall.com/phpass/), `md5_phpass`, [`scrypt_firebase`](https://firebaseopensource.com/projects/firebase/scrypt/),\n[`scrypt_werkzeug`](https://werkzeug.palletsprojects.com/en/3.0.x/utils/#werkzeug.security.generate_password_hash), [`sha256`](https://en.wikipedia.org/wiki/SHA-2),\n[`ldap_ssha`](https://www.openldap.org/faq/data/cache/347.html), the [`argon2`](https://argon2.online/) variants: `argon2i` and `argon2id`, `sha512_symfony`, the SHA-512 variant of the [Symfony](https://symfony.com/doc/current/security/passwords.html) legacy hasher,\nand `pbkdf2_sha512_hex`, a variant of `pbkdf2_sha512` that accepts hex-encoded salt and hash.\n\nEach of the supported hashers expects the incoming digest to be in a particular format. See the [Clerk docs](https://clerk.com/docs/references/backend/user/create-user) for more information.',
})

export type PasswordHasher = Static<typeof PasswordHasherSchema>

export const TotalCountSchema = Type.Object(
  {
    object: Type.Literal('total_count', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    total_count: Type.Integer(),
  },
  { ref: 'TotalCount', additionalProperties: false },
)

export type TotalCount = Static<typeof TotalCountSchema>

export const CommerceMoneyResponseSchema = Type.Object(
  {
    amount: Type.Integer({ description: 'The amount in cents.' }),
    amount_formatted: Type.String({
      description: 'The formatted amount as a string (e.g., "$49.99").',
    }),
    currency: Type.String({ description: 'The currency code (e.g., "USD").' }),
    currency_symbol: Type.String({ description: 'The currency symbol (e.g., "$").' }),
  },
  { ref: 'CommerceMoneyResponse', additionalProperties: false },
)

export type CommerceMoneyResponse = Static<typeof CommerceMoneyResponseSchema>

export const CommerceSubscriptionCreditResponseSchema = Type.Object(
  {
    amount: Type.Optional(Type.Union([CommerceMoneyResponseSchema, Type.Null()])),
    cycle_remaining_percent: Type.Optional(
      Type.Number({ description: 'Percentage of the billing cycle remaining.' }),
    ),
  },
  { ref: 'CommerceSubscriptionCreditResponse', additionalProperties: false },
)

export type CommerceSubscriptionCreditResponse = Static<
  typeof CommerceSubscriptionCreditResponseSchema
>

export const FeatureResponseSchema = Type.Object(
  {
    object: Type.Literal('feature', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Type.String({ description: 'Unique identifier for the feature.' }),
    name: Type.String({ description: 'The name of the feature.' }),
    description: Type.String({ description: 'The description of the feature.' }),
    slug: Type.String({ description: 'The URL-friendly slug for the feature.' }),
    avatar_url: Type.String({ description: "The URL of the feature's avatar image." }),
  },
  { ref: 'FeatureResponse', additionalProperties: false },
)

export type FeatureResponse = Static<typeof FeatureResponseSchema>

export const CommercePlanSchema = Type.Object(
  {
    object: Type.Literal('commerce_plan', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Type.String({ description: 'Unique identifier for the commerce plan.' }),
    name: Type.String({ description: 'The name of the commerce plan.' }),
    fee: Type.Union([CommerceMoneyResponseSchema, Type.Null()]),
    annual_monthly_fee: Type.Union([CommerceMoneyResponseSchema, Type.Null()]),
    annual_fee: Type.Union([CommerceMoneyResponseSchema, Type.Null()]),
    amount: Type.Integer({ description: 'The amount in cents for the plan.' }),
    amount_formatted: Type.String({
      description: 'The formatted amount as a string (e.g., "$49.99").',
    }),
    annual_monthly_amount: Type.Integer({
      description: 'The monthly amount in cents when billed annually.',
    }),
    annual_monthly_amount_formatted: Type.String({
      description: 'The formatted annual monthly amount as a string.',
    }),
    annual_amount: Type.Integer({ description: 'The total annual amount in cents.' }),
    annual_amount_formatted: Type.String({
      description: 'The formatted annual amount as a string.',
    }),
    currency_symbol: Type.String({ description: 'The currency symbol (e.g., "$").' }),
    currency: Type.String({ description: 'The currency code (e.g., "USD").' }),
    description: Type.String({ description: 'The description of the commerce plan.' }),
    product_id: Type.String({ description: 'The ID of the product this plan belongs to.' }),
    is_default: Type.Boolean({ description: 'Whether this is the default plan.' }),
    is_recurring: Type.Boolean({ description: 'Whether this is a recurring plan.' }),
    publicly_visible: Type.Boolean({ description: 'Whether this plan is publicly visible.' }),
    has_base_fee: Type.Boolean({ description: 'Whether this plan has a base fee.' }),
    payer_type: Type.Array(Type.String(), {
      description: 'The types of payers that can use this plan.',
    }),
    for_payer_type: Type.String({ description: 'The payer type this plan is designed for.' }),
    slug: Type.String({ description: 'The URL-friendly slug for the plan.' }),
    avatar_url: Type.String({ description: "The URL of the plan's avatar image." }),
    period: Type.Optional(Type.String({ description: 'The billing period for the plan.' })),
    interval: Type.Optional(Type.Integer({ description: 'The billing interval.' })),
    features: Type.Array(FeatureResponseSchema, {
      description: 'The features included in this plan.',
    }),
    free_trial_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether free trial is enabled for this plan.' }),
    ),
    free_trial_days: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of free trial days for this plan.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CommercePlan', additionalProperties: false },
)

export type CommercePlan = Static<typeof CommercePlanSchema>

export const CommercePaymentSourceResponseSchema = Type.Object(
  {
    object: Type.Literal('commerce_source', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Type.String({ description: 'Unique identifier for the payment source.' }),
    payer_id: Type.String({ description: 'Unique identifier for the payer.' }),
    payment_method: Type.Union(
      [Type.Literal('card'), Type.Literal('apple_pay'), Type.Literal('google_pay')],
      { description: 'The payment method type.' },
    ),
    is_default: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether this is the default payment source for the payer.' }),
        Type.Null(),
      ]),
    ),
    gateway: Type.String({ description: 'The payment gateway.' }),
    gateway_external_id: Type.String({ description: 'External ID in the payment gateway.' }),
    gateway_external_account_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'External account ID in the payment gateway.' }),
        Type.Null(),
      ]),
    ),
    last4: Type.String({ description: 'Last 4 digits of the card (for card payment sources).' }),
    status: Type.Union([Type.Literal('active'), Type.Literal('disconnected')], {
      description: 'Status of the payment source.',
    }),
    wallet_type: Type.String({ description: 'Type of wallet (if applicable).' }),
    card_type: Type.String({ description: 'Type of card (if applicable).' }),
    expiry_year: Type.Optional(
      Type.Integer({ description: 'Card expiration year (for card payment sources).' }),
    ),
    expiry_month: Type.Optional(
      Type.Integer({ description: 'Card expiration month (for card payment sources).' }),
    ),
    created_at: Type.Integer({
      description: 'Unix timestamp (in milliseconds) when the payment source was created.',
    }),
    updated_at: Type.Integer({
      description: 'Unix timestamp (in milliseconds) when the payment source was last updated.',
    }),
    is_removable: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether this payment source can be removed.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CommercePaymentSourceResponse', additionalProperties: false },
)

export type CommercePaymentSourceResponse = Static<typeof CommercePaymentSourceResponseSchema>

export const CommercePerUnitTotalTierSchema = Type.Object(
  {
    quantity: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Units billed in this tier; null means unlimited.' }),
        Type.Null(),
      ]),
    ),
    fee_per_block: CommerceMoneyResponseSchema,
    total: CommerceMoneyResponseSchema,
  },
  { ref: 'CommercePerUnitTotalTier', additionalProperties: false },
)

export type CommercePerUnitTotalTier = Static<typeof CommercePerUnitTotalTierSchema>

export const CommercePerUnitTotalSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the billable unit (for example, `seats`).' }),
    block_size: Type.Integer({ description: 'Number of units included in each pricing block.' }),
    tiers: Type.Array(CommercePerUnitTotalTierSchema, {
      description: 'Computed totals for each pricing tier.',
    }),
  },
  { ref: 'CommercePerUnitTotal', additionalProperties: false },
)

export type CommercePerUnitTotal = Static<typeof CommercePerUnitTotalSchema>

export const CommerceProrationCreditDetailResponseSchema = Type.Object(
  {
    amount: CommerceMoneyResponseSchema,
    cycle_days_remaining: Type.Integer(),
    cycle_days_total: Type.Integer(),
    cycle_remaining_percent: Type.Number(),
  },
  { ref: 'CommerceProrationCreditDetailResponse', additionalProperties: false },
)

export type CommerceProrationCreditDetailResponse = Static<
  typeof CommerceProrationCreditDetailResponseSchema
>

export const CommercePayerCreditResponseSchema = Type.Object(
  { remaining_balance: CommerceMoneyResponseSchema, applied_amount: CommerceMoneyResponseSchema },
  { ref: 'CommercePayerCreditResponse', additionalProperties: false },
)

export type CommercePayerCreditResponse = Static<typeof CommercePayerCreditResponseSchema>

export const CommerceCreditsResponseSchema = Type.Object(
  {
    proration: Type.Union([CommerceProrationCreditDetailResponseSchema, Type.Null()]),
    payer: Type.Union([CommercePayerCreditResponseSchema, Type.Null()]),
    total: CommerceMoneyResponseSchema,
  },
  { ref: 'CommerceCreditsResponse', additionalProperties: false },
)

export type CommerceCreditsResponse = Static<typeof CommerceCreditsResponseSchema>

export const CommerceProrationDiscountResponseSchema = Type.Object(
  {
    amount: CommerceMoneyResponseSchema,
    cycle_days_passed: Type.Integer(),
    cycle_days_total: Type.Integer(),
    cycle_passed_percent: Type.Number(),
  },
  { ref: 'CommerceProrationDiscountResponse', additionalProperties: false },
)

export type CommerceProrationDiscountResponse = Static<
  typeof CommerceProrationDiscountResponseSchema
>

export const CommerceDiscountsResponseSchema = Type.Object(
  {
    proration: Type.Union([CommerceProrationDiscountResponseSchema, Type.Null()]),
    total: CommerceMoneyResponseSchema,
  },
  { ref: 'CommerceDiscountsResponse', additionalProperties: false },
)

export type CommerceDiscountsResponse = Static<typeof CommerceDiscountsResponseSchema>

export const CommerceTotalsResponseSchema = Type.Object(
  {
    subtotal: CommerceMoneyResponseSchema,
    base_fee: CommerceMoneyResponseSchema,
    tax_total: CommerceMoneyResponseSchema,
    grand_total: CommerceMoneyResponseSchema,
    per_unit_totals: Type.Optional(Type.Array(CommercePerUnitTotalSchema)),
    credits: Type.Optional(Type.Union([CommerceCreditsResponseSchema, Type.Null()])),
    discounts: Type.Optional(Type.Union([CommerceDiscountsResponseSchema, Type.Null()])),
  },
  { ref: 'CommerceTotalsResponse', additionalProperties: false },
)

export type CommerceTotalsResponse = Static<typeof CommerceTotalsResponseSchema>

export const CommerceSubscriptionItemNextPaymentResponseSchema = Type.Object(
  {
    amount: Type.Optional(Type.Union([CommerceMoneyResponseSchema, Type.Null()])),
    date: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Unix timestamp (in milliseconds) for the next payment date.',
        }),
        Type.Null(),
      ]),
    ),
    per_unit_totals: Type.Optional(
      Type.Array(CommercePerUnitTotalSchema, {
        description: 'Per-unit total breakdown (for example, seats) for the next payment.',
      }),
    ),
    totals: Type.Optional(Type.Union([CommerceTotalsResponseSchema, Type.Null()])),
  },
  { ref: 'CommerceSubscriptionItemNextPaymentResponse', additionalProperties: false },
)

export type CommerceSubscriptionItemNextPaymentResponse = Static<
  typeof CommerceSubscriptionItemNextPaymentResponseSchema
>

export const CommercePayerResponseSchema = Type.Object(
  {
    object: Type.Literal('commerce_payer', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Type.String({ description: 'Unique identifier for the payer.' }),
    instance_id: Type.String({ description: 'Unique identifier for the Clerk instance.' }),
    user_id: Type.Optional(Type.String({ description: 'User ID for user-type payers.' })),
    first_name: Type.String({ description: 'First name of the payer.' }),
    last_name: Type.String({ description: 'Last name of the payer.' }),
    email: Type.String({ description: 'Email address of the payer.' }),
    organization_id: Type.Optional(
      Type.String({ description: 'Organization ID for org-type payers.' }),
    ),
    organization_name: Type.Optional(
      Type.String({ description: 'Organization name for org-type payers.' }),
    ),
    image_url: Type.String({ description: "URL of the payer's image/avatar." }),
    credits_balance: Type.Optional(CommerceMoneyResponseSchema),
    created_at: Type.Integer({
      description: 'Unix timestamp (in milliseconds) when the payer was created.',
    }),
    updated_at: Type.Integer({
      description: 'Unix timestamp (in milliseconds) when the payer was last updated.',
    }),
  },
  { ref: 'CommercePayerResponse', additionalProperties: false },
)

export type CommercePayerResponse = Static<typeof CommercePayerResponseSchema>

export const CommerceSubscriptionItemSchema = Type.Object(
  {
    object: Type.Literal('commerce_subscription_item', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Type.String({ description: 'Unique identifier for the subscription item.' }),
    instance_id: Type.String({ description: 'Unique identifier for the Clerk instance.' }),
    status: Type.Union(
      [
        Type.Literal('active'),
        Type.Literal('ended'),
        Type.Literal('past_due'),
        Type.Literal('upcoming'),
        Type.Literal('incomplete'),
        Type.Literal('abandoned'),
      ],
      { description: 'Current status of the subscription item.' },
    ),
    credit: Type.Optional(Type.Union([CommerceSubscriptionCreditResponseSchema, Type.Null()])),
    plan_id: Type.String({ description: 'Unique identifier for the associated plan.' }),
    price_id: Type.Optional(
      Type.String({ description: 'Unique identifier for the associated price' }),
    ),
    plan: Type.Union([CommercePlanSchema, Type.Null()]),
    plan_period: Type.Union([Type.Literal('month'), Type.Literal('annual')], {
      description: 'The billing period for this subscription.',
    }),
    payment_source_id: Type.String({ description: 'Unique identifier for the payment source.' }),
    payment_source: Type.Optional(Type.Union([CommercePaymentSourceResponseSchema, Type.Null()])),
    lifetime_paid: Type.Optional(Type.Union([CommerceMoneyResponseSchema, Type.Null()])),
    amount: Type.Optional(Type.Union([CommerceMoneyResponseSchema, Type.Null()])),
    next_invoice: Type.Optional(
      Type.Union([CommerceSubscriptionItemNextPaymentResponseSchema, Type.Null()]),
    ),
    next_payment: Type.Optional(
      Type.Union([CommerceSubscriptionItemNextPaymentResponseSchema, Type.Null()]),
    ),
    payer_id: Type.String({ description: 'Unique identifier for the payer.' }),
    payer: Type.Optional(Type.Union([CommercePayerResponseSchema, Type.Null()])),
    is_free_trial: Type.Boolean({
      description: 'Whether this subscription is currently on a free trial.',
    }),
    period_start: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Unix timestamp (in milliseconds) when the current period started.',
        }),
        Type.Null(),
      ]),
    ),
    period_end: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Unix timestamp (in milliseconds) when the current period ends.',
        }),
        Type.Null(),
      ]),
    ),
    proration_date: Type.String({ description: 'Date used for proration calculations.' }),
    canceled_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Unix timestamp (in milliseconds) when the subscription was canceled.',
        }),
        Type.Null(),
      ]),
    ),
    past_due_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Unix timestamp (in milliseconds) when the subscription became past due.',
        }),
        Type.Null(),
      ]),
    ),
    ended_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Unix timestamp (in milliseconds) when the subscription ended.',
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Integer({
      description: 'Unix timestamp (in milliseconds) when the subscription was created.',
    }),
    updated_at: Type.Integer({
      description: 'Unix timestamp (in milliseconds) when the subscription was last updated.',
    }),
  },
  { ref: 'CommerceSubscriptionItem', additionalProperties: false },
)

export type CommerceSubscriptionItem = Static<typeof CommerceSubscriptionItemSchema>

export const CommerceSubscriptionNextPaymentSchema = Type.Object(
  {
    time: Type.Integer({ description: 'Unix timestamp (milliseconds) of the next payment.' }),
    date: Type.Integer({ description: 'Unix timestamp (milliseconds) of the next payment date.' }),
    amount: CommerceMoneyResponseSchema,
    per_unit_totals: Type.Optional(
      Type.Array(CommercePerUnitTotalSchema, {
        description: 'Per-unit total breakdown (for example, seats) for the next payment.',
      }),
    ),
    totals: Type.Optional(Type.Union([CommerceTotalsResponseSchema, Type.Null()])),
  },
  { ref: 'CommerceSubscriptionNextPayment', additionalProperties: false },
)

export type CommerceSubscriptionNextPayment = Static<typeof CommerceSubscriptionNextPaymentSchema>

export const CommerceSubscriptionSchema = Type.Object(
  {
    object: Type.Literal('commerce_subscription', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Type.String({ description: 'Unique identifier for the commerce subscription.' }),
    instance_id: Type.String({
      description: 'The ID of the instance this subscription belongs to.',
    }),
    status: Type.Union(
      [
        Type.Literal('active'),
        Type.Literal('past_due'),
        Type.Literal('canceled'),
        Type.Literal('ended'),
        Type.Literal('abandoned'),
        Type.Literal('incomplete'),
      ],
      { description: 'The current status of the subscription.' },
    ),
    payer_id: Type.String({ description: 'The ID of the payer for this subscription.' }),
    created_at: Type.Integer({ description: 'Unix timestamp (milliseconds) of creation.' }),
    updated_at: Type.Integer({ description: 'Unix timestamp (milliseconds) of last update.' }),
    active_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Unix timestamp (milliseconds) when the subscription became active.',
        }),
        Type.Null(),
      ]),
    ),
    past_due_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Unix timestamp (milliseconds) when the subscription became past due.',
        }),
        Type.Null(),
      ]),
    ),
    subscription_items: Type.Array(CommerceSubscriptionItemSchema, {
      description: 'Array of subscription items in this subscription.',
    }),
    next_payment: Type.Optional(Type.Union([CommerceSubscriptionNextPaymentSchema, Type.Null()])),
    eligible_for_free_trial: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the payer is eligible for a free trial.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CommerceSubscription', additionalProperties: false },
)

export type CommerceSubscription = Static<typeof CommerceSubscriptionSchema>

export const CommerceCreditBalanceResponseSchema = Type.Object(
  {
    object: Type.String({
      description: 'String representing the object\'s type. Always "commerce_credit_balance".',
    }),
    balance: Type.Union([CommerceMoneyResponseSchema, Type.Null()]),
  },
  { ref: 'CommerceCreditBalanceResponse', additionalProperties: false },
)

export type CommerceCreditBalanceResponse = Static<typeof CommerceCreditBalanceResponseSchema>

export const AdjustCreditBalanceRequestSchema = Type.Object(
  {
    amount: Type.Integer({ description: 'The credit amount in cents. Must be greater than zero.' }),
    action: Type.Union([Type.Literal('increase'), Type.Literal('decrease')], {
      description: 'Whether to increase or decrease the credit balance.',
    }),
    currency: Type.Optional(
      Type.String({
        description: 'The currency code (e.g. "USD"). Defaults to USD if not provided.',
      }),
    ),
    idempotency_key: Type.String({
      description:
        'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
    }),
    note: Type.Optional(
      Type.String({ description: 'An optional note to attach to the ledger entry.' }),
    ),
  },
  { ref: 'AdjustCreditBalanceRequest', additionalProperties: false },
)

export type AdjustCreditBalanceRequest = Static<typeof AdjustCreditBalanceRequestSchema>

export const CommerceCreditLedgerResponseSchema = Type.Object(
  {
    object: Type.String({
      description: 'String representing the object\'s type. Always "commerce_credit_ledger".',
    }),
    id: Type.String({ description: 'Unique identifier for the ledger entry.' }),
    payer_id: Type.String({ description: 'The ID of the payer whose balance was adjusted.' }),
    amount: CommerceMoneyResponseSchema,
    source_type: Type.String({
      description: 'The type of source that originated the adjustment (e.g. "grant").',
    }),
    source_id: Type.String({ description: 'The ID of the source that originated the adjustment.' }),
    note: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional note attached to the ledger entry.' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the ledger entry was created.',
    }),
  },
  { ref: 'CommerceCreditLedgerResponse', additionalProperties: false },
)

export type CommerceCreditLedgerResponse = Static<typeof CommerceCreditLedgerResponseSchema>

export const OAuthAccessTokenSchema = Type.Array(
  Type.Object(
    {
      object: Type.Literal('oauth_access_token'),
      external_account_id: Type.String({ description: 'External account ID' }),
      provider_user_id: Type.String({
        description: "The unique ID of the user in the external provider's system",
      }),
      token: Type.String({ description: 'The access token' }),
      expires_at: Type.Union([
        Type.Integer({ description: 'Unix timestamp of the access token expiration.' }),
        Type.Null(),
      ]),
      provider: Type.String({ description: 'The ID of the provider' }),
      public_metadata: Type.Any(),
      label: Type.Union([Type.String(), Type.Null()]),
      scopes: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'The list of scopes that the token is valid for. Only present for OAuth 2.0 tokens.',
        }),
      ),
      id_token: Type.Optional(
        Type.String({
          description:
            'The ID token retrieved from the OIDC provider. Only present for OIDC-compliant OAuth 2.0 providers when available.',
        }),
      ),
      token_secret: Type.Optional(
        Type.String({ description: 'The token secret. Only present for OAuth 1.0 tokens.' }),
      ),
    },
    { additionalProperties: false },
  ),
  { ref: 'OAuthAccessToken' },
)

export type OAuthAccessToken = Static<typeof OAuthAccessTokenSchema>

export const OrganizationMembershipsSchema = Type.Object(
  {
    data: Type.Array(OrganizationMembershipSchema),
    total_count: Type.Integer({ description: 'Total number of organization memberships\n' }),
  },
  { ref: 'OrganizationMemberships', additionalProperties: false },
)

export type OrganizationMemberships = Static<typeof OrganizationMembershipsSchema>

export const OrganizationInvitationPublicUserDataSchema = Type.Union([
  Type.Object(
    {
      user_id: Type.String(),
      first_name: Type.Union([Type.String(), Type.Null()]),
      last_name: Type.Union([Type.String(), Type.Null()]),
      image_url: Type.String(),
      has_image: Type.Boolean(),
      identifier: Type.String(),
    },
    {
      ref: 'OrganizationInvitationPublicUserData',
      additionalProperties: false,
      description: "An organization inviter's public user data",
    },
  ),
  Type.Null(),
])

export type OrganizationInvitationPublicUserData = Static<
  typeof OrganizationInvitationPublicUserDataSchema
>

export const OrganizationInvitationPublicOrganizationDataSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    slug: Type.String(),
    image_url: Type.Optional(Type.String()),
    has_image: Type.Boolean(),
  },
  { ref: 'OrganizationInvitationPublicOrganizationData', additionalProperties: false },
)

export type OrganizationInvitationPublicOrganizationData = Static<
  typeof OrganizationInvitationPublicOrganizationDataSchema
>

export const OrganizationInvitationWithPublicOrganizationDataSchema = Type.Intersect(
  [
    Type.Object({
      object: Type.Optional(
        Type.Literal('organization_invitation', {
          description:
            "String representing the object's type. Objects of the same type share the same value.\n",
        }),
      ),
      id: Type.Optional(Type.String()),
      email_address: Type.Optional(Type.String()),
      role: Type.Optional(Type.String()),
      role_name: Type.Optional(Type.String()),
      organization_id: Type.Optional(Type.String()),
      inviter_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      public_inviter_data: Type.Optional(OrganizationInvitationPublicUserDataSchema),
      status: Type.Optional(Type.String()),
      public_metadata: Type.Optional(Type.Any()),
      private_metadata: Type.Optional(Type.Any()),
      url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      expires_at: Type.Optional(
        Type.Union([Type.Integer({ description: 'Unix timestamp of expiration.' }), Type.Null()]),
      ),
      created_at: Type.Optional(Type.Integer({ description: 'Unix timestamp of creation.' })),
      updated_at: Type.Optional(Type.Integer({ description: 'Unix timestamp of last update.' })),
    }),
    Type.Object({
      public_organization_data: Type.Optional(OrganizationInvitationPublicOrganizationDataSchema),
    }),
  ],
  {
    ref: 'OrganizationInvitationWithPublicOrganizationData',
    description: 'An organization invitation with public organization data populated',
  },
)

export type OrganizationInvitationWithPublicOrganizationData = Static<
  typeof OrganizationInvitationWithPublicOrganizationDataSchema
>

export const OrganizationInvitationsWithPublicOrganizationDataSchema = Type.Object(
  {
    data: Type.Array(OrganizationInvitationWithPublicOrganizationDataSchema),
    total_count: Type.Integer({ description: 'Total number of organization invitations\n' }),
  },
  { ref: 'OrganizationInvitationsWithPublicOrganizationData', additionalProperties: false },
)

export type OrganizationInvitationsWithPublicOrganizationData = Static<
  typeof OrganizationInvitationsWithPublicOrganizationDataSchema
>

export const TrustedDeviceSchema = Type.Object(
  {
    object: Type.Literal('trusted_device', {
      description: "String representing the object's type.",
    }),
    id: Type.String(),
    platform: Type.Union([Type.Literal('ios'), Type.Literal('android')]),
    app_identifier: Type.String(),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    algorithm: Type.Literal('ES256'),
    status: Type.Union([Type.Literal('active'), Type.Literal('revoked')]),
    created_at: Type.Integer({ description: 'Unix timestamp of creation in milliseconds.' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of the last update in milliseconds.' }),
    last_used_at: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Unix timestamp of the last use in milliseconds.' }),
        Type.Null(),
      ]),
    ),
    revoked_at: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Unix timestamp of revocation in milliseconds.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TrustedDevice', additionalProperties: false },
)

export type TrustedDevice = Static<typeof TrustedDeviceSchema>

export const InvitationSchema = Type.Object(
  {
    object: Type.Literal('invitation'),
    id: Type.String(),
    email_address: Type.String({ format: 'email' }),
    public_metadata: Type.Any(),
    revoked: Type.Optional(Type.Boolean({ examples: [false] })),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('accepted'),
        Type.Literal('revoked'),
        Type.Literal('expired'),
      ],
      { examples: ['pending'] },
    ),
    url: Type.Optional(Type.String()),
    expires_at: Type.Optional(
      Type.Union([Type.Integer({ description: 'Unix timestamp of expiration.\n' }), Type.Null()]),
    ),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
  },
  { ref: 'Invitation', additionalProperties: false },
)

export type Invitation = Static<typeof InvitationSchema>

export const AllowlistIdentifierSchema = Type.Object(
  {
    object: Type.Optional(
      Type.Literal('allowlist_identifier', {
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    ),
    id: Type.Optional(Type.String()),
    invitation_id: Type.Optional(Type.String()),
    identifier: Type.Optional(
      Type.String({ description: 'An email address or a phone number.\n' }),
    ),
    identifier_type: Type.Optional(
      Type.Union([
        Type.Literal('email_address'),
        Type.Literal('phone_number'),
        Type.Literal('web3_wallet'),
      ]),
    ),
    instance_id: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.Integer({ description: 'Unix timestamp of creation\n' })),
    updated_at: Type.Optional(Type.Integer({ description: 'Unix timestamp of last update.\n' })),
  },
  { ref: 'AllowlistIdentifier', additionalProperties: false },
)

export type AllowlistIdentifier = Static<typeof AllowlistIdentifierSchema>

export const BlocklistIdentifierSchema = Type.Object(
  {
    object: Type.Optional(
      Type.Literal('blocklist_identifier', {
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    ),
    id: Type.Optional(Type.String()),
    identifier: Type.Optional(
      Type.String({
        description: 'An email address, email domain, phone number or web3 wallet.\n',
      }),
    ),
    identifier_type: Type.Optional(
      Type.Union([
        Type.Literal('email_address'),
        Type.Literal('phone_number'),
        Type.Literal('web3_wallet'),
      ]),
    ),
    instance_id: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.Integer({ description: 'Unix timestamp of creation\n' })),
    updated_at: Type.Optional(Type.Integer({ description: 'Unix timestamp of last update.\n' })),
  },
  { ref: 'BlocklistIdentifier', additionalProperties: false },
)

export type BlocklistIdentifier = Static<typeof BlocklistIdentifierSchema>

export const BlocklistIdentifiersSchema = Type.Object(
  {
    data: Type.Array(BlocklistIdentifierSchema),
    total_count: Type.Integer({ description: 'Total number of blocklist identifiers\n' }),
  },
  { ref: 'BlocklistIdentifiers', additionalProperties: false },
)

export type BlocklistIdentifiers = Static<typeof BlocklistIdentifiersSchema>

export const ActorTokenSchema = Type.Object(
  {
    object: Type.Literal('actor_token'),
    id: Type.String(),
    status: Type.Union([
      Type.Literal('pending'),
      Type.Literal('accepted'),
      Type.Literal('revoked'),
    ]),
    user_id: Type.String(),
    actor: Type.Object({}),
    token: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
  },
  { ref: 'ActorToken', additionalProperties: false },
)

export type ActorToken = Static<typeof ActorTokenSchema>

export const CNameTargetSchema = Type.Object(
  {
    host: Type.String(),
    value: Type.String(),
    required: Type.Boolean({
      description:
        'Denotes whether this CNAME target is required to be set in order for the domain to be considered deployed.\n',
    }),
  },
  { ref: 'CNameTarget', additionalProperties: false },
)

export type CNameTarget = Static<typeof CNameTargetSchema>

export const DNSTargetSchema = Type.Object(
  {
    host: Type.String(),
    value: Type.String(),
    record_type: Type.Union([Type.Literal('CNAME'), Type.Literal('TXT')]),
    automation_disposition: Type.Optional(
      Type.Union([
        Type.Literal('already_satisfied'),
        Type.Literal('safe_to_create'),
        Type.Literal('manual_resolution_required'),
      ]),
    ),
    required: Type.Boolean({
      description:
        'Denotes whether this DNS target is required to be set in order for the domain to be considered deployed.\n',
    }),
  },
  { ref: 'DNSTarget', additionalProperties: false },
)

export type DNSTarget = Static<typeof DNSTargetSchema>

export const DomainSchema = Type.Object(
  {
    object: Type.Literal('domain'),
    id: Type.String(),
    name: Type.String(),
    is_satellite: Type.Boolean(),
    frontend_api_url: Type.String(),
    accounts_portal_url: Type.Optional(
      Type.Union([Type.String({ description: 'Null for satellite domains.\n' }), Type.Null()]),
    ),
    proxy_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    development_origin: Type.String(),
    cname_targets: Type.Optional(
      Type.Union([
        Type.Array(CNameTargetSchema, {
          description: 'Legacy CNAME-only DNS targets. Prefer `dns_targets` when present.',
        }),
        Type.Null(),
      ]),
    ),
    dns_targets: Type.Optional(
      Type.Union([
        Type.Array(DNSTargetSchema, {
          description:
            'The complete typed DNS contract. Consumers should use this field instead of merging it with `cname_targets`.\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Domain' },
)

export type Domain = Static<typeof DomainSchema>

export const DomainsSchema = Type.Object(
  {
    data: Type.Array(DomainSchema),
    total_count: Type.Integer({ description: 'Total number of domains\n' }),
  },
  { ref: 'Domains', additionalProperties: false },
)

export type Domains = Static<typeof DomainsSchema>

export const InstanceSchema = Type.Object(
  {
    object: Type.Literal('instance', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Type.String(),
    environment_type: Type.String({ examples: ['development'] }),
    allowed_origins: Type.Union([
      Type.Array(Type.String(), { examples: [['http://localhost:3000', 'https://some-domain']] }),
      Type.Null(),
    ]),
    allowed_subdomains: Type.Array(Type.String(), {
      description:
        "Subdomains of the instance's own domains that may originate requests, when the subdomain allowlist is enabled. Production instances only; always empty on a development instance.",
      examples: [['app.example.com', '*.preview.example.com']],
    }),
    subdomain_allowlist_enabled: Type.Boolean({
      description:
        "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only; always false on a development instance.",
    }),
    workspace_id: Type.Union([
      Type.String({
        description:
          "The ID of the Clerk workspace that owns the instance's application. It is null when the application has no owner.",
        examples: ['org_2abc123def456'],
      }),
      Type.Null(),
    ]),
    max_allowed_users: Type.Union([
      Type.Integer({
        description:
          "The maximum number of users the instance can hold. Creating a user fails with a `user_quota_exceeded` error once the instance's total user count, as returned by `GET /v1/users/count` without filters, reaches this value. It is null when the instance has no user limit.",
        examples: [100],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'Instance' },
)

export type Instance = Static<typeof InstanceSchema>

export const InstanceRestrictionsSchema = Type.Object(
  {
    object: Type.Literal('instance_restrictions', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    allowlist: Type.Boolean(),
    blocklist: Type.Boolean(),
    allowlist_blocklist_disabled_on_sign_in: Type.Boolean(),
    block_email_subaddresses: Type.Boolean(),
    block_disposable_email_domains: Type.Boolean(),
  },
  { ref: 'InstanceRestrictions' },
)

export type InstanceRestrictions = Static<typeof InstanceRestrictionsSchema>

export const InstanceProtectSchema = Type.Object(
  {
    object: Type.Literal('instance_protect'),
    rules_enabled: Type.Boolean({
      description:
        'Whether Protect rules are enforced on this instance. False does not mean the instance is outside Protect — by default it is still evaluated in shadow, where rules are scored and recorded but never block.',
    }),
    specter_enabled: Type.Boolean({
      description:
        'Whether Device Intelligence is enabled. Managed automatically or by Clerk support.',
      readOnly: true,
    }),
    checks_bypassed: Type.Boolean({
      description:
        'Whether the instance has opted out of the Protect prerequisite checks, asserting its setup already meets the requirements.',
    }),
    checks_verified: Type.Boolean({
      description:
        "Whether the Protect system has verified the instance's prerequisite checks. Protect rules are gated on checks being verified, bypassed or exempt.",
    }),
    checks_exempt: Type.Boolean({
      description:
        'Whether the instance was created into Protect and so was never subject to the prerequisite checks at all.',
    }),
  },
  { ref: 'InstanceProtect' },
)

export type InstanceProtect = Static<typeof InstanceProtectSchema>

export const InstanceCommunicationSchema = Type.Object(
  {
    object: Type.Literal('instance_communication'),
    blocked_country_codes: Type.Array(Type.String(), {
      description:
        "ISO 3166-1 alpha-2 country codes that are blocked for SMS delivery on this instance. Codes that aren't recognized are silently dropped.",
    }),
  },
  {
    ref: 'InstanceCommunication',
    description: 'Per-instance SMS communication settings, including the SMS country blocklist.',
  },
)

export type InstanceCommunication = Static<typeof InstanceCommunicationSchema>

export const OAuthApplicationSettingsSchema = Type.Object(
  {
    object: Type.Literal('oauth_application_settings', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    dynamic_oauth_client_registration: Type.Boolean({
      description:
        'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
    }),
    dynamic_client_allowed_scopes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
        }),
        Type.Null(),
      ]),
    ),
    default_scopes: Type.Union([
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Contains built-in keys and custom catalog keys. Null means Clerk-provided defaults. `advertised` does not affect eligibility. An empty input array is stored and returned as null.\n',
      }),
      Type.Null(),
    ]),
    oauth_jwt_access_tokens: Type.Boolean({
      description:
        'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
    }),
    aud_claim_enabled: Type.Boolean({
      description:
        'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
    }),
    aud_claim_refresh_backfill_enabled: Type.Boolean({
      description:
        'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
    }),
    pkce_required: Type.Boolean({
      description:
        'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
    }),
    revoke_oauth_grants_on_session_end: Type.Boolean({
      description:
        "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
    }),
    client_id_metadata_documents_advertised: Type.Boolean({
      description:
        'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
    }),
    client_id_metadata_documents_only_allow_pre_registered_clients: Type.Boolean({
      description:
        'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
    }),
    client_id_metadata_documents_block_implicitly_allowed_clients: Type.Boolean({
      description:
        'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
    }),
  },
  { ref: 'OAuthApplicationSettings' },
)

export type OAuthApplicationSettings = Static<typeof OAuthApplicationSettingsSchema>

export const OrganizationSettingsSchema = Type.Object(
  {
    object: Type.Literal('organization_settings', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    enabled: Type.Boolean(),
    max_allowed_memberships: Type.Integer(),
    max_allowed_roles: Type.Integer(),
    max_role_sets_allowed: Type.Optional(Type.Integer()),
    max_allowed_domains: Type.Integer(),
    max_allowed_permissions: Type.Optional(
      Type.Integer({
        description: 'max_allowed_permissions is now a no-op, as permissions are now unlimited',
        deprecated: true,
      }),
    ),
    creator_role: Type.String({
      description: 'The role key that a user will be assigned after creating an organization.',
    }),
    admin_delete_enabled: Type.Boolean({
      description:
        'The default for whether an admin can delete an organization with the Frontend API.',
    }),
    domains_enabled: Type.Boolean(),
    slug_disabled: Type.Optional(Type.Boolean()),
    domains_enrollment_modes: Type.Array(
      Type.Union([
        Type.Literal('manual_invitation'),
        Type.Literal('automatic_invitation'),
        Type.Literal('automatic_suggestion'),
      ]),
    ),
    domains_default_role: Type.String({
      description:
        'The role key that it will be used in order to create an organization invitation or suggestion.',
    }),
    initial_role_set_key: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The role set key that it will be used to create new organizations.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OrganizationSettings', additionalProperties: false },
)

export type OrganizationSettings = Static<typeof OrganizationSettingsSchema>

export const SvixURLSchema = Type.Object(
  { svix_url: Type.String() },
  { ref: 'SvixURL', additionalProperties: false },
)

export type SvixURL = Static<typeof SvixURLSchema>

export const JWTTemplateSchema = Type.Object(
  {
    object: Type.Literal('jwt_template'),
    id: Type.String(),
    name: Type.String(),
    claims: Type.Object({}),
    lifetime: Type.Integer(),
    allowed_clock_skew: Type.Integer(),
    custom_signing_key: Type.Boolean(),
    signing_algorithm: Type.String(),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
  },
  { ref: 'JWTTemplate', additionalProperties: false },
)

export type JWTTemplate = Static<typeof JWTTemplateSchema>

export const MachineWithoutScopedMachinesSchema = Type.Object(
  {
    object: Type.Literal('machine'),
    id: Type.String({ description: 'Unique identifier for the machine.' }),
    name: Type.String({ minLength: 1, maxLength: 255, description: 'The name of the machine.' }),
    instance_id: Type.String({ description: 'The ID of the instance this machine belongs to.' }),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.' }),
    default_token_ttl: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The default time-to-live (TTL) in seconds for tokens created by this machine.',
        default: 3600,
      }),
    ),
  },
  { ref: 'MachineWithoutScopedMachines' },
)

export type MachineWithoutScopedMachines = Static<typeof MachineWithoutScopedMachinesSchema>

export const MachineSchema = Type.Intersect(
  [
    MachineWithoutScopedMachinesSchema,
    Type.Object({
      scoped_machines: Type.Array(MachineWithoutScopedMachinesSchema, {
        description: 'Array of machines this machine has access to.',
      }),
    }),
  ],
  { ref: 'Machine' },
)

export type Machine = Static<typeof MachineSchema>

export const MachineScopeSchema = Type.Object(
  {
    object: Type.Literal('machine_scope'),
    from_machine_id: Type.String({
      description: 'The ID of the machine that has access to the target machine.',
    }),
    to_machine_id: Type.String({ description: 'The ID of the machine that is being accessed.' }),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.' }),
  },
  { ref: 'MachineScope' },
)

export type MachineScope = Static<typeof MachineScopeSchema>

export const OrganizationsSchema = Type.Object(
  {
    data: Type.Array(OrganizationSchema),
    total_count: Type.Integer({ description: 'Total number of organizations\n' }),
  },
  { ref: 'Organizations', additionalProperties: false },
)

export type Organizations = Static<typeof OrganizationsSchema>

export const ReassignmentMappingsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'ReassignmentMappings',
  description: 'Mappings from source role keys to destination role keys for role reassignment',
})

export type ReassignmentMappings = Static<typeof ReassignmentMappingsSchema>

export const OrganizationWithLogoSchema = Type.Intersect(
  [
    OrganizationSchema,
    Type.Object({
      logo_url: Type.Optional(Type.String({ deprecated: true })),
      image_url: Type.String(),
      has_image: Type.Boolean(),
    }),
  ],
  { ref: 'OrganizationWithLogo' },
)

export type OrganizationWithLogo = Static<typeof OrganizationWithLogoSchema>

export const OrganizationInvitationSchema = Type.Object(
  {
    object: Type.Literal('organization_invitation', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: Type.String(),
    email_address: Type.String(),
    role: Type.String(),
    role_name: Type.String(),
    organization_id: Type.Optional(Type.String()),
    inviter_id: Type.Union([Type.String(), Type.Null()]),
    public_inviter_data: OrganizationInvitationPublicUserDataSchema,
    status: Type.Optional(Type.String()),
    public_metadata: Type.Any(),
    private_metadata: Type.Optional(Type.Any()),
    url: Type.Union([Type.String(), Type.Null()]),
    expires_at: Type.Union([
      Type.Integer({ description: 'Unix timestamp of expiration.' }),
      Type.Null(),
    ]),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.' }),
  },
  {
    ref: 'OrganizationInvitation',
    additionalProperties: false,
    description: 'An organization invitation',
  },
)

export type OrganizationInvitation = Static<typeof OrganizationInvitationSchema>

export const OrganizationInvitationsSchema = Type.Object(
  {
    data: Type.Array(OrganizationInvitationSchema),
    total_count: Type.Integer({ description: 'Total number of organization invitations\n' }),
  },
  { ref: 'OrganizationInvitations', additionalProperties: false },
)

export type OrganizationInvitations = Static<typeof OrganizationInvitationsSchema>

export const PermissionSchema = Type.Object(
  {
    object: Type.Literal('permission'),
    id: Type.String(),
    name: Type.String(),
    key: Type.String(),
    description: Type.String(),
    type: Type.String(),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
  },
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const RoleSchema = Type.Object(
  {
    object: Type.Literal('role'),
    id: Type.String(),
    name: Type.String(),
    key: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    is_creator_eligible: Type.Boolean({
      description: 'Whether this role is eligible to be an organization creator role',
    }),
    permissions: Type.Array(PermissionSchema),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
  },
  { ref: 'Role', additionalProperties: false },
)

export type Role = Static<typeof RoleSchema>

export const RolesSchema = Type.Object(
  {
    data: Type.Array(RoleSchema),
    total_count: Type.Integer({ description: 'Total number of roles\n' }),
  },
  { ref: 'Roles', additionalProperties: false },
)

export type Roles = Static<typeof RolesSchema>

export const OrganizationDomainVerificationSchema = Type.Object(
  {
    status: Type.String({
      description:
        'Status of the verification. It can be `unverified`, `verified`, `failed`, or `expired`.',
    }),
    strategy: Type.String({ description: 'Name of the strategy used to verify the domain' }),
    attempts: Type.Union([
      Type.Integer({ description: 'How many attempts have been made to verify the domain' }),
      Type.Null(),
    ]),
    expire_at: Type.Union([
      Type.Integer({ description: 'Unix timestamp of when the verification will expire' }),
      Type.Null(),
    ]),
    verified_at: Type.Union([
      Type.Integer({
        description:
          'Unix timestamp of when ownership was verified. Only populated on `ownership_verification`; null on `affiliation_verification`.\n',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'OrganizationDomainVerification',
    description: 'The verification object from an organization domain',
  },
)

export type OrganizationDomainVerification = Static<typeof OrganizationDomainVerificationSchema>

export const OrganizationDomainSchema = Type.Object(
  {
    object: Type.Literal('organization_domain', {
      description:
        "String representing the object's type. Objects of the same type share the same value. Always `organization_domain`\n",
    }),
    id: Type.String({ description: 'Unique identifier for the organization domain' }),
    organization_id: Type.String({ description: 'Unique identifier for the organization' }),
    name: Type.String({ description: 'Name of the organization domain' }),
    enrollment_mode: Type.Union(
      [
        Type.Literal('manual_invitation'),
        Type.Literal('automatic_invitation'),
        Type.Literal('automatic_suggestion'),
        Type.Literal('enterprise_sso'),
      ],
      { description: 'Mode of enrollment for the domain' },
    ),
    affiliation_email_address: Type.Union([
      Type.String({ description: 'Affiliation email address for the domain, if available.' }),
      Type.Null(),
    ]),
    affiliation_verification: Type.Union([OrganizationDomainVerificationSchema, Type.Null()]),
    ownership_verification: Type.Union([OrganizationDomainVerificationSchema, Type.Null()]),
    verification: Type.Union([OrganizationDomainVerificationSchema, Type.Null()]),
    total_pending_invitations: Type.Integer({
      description: 'Total number of pending invitations associated with this domain',
    }),
    total_pending_suggestions: Type.Integer({
      description: 'Total number of pending suggestions associated with this domain',
    }),
    public_organization_data: Type.Optional(
      Type.Union([OrganizationInvitationPublicOrganizationDataSchema, Type.Null()]),
    ),
    created_at: Type.Integer({ description: 'Unix timestamp when the domain was created' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of the last update to the domain' }),
  },
  { ref: 'OrganizationDomain', description: 'An organization domain' },
)

export type OrganizationDomain = Static<typeof OrganizationDomainSchema>

export const OrganizationDomainsSchema = Type.Object(
  {
    data: Type.Array(OrganizationDomainSchema),
    total_count: Type.Integer({ description: 'Total number of organization domains\n' }),
  },
  { ref: 'OrganizationDomains', additionalProperties: false },
)

export type OrganizationDomains = Static<typeof OrganizationDomainsSchema>

export const ProxyCheckSchema = Type.Object(
  {
    object: Type.Literal('proxy_check'),
    id: Type.String(),
    domain_id: Type.String(),
    last_run_at: Type.Union([
      Type.Integer({ description: 'Unix timestamp of last run.\n' }),
      Type.Null(),
    ]),
    proxy_url: Type.String(),
    successful: Type.Boolean(),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
  },
  { ref: 'ProxyCheck', additionalProperties: false },
)

export type ProxyCheck = Static<typeof ProxyCheckSchema>

export const RedirectURLSchema = Type.Object(
  {
    object: Type.Literal('redirect_url'),
    id: Type.String(),
    url: Type.String(),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
  },
  { ref: 'RedirectURL', additionalProperties: false },
)

export type RedirectURL = Static<typeof RedirectURLSchema>

export const SignInTokenSchema = Type.Object(
  {
    object: Type.Literal('sign_in_token'),
    id: Type.String(),
    status: Type.Union([
      Type.Literal('pending'),
      Type.Literal('accepted'),
      Type.Literal('revoked'),
    ]),
    user_id: Type.String(),
    token: Type.Optional(Type.String()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
  },
  { ref: 'SignInToken', additionalProperties: false },
)

export type SignInToken = Static<typeof SignInTokenSchema>

export const SignUpVerificationSchema = Type.Union([
  Type.Object(
    {
      next_action: Type.Optional(
        Type.Union([
          Type.Literal('needs_prepare'),
          Type.Literal('needs_attempt'),
          Type.Literal(''),
        ]),
      ),
      supported_strategies: Type.Optional(Type.Array(Type.String())),
    },
    { ref: 'SignUpVerification' },
  ),
  Type.Null(),
])

export type SignUpVerification = Static<typeof SignUpVerificationSchema>

export const SignUpVerificationsSchema = Type.Object(
  {
    email_address: SignUpVerificationSchema,
    phone_number: SignUpVerificationSchema,
    web3_wallet: SignUpVerificationSchema,
    external_account: Type.Union([Type.Object({}), Type.Null()]),
  },
  { ref: 'SignUpVerifications', additionalProperties: false },
)

export type SignUpVerifications = Static<typeof SignUpVerificationsSchema>

export const SignUpSchema = Type.Object(
  {
    object: Type.Literal('sign_up_attempt'),
    id: Type.String(),
    status: Type.Union([
      Type.Literal('missing_requirements'),
      Type.Literal('complete'),
      Type.Literal('abandoned'),
    ]),
    required_fields: Type.Array(Type.String()),
    optional_fields: Type.Array(Type.String()),
    missing_fields: Type.Array(Type.String()),
    unverified_fields: Type.Array(Type.String()),
    verifications: SignUpVerificationsSchema,
    username: Type.Union([Type.String(), Type.Null()]),
    email_address: Type.Union([Type.String(), Type.Null()]),
    phone_number: Type.Union([Type.String(), Type.Null()]),
    web3_wallet: Type.Union([Type.String(), Type.Null()]),
    password_enabled: Type.Boolean(),
    first_name: Type.Union([Type.String(), Type.Null()]),
    last_name: Type.Union([Type.String(), Type.Null()]),
    unsafe_metadata: Type.Optional(Type.Any()),
    public_metadata: Type.Optional(Type.Any()),
    custom_action: Type.Boolean(),
    external_id: Type.Union([Type.String(), Type.Null()]),
    created_session_id: Type.Union([Type.String(), Type.Null()]),
    created_user_id: Type.Union([Type.String(), Type.Null()]),
    abandon_at: Type.Integer({
      description: 'Unix timestamp at which the user abandoned the sign up attempt.\n',
      examples: [1700690400000],
    }),
    legal_accepted_at: Type.Union([
      Type.Integer({
        description: 'Unix timestamp at which the user accepted the legal requirements.\n',
        examples: [1700690400000],
      }),
      Type.Null(),
    ]),
    timezone: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The IANA timezone associated with the sign-up attempt.',
          examples: ['America/New_York'],
        }),
        Type.Null(),
      ]),
    ),
    locale: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The user locale preference for the sign-up specified as a BCP-47 language tag.',
          examples: ['en-US'],
        }),
        Type.Null(),
      ]),
    ),
    external_account: Type.Optional(Type.Object({}, { deprecated: true })),
  },
  { ref: 'SignUp', additionalProperties: false },
)

export type SignUp = Static<typeof SignUpSchema>

export const OAuthApplicationClientIDMetadataDocumentDetailsSchema = Type.Object(
  {
    pre_registered: Type.Boolean({
      description:
        "True when the client was pre-registered through the Dashboard or the Backend API. False when Clerk provisioned it on the client's first OAuth flow.\n",
    }),
    status: Type.Union(
      [
        Type.Literal('explicitly_allowed'),
        Type.Literal('implicitly_allowed'),
        Type.Literal('blocked'),
      ],
      {
        description:
          'Whether the instance currently admits the client. Pre-registered clients are `explicitly_allowed`. Other clients are `blocked` when the instance blocks implicitly allowed clients, and `implicitly_allowed` otherwise.\n',
      },
    ),
    metadata_status: Type.Union(
      [Type.Literal('ok'), Type.Literal('error'), Type.Literal('metadata_unavailable')],
      {
        description:
          'The outcome of the last metadata document fetch, or `metadata_unavailable` when no fetched document backs the client.\n',
      },
    ),
    metadata_fetched_at: Type.Union([
      Type.Integer({
        description:
          'Unix timestamp in milliseconds of the last successful metadata document fetch.\n',
      }),
      Type.Null(),
    ]),
    metadata_error: Type.Union([
      Type.String({
        description:
          'Why the last metadata document fetch failed, when `metadata_status` is `error`.\n',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'OAuthApplicationClientIDMetadataDocumentDetails',
    description:
      'The admission and metadata state of a client identified by a Client ID Metadata Document. Null unless `client_id_metadata_document` is true.\n',
  },
)

export type OAuthApplicationClientIDMetadataDocumentDetails = Static<
  typeof OAuthApplicationClientIDMetadataDocumentDetailsSchema
>

export const OAuthApplicationSchema = Type.Object(
  {
    object: Type.Literal('oauth_application'),
    id: Type.String(),
    instance_id: Type.String(),
    name: Type.String(),
    client_id: Type.String(),
    client_uri: Type.Union([Type.String(), Type.Null()]),
    client_image_url: Type.Union([
      Type.String({
        description:
          "The URL of the application's logo. For a client identified by a Client ID Metadata Document, this is the copy of the document's `logo_uri` that Clerk imports and hosts. Clerk starts the import when the client is registered or first starts an OAuth flow, and this is null until the import finishes.\n",
      }),
      Type.Null(),
    ]),
    dynamically_registered: Type.Boolean(),
    client_id_metadata_document: Type.Boolean({
      description:
        "True when `client_id` is the HTTPS URL of the client's Client ID Metadata Document (CIMD) rather than an identifier Clerk generated. The metadata document defines the client's redirect URIs. Clerk always makes these clients public, with PKCE and the consent screen required.\n",
    }),
    client_id_metadata_document_details: Type.Union([
      OAuthApplicationClientIDMetadataDocumentDetailsSchema,
      Type.Null(),
    ]),
    consent_screen_enabled: Type.Boolean(),
    pkce_required: Type.Boolean(),
    audience_uri: Type.Union([
      Type.String({
        description:
          'The active application audience URI, whose registry identity is permanently reserved to this application.',
      }),
      Type.Null(),
    ]),
    token_exchange_enabled: Type.Boolean({
      description:
        'Whether this confidential application accepts token exchanges from its active audience.',
    }),
    device_authorization_grant_enabled: Type.Boolean(),
    public: Type.Boolean(),
    scopes: Type.String({
      description:
        'The complete scope ceiling for the OAuth application, as a space-delimited list of built-in and assigned custom scope keys.\n',
    }),
    redirect_uris: Type.Array(Type.String()),
    callback_url: Type.String({
      description: 'Deprecated: Use redirect_uris instead.\n',
      deprecated: true,
    }),
    authorize_url: Type.String(),
    token_fetch_url: Type.String(),
    user_info_url: Type.String(),
    discovery_url: Type.String(),
    token_introspection_url: Type.String(),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
  },
  { ref: 'OAuthApplication' },
)

export type OAuthApplication = Static<typeof OAuthApplicationSchema>

export const OAuthApplicationsSchema = Type.Object(
  {
    data: Type.Array(OAuthApplicationSchema),
    total_count: Type.Integer({ description: 'Total number of OAuth applications\n' }),
  },
  { ref: 'OAuthApplications', additionalProperties: false },
)

export type OAuthApplications = Static<typeof OAuthApplicationsSchema>

export const OAuthApplicationWithSecretSchema = Type.Intersect(
  [
    OAuthApplicationSchema,
    Type.Object({
      client_secret: Type.Optional(Type.String({ description: 'Empty if public client.\n' })),
    }),
  ],
  { ref: 'OAuthApplicationWithSecret' },
)

export type OAuthApplicationWithSecret = Static<typeof OAuthApplicationWithSecretSchema>

export const SAMLConnectionAttributeMappingSchema = Type.Object(
  {
    user_id: Type.String(),
    email_address: Type.String(),
    first_name: Type.String(),
    last_name: Type.String(),
  },
  { ref: 'SAMLConnectionAttributeMapping', additionalProperties: false },
)

export type SAMLConnectionAttributeMapping = Static<typeof SAMLConnectionAttributeMappingSchema>

export const SAMLConnectionLoginHintSchema = Type.Object(
  {
    mode: Type.Union(
      [Type.Literal('email_address'), Type.Literal('custom_attribute'), Type.Literal('off')],
      { description: 'Controls the login_hint sent to the IdP on SSO sign-in' },
    ),
    source: Type.Optional(
      Type.String({
        description:
          'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
      }),
    ),
  },
  {
    ref: 'SAMLConnectionLoginHint',
    additionalProperties: false,
    description: 'Configuration for the login_hint sent to the IdP on SSO sign-in',
  },
)

export type SAMLConnectionLoginHint = Static<typeof SAMLConnectionLoginHintSchema>

export const SAMLConnectionSchema = Type.Union([Type.Any(), Type.Any()], { ref: 'SAMLConnection' })

export type SAMLConnection = Static<typeof SAMLConnectionSchema>

export const SAMLConnectionsSchema = Type.Object(
  {
    data: Type.Array(SAMLConnectionSchema),
    total_count: Type.Integer({ description: 'Total number of SAML Connections\n' }),
  },
  { ref: 'SAMLConnections', additionalProperties: false },
)

export type SAMLConnections = Static<typeof SAMLConnectionsSchema>

export const EnterpriseConnectionSchema = Type.Object(
  {
    object: Type.Literal('enterprise_connection'),
    id: Type.String({ description: 'The enterprise connection ID' }),
    name: Type.String({ description: 'The display name of the connection' }),
    provider: Type.String(),
    logo_public_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    active: Type.Boolean({ description: 'Whether the enterprise connection is active' }),
    domains: Type.Array(Type.String(), {
      description: 'Domains associated with the enterprise connection',
    }),
    organization_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Organization ID when the connection is linked to an organization',
        }),
        Type.Null(),
      ]),
    ),
    sync_user_attributes: Type.Optional(
      Type.Boolean({
        description: "Controls whether to update the user's attributes on each sign-in",
      }),
    ),
    disable_additional_identifications: Type.Optional(
      Type.Boolean({
        description:
          'When true, users cannot add additional identifications when using this connection',
      }),
    ),
    allow_organization_account_linking: Type.Optional(
      Type.Boolean({
        description: 'Whether this connection supports account linking via organization membership',
      }),
    ),
    custom_attributes: Type.Optional(
      Type.Array(
        Type.Object(
          {
            name: Type.String({ description: 'Display name for the custom attribute' }),
            key: Type.String({
              description:
                "Key used to store the attribute in the user's public/private/unsafe metadata",
            }),
            sso_path: Type.Optional(
              Type.String({
                description:
                  'Path to extract the attribute value from SSO claims (SAML assertions or OIDC claims)',
              }),
            ),
            scim_path: Type.Optional(
              Type.String({
                description: 'GJSON path to extract the attribute value from SCIM user resources',
              }),
            ),
            directory_path: Type.Optional(
              Type.String({
                description:
                  'GJSON path to extract the attribute value from directory sync user resources. Same value as `scim_path`.',
              }),
            ),
            multi_valued: Type.Optional(
              Type.Boolean({
                description:
                  'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        {
          description:
            "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning",
        },
      ),
    ),
    saml_connection: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.Optional(Type.String({ description: 'SAML connection ID' })),
            name: Type.Optional(Type.String({ description: 'SAML connection display name' })),
            idp_entity_id: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'IdP entity ID (optional, when connection details are loaded)',
                }),
                Type.Null(),
              ]),
            ),
            idp_sso_url: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'IdP SSO URL (optional, when connection details are loaded)',
                }),
                Type.Null(),
              ]),
            ),
            idp_certificate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Primary IdP X.509 signing certificate (optional, when connection details are loaded)',
                }),
                Type.Null(),
              ]),
            ),
            idp_certificate_issued_at: Type.Optional(
              Type.Union([
                Type.Integer({
                  description:
                    "Unix timestamp (milliseconds) of the primary certificate's X.509 NotBefore",
                }),
                Type.Null(),
              ]),
            ),
            idp_certificate_expires_at: Type.Optional(
              Type.Union([
                Type.Integer({
                  description:
                    "Unix timestamp (milliseconds) of the primary certificate's X.509 NotAfter",
                }),
                Type.Null(),
              ]),
            ),
            idp_certificates: Type.Optional(
              Type.Array(
                Type.Object({
                  certificate: Type.String({
                    description: 'The X.509 certificate, base64 DER without PEM armor',
                  }),
                  issued_at: Type.Union([
                    Type.Integer({
                      description: 'Unix timestamp (milliseconds) of the X.509 NotBefore',
                    }),
                    Type.Null(),
                  ]),
                  expires_at: Type.Union([
                    Type.Integer({
                      description: 'Unix timestamp (milliseconds) of the X.509 NotAfter',
                    }),
                    Type.Null(),
                  ]),
                }),
                {
                  description:
                    'Every IdP signing certificate the connection trusts, primary first. A SAML response verifies against any of them.\n',
                },
              ),
            ),
            idp_metadata_url: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'IdP metadata URL (optional, when connection details are loaded)',
                }),
                Type.Null(),
              ]),
            ),
            acs_url: Type.Optional(
              Type.Union([
                Type.String({ description: 'Assertion Consumer Service URL' }),
                Type.Null(),
              ]),
            ),
            sp_entity_id: Type.Optional(
              Type.Union([Type.String({ description: 'Service Provider entity ID' }), Type.Null()]),
            ),
            sp_metadata_url: Type.Optional(
              Type.Union([
                Type.String({ description: 'Service Provider metadata URL' }),
                Type.Null(),
              ]),
            ),
            active: Type.Optional(
              Type.Boolean({ description: 'Whether the SAML connection is active' }),
            ),
            allow_idp_initiated: Type.Optional(
              Type.Boolean({ description: 'Whether IdP-initiated SSO is allowed' }),
            ),
            allow_subdomains: Type.Optional(
              Type.Boolean({ description: 'Whether subdomains are allowed for domain matching' }),
            ),
            force_authn: Type.Optional(
              Type.Boolean({ description: 'Whether to force re-authentication' }),
            ),
            login_hint: Type.Optional(
              Type.Object(
                {
                  mode: Type.Union(
                    [
                      Type.Literal('email_address'),
                      Type.Literal('custom_attribute'),
                      Type.Literal('off'),
                    ],
                    { description: 'Controls the login_hint sent to the IdP on SSO sign-in' },
                  ),
                  source: Type.Optional(
                    Type.String({
                      description:
                        'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                    }),
                  ),
                },
                { description: 'Configuration for the login_hint sent to the IdP on SSO sign-in' },
              ),
            ),
          },
          { description: 'Present when the enterprise connection uses SAML' },
        ),
        Type.Null(),
      ]),
    ),
    oauth_config: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.Optional(Type.String({ description: 'OAuth config ID' })),
            name: Type.Optional(Type.String({ description: 'Custom OIDC provider display name' })),
            provider_key: Type.Optional(
              Type.String({
                description: 'OAuth provider key (e.g. oidc_custom, oidc_ghe_*, oidc_gitlab_ent_*)',
              }),
            ),
            client_id: Type.Optional(
              Type.Union([Type.String({ description: 'OAuth client ID' }), Type.Null()]),
            ),
            discovery_url: Type.Optional(
              Type.Union([Type.String({ description: 'OIDC discovery URL' }), Type.Null()]),
            ),
            auth_url: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'OAuth authorization endpoint URL (present when configured or resolved from discovery)',
                }),
                Type.Null(),
              ]),
            ),
            token_url: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'OAuth token endpoint URL (present when configured or resolved from discovery)',
                }),
                Type.Null(),
              ]),
            ),
            user_info_url: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'OIDC userinfo endpoint URL (present when configured or resolved from discovery)',
                }),
                Type.Null(),
              ]),
            ),
            requires_pkce: Type.Optional(
              Type.Boolean({ description: 'Whether PKCE is required for this OAuth client' }),
            ),
            logo_public_url: Type.Optional(
              Type.Union([Type.String({ description: 'Logo URL for the provider' }), Type.Null()]),
            ),
            created_at: Type.Optional(
              Type.Integer({
                description: 'Unix timestamp in milliseconds when the config was created',
              }),
            ),
            updated_at: Type.Optional(
              Type.Integer({
                description: 'Unix timestamp in milliseconds when the config was last updated',
              }),
            ),
          },
          { description: 'Present when the enterprise connection uses OIDC or EASIE' },
        ),
        Type.Null(),
      ]),
    ),
    created_at: Type.Integer({
      description: 'Unix timestamp in milliseconds when the connection was created',
    }),
    updated_at: Type.Integer({
      description: 'Unix timestamp in milliseconds when the connection was last updated',
    }),
  },
  { ref: 'EnterpriseConnection' },
)

export type EnterpriseConnection = Static<typeof EnterpriseConnectionSchema>

export const EnterpriseConnectionsSchema = Type.Object(
  {
    data: Type.Array(EnterpriseConnectionSchema),
    total_count: Type.Integer({ description: 'Total number of enterprise connections' }),
  },
  { ref: 'EnterpriseConnections', additionalProperties: false },
)

export type EnterpriseConnections = Static<typeof EnterpriseConnectionsSchema>

export const EnterpriseConnectionTestRunSchema = Type.Object(
  {
    id: Type.String({ description: 'The test run ID' }),
    status: Type.Union([Type.Literal('pending'), Type.Literal('success'), Type.Literal('failed')], {
      description: 'The status of the test run',
    }),
    connection_type: Type.Union([Type.Literal('saml'), Type.Literal('oauth')], {
      description: 'The type of enterprise connection the test run was performed against',
    }),
    parsed_user_info: Type.Optional(
      Type.Union([
        Type.Object(
          {
            email_address: Type.Optional(Type.String()),
            first_name: Type.Optional(Type.String()),
            last_name: Type.Optional(Type.String()),
            user_id: Type.Optional(Type.String()),
          },
          {
            additionalProperties: false,
            description: 'The user information parsed from the IdP response',
          },
        ),
        Type.Null(),
      ]),
    ),
    logs: Type.Optional(
      Type.Array(
        Type.Object(
          {
            level: Type.String(),
            code: Type.Optional(Type.String()),
            short_message: Type.Optional(Type.String()),
            message: Type.String(),
          },
          { additionalProperties: false },
        ),
        { description: 'Log entries captured during the test run' },
      ),
    ),
    saml: Type.Optional(
      Type.Union([
        Type.Object(
          {
            saml_request: Type.Optional(Type.String()),
            saml_response: Type.Optional(Type.String()),
            relay_state: Type.Optional(Type.String()),
          },
          {
            additionalProperties: false,
            description: 'SAML-specific metadata, present for SAML connections',
          },
        ),
        Type.Null(),
      ]),
    ),
    oauth: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id_token: Type.Optional(Type.String()),
            access_token: Type.Optional(Type.String()),
            user_info: Type.Optional(Type.String()),
          },
          {
            additionalProperties: false,
            description: 'OAuth-specific metadata, present for OIDC connections',
          },
        ),
        Type.Null(),
      ]),
    ),
    created_at: Type.Integer({
      description: 'Unix timestamp in milliseconds when the test run was created',
    }),
  },
  { ref: 'EnterpriseConnectionTestRun', additionalProperties: false },
)

export type EnterpriseConnectionTestRun = Static<typeof EnterpriseConnectionTestRunSchema>

export const EnterpriseConnectionTestRunsSchema = Type.Object(
  {
    data: Type.Array(EnterpriseConnectionTestRunSchema),
    total_count: Type.Integer({ description: 'Total number of test runs' }),
  },
  { ref: 'EnterpriseConnectionTestRuns', additionalProperties: false },
)

export type EnterpriseConnectionTestRuns = Static<typeof EnterpriseConnectionTestRunsSchema>

export const EnterpriseConnectionTestRunResponseSchema = Type.Object(
  {
    url: Type.String({
      description: 'A short-lived URL that can be used to initiate the test run flow',
    }),
  },
  { ref: 'EnterpriseConnectionTestRunResponse', additionalProperties: false },
)

export type EnterpriseConnectionTestRunResponse = Static<
  typeof EnterpriseConnectionTestRunResponseSchema
>

export const TestingTokenSchema = Type.Object(
  {
    object: Type.Literal('testing_token'),
    token: Type.String({
      description:
        'The actual token. This value is meant to be passed in the `__clerk_testing_token` query parameter with requests to the Frontend API.',
      examples: ['1713877200-c_2J2MvPu9PnXcuhbPZNao0LOXqK9A7YrnBn0HmIWxy'],
    }),
    expires_at: Type.Integer({
      description: "Unix timestamp of the token's expiration time.\n",
      examples: [1713880800],
    }),
  },
  { ref: 'TestingToken' },
)

export type TestingToken = Static<typeof TestingTokenSchema>

export const WaitlistEntrySchema = Type.Object(
  {
    object: Type.Literal('waitlist_entry'),
    id: Type.String(),
    email_address: Type.String({ format: 'email' }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('invited'),
        Type.Literal('rejected'),
        Type.Literal('completed'),
      ],
      { examples: ['pending'] },
    ),
    is_locked: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the waitlist entry is locked. Locked entries are being processed in a batch action and are unavailable for other actions.\n',
      }),
    ),
    created_at: Type.Integer({ description: 'Unix timestamp of creation.\n' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last update.\n' }),
    invitation: Type.Optional(Type.Union([InvitationSchema, Type.Null()])),
  },
  { ref: 'WaitlistEntry', additionalProperties: false },
)

export type WaitlistEntry = Static<typeof WaitlistEntrySchema>

export const PaginatedCommercePlanResponseSchema = Type.Object(
  {
    data: Type.Array(CommercePlanSchema, { description: 'Array of commerce plans.' }),
    total_count: Type.Integer({ description: 'Total number of commerce plans.' }),
  },
  { ref: 'PaginatedCommercePlanResponse', additionalProperties: false },
)

export type PaginatedCommercePlanResponse = Static<typeof PaginatedCommercePlanResponseSchema>

export const PaginatedCommerceSubscriptionItemResponseSchema = Type.Object(
  {
    data: Type.Array(CommerceSubscriptionItemSchema, {
      description: 'Array of commerce subscription items.',
    }),
    total_count: Type.Integer({ description: 'Total number of commerce subscription items.' }),
  },
  { ref: 'PaginatedCommerceSubscriptionItemResponse', additionalProperties: false },
)

export type PaginatedCommerceSubscriptionItemResponse = Static<
  typeof PaginatedCommerceSubscriptionItemResponseSchema
>

export const ExtendFreeTrialRequestSchema = Type.Object(
  {
    extend_to: Type.String({
      format: 'date-time',
      description:
        'RFC3339 timestamp to extend the free trial to.\nMust be in the future and not more than 365 days from now.',
      examples: ['2026-01-08T00:00:00Z'],
    }),
  },
  { ref: 'ExtendFreeTrialRequest', additionalProperties: false },
)

export type ExtendFreeTrialRequest = Static<typeof ExtendFreeTrialRequestSchema>

export const PriceTransitionRequestSchema = Type.Object(
  {
    from_price_id: Type.String({ description: 'The current price ID of the subscription item.' }),
    to_price_id: Type.String({ description: 'The target price ID to transition to.' }),
  },
  { ref: 'PriceTransitionRequest', additionalProperties: false },
)

export type PriceTransitionRequest = Static<typeof PriceTransitionRequestSchema>

export const BillingPriceResponseSchema = Type.Object(
  {
    object: Type.Literal('commerce_price', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Type.String({ description: 'Unique identifier for the price.' }),
    plan_id: Type.String({ description: 'Unique identifier for the associated plan.' }),
    instance_id: Type.String({ description: 'Unique identifier for the instance.' }),
    currency: Type.String({ description: 'The currency code (e.g., "USD").' }),
    currency_symbol: Type.String({ description: 'The currency symbol (e.g., "$").' }),
    amount: Type.Integer({ description: 'The amount in cents for the price.' }),
    annual_monthly_amount: Type.Integer({
      description: 'The monthly amount in cents when billed annually.',
    }),
    fee: Type.Union([CommerceMoneyResponseSchema, Type.Null()]),
    annual_monthly_fee: Type.Union([CommerceMoneyResponseSchema, Type.Null()]),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'The description of the price.' }), Type.Null()]),
    ),
    is_default: Type.Boolean({
      description: 'Whether this price is the default price for its plan.',
    }),
    created_at: Type.Integer({ description: 'Unix timestamp (milliseconds) of creation.' }),
    supported_billing_periods: Type.Union(
      [Type.Literal('month'), Type.Literal('annual'), Type.Literal('both')],
      { description: 'Which billing periods this price supports.' },
    ),
  },
  { ref: 'BillingPriceResponse', additionalProperties: false },
)

export type BillingPriceResponse = Static<typeof BillingPriceResponseSchema>

export const CommercePriceTransitionDetailsSchema = Type.Object(
  {
    previous_plan: CommercePlanSchema,
    previous_price: BillingPriceResponseSchema,
    effective_at: Type.Integer({
      description: 'Unix timestamp (milliseconds) when the new price takes effect.',
    }),
    effective_mode: Type.Union([Type.Literal('immediate'), Type.Literal('end_of_period')], {
      description: 'When the new price takes effect.',
    }),
    next_billing_date: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Unix timestamp (milliseconds) for the next billing date.' }),
        Type.Null(),
      ]),
    ),
    charged_immediately: Type.Boolean({ description: 'Whether an immediate charge was made.' }),
    immediate_charge: Type.Optional(Type.Union([CommerceMoneyResponseSchema, Type.Null()])),
    previous_subscription_item_status: Type.Union(
      [Type.Literal('canceled'), Type.Literal('ended'), Type.Literal('abandoned')],
      { description: 'The status of the previous subscription item after transition.' },
    ),
    previous_subscription_item_id: Type.String({
      description: 'The ID of the previous subscription item.',
    }),
  },
  { ref: 'CommercePriceTransitionDetails', additionalProperties: false },
)

export type CommercePriceTransitionDetails = Static<typeof CommercePriceTransitionDetailsSchema>

export const CommercePriceTransitionResponseSchema = Type.Object(
  {
    object: Type.Literal('commerce_price_transition', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    subscription_item: CommerceSubscriptionItemSchema,
    transition: CommercePriceTransitionDetailsSchema,
  },
  { ref: 'CommercePriceTransitionResponse', additionalProperties: false },
)

export type CommercePriceTransitionResponse = Static<typeof CommercePriceTransitionResponseSchema>

export const ApplyCommerceDiscountRequestSchema = Type.Object(
  {
    discount_id: Type.String({
      description: 'The ID of the discount to apply to the subscription item.',
    }),
  },
  { ref: 'ApplyCommerceDiscountRequest', additionalProperties: false },
)

export type ApplyCommerceDiscountRequest = Static<typeof ApplyCommerceDiscountRequestSchema>

export const CommerceDiscountRedemptionResponseSchema = Type.Object(
  {
    object: Type.Literal('commerce_discount_redemption', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: Type.String({ description: 'Unique identifier for the discount redemption.' }),
    subscription_item_id: Type.String({
      description: 'Unique identifier for the subscription item the discount was applied to.',
    }),
    discount_id: Type.String({
      description: 'Unique identifier for the discount that was applied.',
    }),
    name: Type.Optional(Type.String({ description: 'The display name of the discount.' })),
    source: Type.Union(
      [Type.Literal('promotion'), Type.Literal('manual'), Type.Literal('promo_code')],
      { description: 'How the discount was applied to the subscription item.' },
    ),
    promo_code: Type.Optional(
      Type.String({ description: 'The promo code used to redeem the discount, when applicable.' }),
    ),
    effect: Type.Optional(
      Type.Union([Type.Literal('percentage'), Type.Literal('fixed_amount')], {
        description: 'The snapshotted discount effect.',
      }),
    ),
    percent_off: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Percent off when the effect is percentage.' }),
        Type.Null(),
      ]),
    ),
    amount_off: Type.Optional(Type.Union([CommerceMoneyResponseSchema, Type.Null()])),
    amount: Type.Optional(Type.Union([CommerceMoneyResponseSchema, Type.Null()])),
    cycles_remaining: Type.Union([
      Type.Integer({
        description:
          'Remaining billing cycles the discount applies to. Null means the discount lasts forever.',
      }),
      Type.Null(),
    ]),
    cycles_applied: Type.Integer({
      description: 'Number of billing cycles the discount has already been applied to.',
    }),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('exhausted'), Type.Literal('removed')], {
        description: 'Current status of the discount redemption.',
      }),
    ),
    redeemed_at: Type.Integer({
      description: 'Unix timestamp (in milliseconds) when the discount was redeemed.',
    }),
    redeemed_by: Type.Union([
      Type.String({
        description: 'Identifier of the actor that redeemed the discount, when available.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'CommerceDiscountRedemptionResponse', additionalProperties: false },
)

export type CommerceDiscountRedemptionResponse = Static<
  typeof CommerceDiscountRedemptionResponseSchema
>

export const PermissionsSchema = Type.Object(
  {
    data: Type.Array(PermissionSchema),
    total_count: Type.Integer({ description: 'Total number of permissions\n' }),
  },
  { ref: 'Permissions', additionalProperties: false },
)

export type Permissions = Static<typeof PermissionsSchema>

export const RoleSetItemSchema = Type.Object(
  {
    object: Type.Literal('role_set_item'),
    id: Type.String({ description: 'The unique identifier of the role' }),
    name: Type.String({ description: 'The name of the role' }),
    key: Type.String({ description: 'The key of the role (e.g., "org:admin", "org:member")' }),
    description: Type.Union([
      Type.String({ description: 'Optional description of the role' }),
      Type.Null(),
    ]),
    members_count: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The number of members assigned to this role within the role set',
        }),
        Type.Null(),
      ]),
    ),
    has_members: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether this role has any members assigned within the role set',
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Integer({ description: 'Unix timestamp of role creation' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last role update' }),
  },
  { ref: 'RoleSetItem', additionalProperties: false, description: 'A role within a role set' },
)

export type RoleSetItem = Static<typeof RoleSetItemSchema>

export const RoleSetMigrationSchema = Type.Object(
  {
    object: Type.Literal('role_set_migration'),
    id: Type.String({ description: 'The unique identifier of the migration' }),
    organization_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The organization ID if the migration is scoped to a specific organization',
        }),
        Type.Null(),
      ]),
    ),
    instance_id: Type.String({ description: 'The instance ID this migration belongs to' }),
    source_role_set_id: Type.String({
      description: 'The ID of the source role set being migrated from',
    }),
    dest_role_set_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ID of the destination role set being migrated to' }),
        Type.Null(),
      ]),
    ),
    trigger_type: Type.String({
      description: 'What triggered this migration (e.g., "role_set_deletion", "role_removal")',
    }),
    status: Type.String({
      description: 'Current status of the migration (e.g., "enqueued", "in_progress", "completed")',
    }),
    migrated_members: Type.Integer({
      description: 'Number of members that have been migrated so far',
    }),
    mappings: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Role key mappings from source to destination roles',
        }),
        Type.Null(),
      ]),
    ),
    started_at: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Unix timestamp when the migration started' }),
        Type.Null(),
      ]),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Unix timestamp when the migration completed' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Integer({ description: 'Unix timestamp of migration creation' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last migration update' }),
  },
  {
    ref: 'RoleSetMigration',
    additionalProperties: false,
    description: 'Information about an ongoing role set migration',
  },
)

export type RoleSetMigration = Static<typeof RoleSetMigrationSchema>

export const RoleSetSchema = Type.Object(
  {
    object: Type.Literal('role_set'),
    id: Type.String({ description: 'The unique identifier of the role set' }),
    name: Type.String({ description: 'The name of the role set' }),
    key: Type.String({ description: 'A unique key for the role set (e.g., "role_set:default")' }),
    description: Type.Union([
      Type.String({ description: 'Optional description of the role set' }),
      Type.Null(),
    ]),
    roles: Type.Array(RoleSetItemSchema, { description: 'The list of roles in this role set' }),
    default_role: Type.Optional(Type.Union([RoleSetItemSchema, Type.Null()])),
    creator_role: Type.Optional(Type.Union([RoleSetItemSchema, Type.Null()])),
    type: Type.Union([Type.Literal('initial'), Type.Literal('custom')], {
      description: 'The type of the role set ("initial" or "custom")',
    }),
    role_set_migration: Type.Optional(Type.Union([RoleSetMigrationSchema, Type.Null()])),
    created_at: Type.Integer({ description: 'Unix timestamp of role set creation' }),
    updated_at: Type.Integer({ description: 'Unix timestamp of last role set update' }),
  },
  {
    ref: 'RoleSet',
    additionalProperties: false,
    description:
      'A role set defines a collection of roles that can be assigned to organization members',
  },
)

export type RoleSet = Static<typeof RoleSetSchema>

export const RoleSetsSchema = Type.Object(
  {
    data: Type.Array(RoleSetSchema),
    total_count: Type.Integer({ description: 'Total number of role sets' }),
  },
  { ref: 'RoleSets', additionalProperties: false },
)

export type RoleSets = Static<typeof RoleSetsSchema>

export const LogApplicationContextSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([Type.String({ description: 'The application ID.' }), Type.Null()]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'The application name.' }), Type.Null()]),
    ),
  },
  { ref: 'LogApplicationContext', description: 'Application context information.' },
)

export type LogApplicationContext = Static<typeof LogApplicationContextSchema>

export const LogDomainContextSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String({ description: 'The domain ID.' }), Type.Null()])),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'The domain name.' }), Type.Null()]),
    ),
  },
  { ref: 'LogDomainContext', description: 'Domain context information.' },
)

export type LogDomainContext = Static<typeof LogDomainContextSchema>

export const LogEnvironmentContextSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.String({ description: 'The environment type (e.g., "development", "production").' }),
        Type.Null(),
      ]),
    ),
    application: Type.Optional(LogApplicationContextSchema),
    domain: Type.Optional(LogDomainContextSchema),
    primary_domain: Type.Optional(LogDomainContextSchema),
  },
  { ref: 'LogEnvironmentContext', description: 'Environment context for the log event.' },
)

export type LogEnvironmentContext = Static<typeof LogEnvironmentContextSchema>

export const LogBrowserContextSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ description: 'The browser name.' }), Type.Null()]),
    ),
    version: Type.Optional(
      Type.Union([Type.String({ description: 'The browser version.' }), Type.Null()]),
    ),
  },
  { ref: 'LogBrowserContext', description: 'Browser information.' },
)

export type LogBrowserContext = Static<typeof LogBrowserContextSchema>

export const LogLocationContextSchema = Type.Object(
  {
    city: Type.Optional(Type.Union([Type.String({ description: 'The city name.' }), Type.Null()])),
    country: Type.Optional(
      Type.Union([
        Type.String({ description: 'The country, as recorded for the event.' }),
        Type.Null(),
      ]),
    ),
    country_code: Type.Optional(
      Type.String({
        description:
          'The ISO 3166-1 alpha-2 code of `country`. Omitted when the\ncountry cannot be resolved to a known code.',
        examples: ['US'],
      }),
    ),
  },
  { ref: 'LogLocationContext', description: 'Geographic location information.' },
)

export type LogLocationContext = Static<typeof LogLocationContextSchema>

export const LogDeviceContextSchema = Type.Object(
  {
    ip_address: Type.Optional(
      Type.Union([Type.String({ description: 'The IP address of the client.' }), Type.Null()]),
    ),
    user_agent: Type.Optional(
      Type.Union([
        Type.String({ description: 'The user agent string of the client.' }),
        Type.Null(),
      ]),
    ),
    browser: Type.Optional(LogBrowserContextSchema),
    device_type: Type.Optional(
      Type.Union([
        Type.String({ description: 'The type of device (e.g., "desktop", "mobile", "tablet").' }),
        Type.Null(),
      ]),
    ),
    is_mobile: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the device is a mobile device.' }),
        Type.Null(),
      ]),
    ),
    location: Type.Optional(LogLocationContextSchema),
    clerk_js_version: Type.Optional(
      Type.Union([
        Type.String({ description: 'The version of Clerk.js used by the client.' }),
        Type.Null(),
      ]),
    ),
    is_native: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the client is a native application.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'LogDeviceContext', description: 'Device information for the log event.' },
)

export type LogDeviceContext = Static<typeof LogDeviceContextSchema>

export const LogContextSchema = Type.Object(
  {
    environment: Type.Optional(LogEnvironmentContextSchema),
    device: Type.Optional(Type.Union([LogDeviceContextSchema, Type.Null()])),
  },
  {
    ref: 'LogContext',
    description: 'Context information about the environment and device where the event occurred.',
  },
)

export type LogContext = Static<typeof LogContextSchema>

export const LogSchema = Type.Object(
  {
    object: Type.String({
      description: 'String representing the object\'s type. Always "log".',
      examples: ['log'],
    }),
    id: Type.String({ format: 'uuid', description: 'Unique identifier for the log event.' }),
    event_time: Type.Integer({
      description: 'The timestamp when the event occurred (Unix timestamp in milliseconds).',
    }),
    actor: Type.String({
      description:
        'The ID of whoever triggered the event. `actor_type` says what kind\nof principal it is: an end user, a Clerk Dashboard user, an\ninstance key, an API key, an integration, or Clerk itself. In an\nimpersonated session, it is the impersonated user and\n`impersonator` holds whoever started the impersonation.',
    }),
    actor_type: Type.Optional(
      Type.String({
        description:
          'The kind of principal the `actor` identifies, classified when the\nevent was recorded: `user` (an end user of your application),\n`dashboard_user` (a member of your Clerk Dashboard workspace),\n`instance_key`, `api_key`, `integration`, or `clerk_system`.',
        examples: ['dashboard_user'],
      }),
    ),
    impersonator: Type.Optional(
      Type.Union([
        Type.Object(
          {
            user_id: Type.Optional(
              Type.Union([
                Type.String({ description: 'The user ID of the impersonator.' }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'The impersonator that performed the action.' },
        ),
        Type.Null(),
      ]),
    ),
    subject: Type.String({
      description:
        "The ID of the resource the event is about, such as a user or an\norganization. A change to a child record, such as an email address\nor a membership, uses the ID of its parent user or organization.\nEvents that affect several resources use their lowest common\nparent, and side effects use the primary resource's subject. The\ninstance ID is used when nothing more specific applies.\nEvents in the same flow can have different subjects; use\n`group_id` to follow a flow.",
    }),
    type: Type.String({ description: 'The type of the log event.' }),
    client_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The client ID of the request. Set on FAPI requests, unset on BAPI requests.',
        }),
        Type.Null(),
      ]),
    ),
    source: Type.Union([
      Type.String({ description: 'The source service that generated the event.' }),
      Type.Null(),
    ]),
    session_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ID of the session the event occurred in, if any.' }),
        Type.Null(),
      ]),
    ),
    trace_id: Type.String({ description: 'Trace ID for distributed tracing (32 hex characters).' }),
    span_id: Type.String({ description: 'Span ID for distributed tracing (16 hex characters).' }),
    parent_span_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Parent span ID for hierarchical tracing.' }),
        Type.Null(),
      ]),
    ),
    event_context: LogContextSchema,
    group_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the event group (a flow such as a sign-in) the event\nbelongs to, e.g. a sign-in ID. Null for an event outside any group.',
        }),
        Type.Null(),
      ]),
    ),
    group_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The kind of event group the event belongs to, e.g. `sign_in`. Null for an event outside any group.',
        }),
        Type.Null(),
      ]),
    ),
    group_started_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "When the event's group started (Unix timestamp in milliseconds). Null for an event outside any group.",
        }),
        Type.Null(),
      ]),
    ),
    payload: Type.Optional(
      Type.Any({
        description:
          "Present only when the request selected payload fields via\n`payload_fields`. Partial by construction: contains just the\nrequested fields, keyed by their dot-paths, with fields absent\nfrom this event's payload omitted (an empty object when the\nevent carries none of them). Use the single-event endpoint for\nthe full payload.",
      }),
    ),
  },
  { ref: 'Log', description: 'A log entry representing a recorded event.' },
)

export type Log = Static<typeof LogSchema>

export const LogGroupSchema = Type.Object(
  {
    object: Type.Literal('log_group', {
      description: 'String representing the object\'s type. Always "log_group".',
    }),
    group_id: Type.String({ description: "The group's ID, e.g. a sign-in ID." }),
    group_type: Type.String({
      description: 'The kind of flow the group collects, e.g. `sign_in`.',
    }),
    started_at: Type.Integer({
      description:
        'When the flow started (Unix timestamp in milliseconds). The list sorts groups by it.',
    }),
    event_count: Type.Integer({ description: 'The number of events in the group.' }),
    matched_event_count: Type.Optional(
      Type.Integer({
        description:
          "How many of the group's events matched the request's event filters. Present only when event filters were applied.",
      }),
    ),
    status: Type.Union([
      Type.String({
        description:
          'How the flow ended: `completed`, `failed`, or `abandoned` when\nnothing concluded it before its abandon deadline passed (a\nsign-in or sign-up nobody finished). Null while the flow is still\ngoing.',
      }),
      Type.Null(),
    ]),
    status_label: Type.Union([
      Type.String({ description: 'A display label for `status`. Null when `status` is.' }),
      Type.Null(),
    ]),
    subject: Type.String({
      description:
        "Who the flow is about: the user ID of the latest event in the\ngroup whose subject is a user, or, when the flow never\nidentified a user, the first event's subject (usually the\ninstance ID). Unlike `first_event.subject`, it names the user\neven when the flow started before the user was known.",
    }),
    first_event: Type.Union([LogSchema, Type.Null()]),
    events: Type.Array(LogSchema, {
      description:
        "The group's first events, oldest first. Only events matching the request's event filters when any were applied.",
    }),
    has_more_events: Type.Boolean({
      description:
        'Whether the group has more events than `events` holds. Load them from the group events endpoint.',
    }),
    events_cursor: Type.Union([
      Type.String({
        description:
          'When `has_more_events` is true, the `starting_after` to pass to the group events endpoint to load the rest. Null otherwise.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'LogGroup',
    description:
      'An event group in the grouped log list: the events of one flow, such\nas a sign-in, shown as a single item.',
  },
)

export type LogGroup = Static<typeof LogGroupSchema>

export const LogSchemaFieldSchema = Type.Object(
  {
    path: Type.String({
      description:
        "The field's dot-path (nested fields use dots, e.g.\n`captcha_attempt_payload.provider`) — the exact string\n`payload_filter` and `payload_fields` accept.",
      examples: ['user_id'],
    }),
    type: Type.Union(
      [
        Type.Literal('string'),
        Type.Literal('boolean'),
        Type.Literal('integer'),
        Type.Literal('number'),
      ],
      { description: "The field's data type." },
    ),
    optional: Type.Boolean({
      description:
        'Whether the field is optional in the payload. Note that even\nnon-optional fields can be absent from a stored event when they\nheld their zero value at record time.',
    }),
    enum: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The accepted values, present for enum-backed fields (which have\ntype `string`).',
      }),
    ),
  },
  { ref: 'LogSchemaField', description: 'One payload field, addressed by dot-path.' },
)

export type LogSchemaField = Static<typeof LogSchemaFieldSchema>

export const LogSchemaSchema = Type.Object(
  {
    object: Type.String({
      description: 'String representing the object\'s type. Always "log_schema".',
      examples: ['log_schema'],
    }),
    event_type: Type.String({
      description:
        'The event type this schema describes: a concrete type\n(`sign_in.completed`) or a trailing-`*` wildcard (`sign_in.*`).\nA bare family name in the request (`sign_in`) is normalized to\nits wildcard form here.',
      examples: ['sign_in.completed'],
    }),
    description: Type.Optional(
      Type.String({
        description:
          'Human-readable description of the event type. Present only for\nconcrete types.',
        examples: ['Sign in was completed'],
      }),
    ),
    severity: Type.Optional(
      Type.String({
        description:
          'Severity of the event type (e.g. `info`, `success`,\n`warning_external`). Present only for concrete types.',
        examples: ['success'],
      }),
    ),
    docs_group: Type.Optional(
      Type.String({
        description:
          'The documentation group the event type belongs to. Present only\nfor concrete types.',
        examples: ['Sign-in events'],
      }),
    ),
    matched_event_types: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The concrete event types a wildcard expanded to. Present only\nfor wildcard lookups, whose `fields` are the intersection across\nthese types.',
      }),
    ),
    fields: Type.Array(LogSchemaFieldSchema),
  },
  {
    ref: 'LogSchema',
    description:
      'The payload schema of a log event type: the fields its payload\ncarries, addressed by the dot-paths that `payload_filter` and\n`payload_fields` accept. Field entries use JSON Schema vocabulary\n(`type` is the data type, `enum` the accepted values); the event\ntype identifier lives in `event_type`.',
  },
)

export type LogSchema = Static<typeof LogSchemaSchema>

export const LogSchemaListSchema = Type.Object(
  {
    object: Type.String({
      description: 'String representing the object\'s type. Always "list".',
      examples: ['list'],
    }),
    data: Type.Array(LogSchemaSchema, {
      description:
        'One schema per concrete event type, each the same as the\nresponse to a lookup by that type.',
    }),
    total_count: Type.Integer({ description: 'Total number of event type schemas in the list.' }),
  },
  {
    ref: 'LogSchemaList',
    description:
      'The schema of every log event type the instance can see, sorted by\n`event_type`. Not paginated.',
  },
)

export type LogSchemaList = Static<typeof LogSchemaListSchema>

export const LogWithPayloadSchema = Type.Intersect(
  [
    LogSchema,
    Type.Object({ payload: Type.Any({ description: 'Additional event-specific data.' }) }),
  ],
  {
    ref: 'LogWithPayload',
    description:
      'A log entry with the full event payload. Returned by the\nsingle-event endpoint. List responses use Log, whose payload is\nabsent unless specific fields were requested via `payload_fields`.',
  },
)

export type LogWithPayload = Static<typeof LogWithPayloadSchema>

export const PaginatedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const LimitParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 500,
          () => 'must be <= 500',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const OffsetParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JWKSSchema)) } },
}
export const ClientListResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ClientSchema))) },
  },
}
export const ClerkErrorsResponse = {
  description: 'Request was not successful',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) } },
}
export const AuthenticationInvalidResponse = {
  description: 'Authentication invalid',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) } },
}
export const DeprecatedEndpointResponse = {
  description: 'The endpoint is considered deprecated and is pending removal.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) } },
}
export const UnprocessableEntityResponse = {
  description: 'Invalid request parameters',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) } },
}
export const ClientResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClientSchema)) } },
}
export const ResourceNotFoundResponse = {
  description: 'Resource not found',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) } },
}
export const Client2Response = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Client2Schema)) } },
}
export const EmailAddressResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmailAddressSchema)) } },
}
export const AuthorizationInvalidResponse = {
  description: 'Authorization invalid',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) } },
}
export const ConflictResponse = {
  description: 'Conflict',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) } },
}
export const DeletedObjectResponse = {
  description: 'Deleted Object',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeletedObjectSchema)) } },
}
export const VerificationResponseResponse = {
  description:
    'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              object: Type.Optional(
                Type.String({ description: 'The type of the verification object.' }),
              ),
              id: Type.Optional(
                Type.String({
                  description: 'The ID of the verification. Pass this to attempt_verification.',
                }),
              ),
              status: Type.Optional(
                Type.String({
                  description:
                    'The status of the verification (unverified, verified, expired, or failed).',
                }),
              ),
              strategy: Type.Optional(
                Type.String({
                  description: 'The verification strategy (email_code or phone_code).',
                }),
              ),
              attempts: Type.Optional(
                Type.Union([
                  Type.Integer({
                    description: 'The number of attempts made against this verification.',
                  }),
                  Type.Null(),
                ]),
              ),
              expire_at: Type.Optional(
                Type.Union([
                  Type.Integer({
                    description: 'Unix timestamp (milliseconds) at which the code expires.',
                  }),
                  Type.Null(),
                ]),
              ),
              channel: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'The channel the code was sent over (phone numbers only).',
                  }),
                  Type.Null(),
                ]),
              ),
            },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const PhoneNumberResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PhoneNumberSchema)) } },
}
export const SessionListResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SessionSchema))) },
  },
}
export const SessionResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SessionSchema)) } },
}
export const PaymentRequiredResponse = {
  description: 'Payment required',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) } },
}
export const SessionRefreshResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SessionRefreshSchema)) } },
}
export const ReverificationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReverificationSchema)) } },
}
export const TemplateListResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TemplateSchema))) },
  },
}
export const TemplateResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TemplateSchema)) } },
}
export const LockedResponse = {
  description: 'Locked',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) } },
}
export const TooManyRequestsResponse = {
  description: 'Too many requests',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) } },
}
export const UserListOrCursorPageResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Union([Type.Array(UserSchema), UserCursorPageSchema])),
      ),
    },
  },
}
export const FeatureNotEnabledResponse = {
  description: 'Feature not enabled',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) } },
}
export const UserResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
}
export const UserCountResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TotalCountSchema)) } },
}
export const UserListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) } },
}
export const CommerceSubscriptionResponse = {
  description: 'A commerce subscription.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CommerceSubscriptionSchema)) },
  },
}
export const CommerceCreditBalanceResponse = {
  description: "A payer's credit balance.",
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(CommerceCreditBalanceResponseSchema)),
    },
  },
}
export const CommerceCreditLedgerResponse = {
  description: 'A credit ledger entry.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(CommerceCreditLedgerResponseSchema)),
    },
  },
}
export const OAuthAccessTokenResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OAuthAccessTokenSchema)) } },
}
export const OrganizationMembershipsResponse = {
  description: 'A list of organization memberships',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OrganizationMembershipsSchema)) },
  },
}
export const OrganizationInvitationsWithPublicOrganizationDataResponse = {
  description: 'A list of organization invitations with public organization data',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(OrganizationInvitationsWithPublicOrganizationDataSchema)),
    },
  },
}
export const TrustedDeviceListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Array(TrustedDeviceSchema),
            total_count: Type.Integer({ description: 'Total number of trusted devices' }),
          }),
        ),
      ),
    },
  },
}
export const TrustedDeviceResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TrustedDeviceSchema)) } },
}
export const InvitationListResponse = {
  description: 'List of invitations',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(InvitationSchema))) },
  },
}
export const InvitationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvitationSchema)) } },
}
export const InvitationRevokedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            InvitationSchema,
            Type.Object({
              revoked: Type.Optional(Type.Literal(true, { examples: [true] })),
              status: Type.Optional(Type.Literal('revoked', { examples: ['revoked'] })),
            }),
          ]),
        ),
      ),
    },
  },
}
export const AllowlistIdentifierListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(AllowlistIdentifierSchema))),
    },
  },
}
export const AllowlistIdentifierResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(AllowlistIdentifierSchema)) },
  },
}
export const BlocklistIdentifierListResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BlocklistIdentifiersSchema)) },
  },
}
export const BlocklistIdentifierResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BlocklistIdentifierSchema)) },
  },
}
export const InstanceSettingsResponse = {
  description: 'InstanceSettings Server API',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            object: Type.Optional(
              Type.Literal('instance_settings', {
                description:
                  "String representing the object's type. Objects of the same type share the same value.",
              }),
            ),
            id: Type.Optional(Type.String()),
            restricted_to_allowlist: Type.Optional(Type.Boolean()),
            from_email_address: Type.Optional(Type.String()),
            progressive_sign_up: Type.Optional(Type.Boolean()),
            enhanced_email_deliverability: Type.Optional(
              Type.Boolean({
                description:
                  "Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.\n",
                deprecated: true,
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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ActorTokenSchema)) } },
}
export const DomainsResponse = {
  description: 'A list of domains',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(DomainsSchema)) } },
}
export const DomainResponse = {
  description: 'A domain',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(DomainSchema)) } },
}
export const InstanceResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InstanceSchema)) } },
}
export const InstanceRestrictionsResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(InstanceRestrictionsSchema)) },
  },
}
export const InstanceProtectResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InstanceProtectSchema)) } },
}
export const InstanceCommunicationResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(InstanceCommunicationSchema)) },
  },
}
export const InstanceOAuthApplicationSettingsResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OAuthApplicationSettingsSchema)) },
  },
}
export const OrganizationSettingsResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSettingsSchema)) },
  },
}
export const SvixURLResponse = {
  description: 'Response that contains a temporary Svix URL to access management dashboard',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SvixURLSchema)) } },
}
export const JWTTemplateListResponse = {
  description: 'List of JWT templates',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(JWTTemplateSchema))) },
  },
}
export const JWTTemplateResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JWTTemplateSchema)) } },
}
export const MachineListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Array(MachineSchema),
            total_count: Type.Integer({ description: 'Total number of machines' }),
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
        toStandardSchemaV1(
          Type.Intersect([
            MachineSchema,
            Type.Object({
              secret_key: Type.String({
                description: 'The secret key for the machine, only returned upon creation.',
                readOnly: true,
              }),
            }),
          ]),
        ),
      ),
    },
  },
}
export const MachineResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(MachineSchema)) } },
}
export const MachineDeletedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            object: Type.Literal('machine', {
              description: "String representing the object's type.",
            }),
            id: Type.String({ description: 'The ID of the deleted machine' }),
            deleted: Type.Literal(true, {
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
        toStandardSchemaV1(
          Type.Object({
            object: Type.Literal('machine_secret_key', {
              description: "String representing the object's type.",
            }),
            secret: Type.String({ description: 'The secret key for the machine.', readOnly: true }),
          }),
        ),
      ),
    },
  },
}
export const MachineScopeResponse = {
  description: 'Machine scope created successfully for a machine',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(MachineScopeSchema)) } },
}
export const MachineScopeDeletedResponse = {
  description: 'Machine scope deleted successfully for a machine',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            object: Type.Literal('machine_scope', {
              description: "String representing the object's type.",
            }),
            from_machine_id: Type.String({
              description: 'The ID of the machine that had access to the target machine',
            }),
            to_machine_id: Type.String({
              description: 'The ID of the machine that was being accessed',
            }),
            deleted: Type.Literal(true, {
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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrganizationsSchema)) } },
}
export const OrganizationResponse = {
  description: 'An organization',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) } },
}
export const OrganizationWithLogoResponse = {
  description: 'An organization with a logo URL.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OrganizationWithLogoSchema)) },
  },
}
export const OrganizationInvitationsResponse = {
  description: 'A list of organization invitations',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OrganizationInvitationsSchema)) },
  },
}
export const OrganizationInvitationResponse = {
  description: 'An organization invitation',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OrganizationInvitationSchema)) },
  },
}
export const RolesResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(RolesSchema)) } },
}
export const RoleResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSchema)) } },
}
export const OrganizationMembershipResponse = {
  description: 'Success',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OrganizationMembershipSchema)) },
  },
}
export const OrganizationDomainsResponse = {
  description: 'A list of organization domains',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OrganizationDomainsSchema)) },
  },
}
export const OrganizationDomainResponse = {
  description: 'An organization domain',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OrganizationDomainSchema)) },
  },
}
export const ProxyCheckResponse = {
  description: "Health check information about a domain's proxy configuration validation attempt.",
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProxyCheckSchema)) } },
}
export const RedirectURLListResponse = {
  description: 'List of Redirect URLs',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(RedirectURLSchema))) },
  },
}
export const RedirectURLResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(RedirectURLSchema)) } },
}
export const SignInTokenResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SignInTokenSchema)) } },
}
export const SignUpResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SignUpSchema)) } },
}
export const OAuthApplicationsResponse = {
  description: 'A list of OAuth applications',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OAuthApplicationsSchema)) },
  },
}
export const OAuthApplicationWithSecretResponse = {
  description: 'An OAuth application with client secret',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OAuthApplicationWithSecretSchema)) },
  },
}
export const OAuthApplicationResponse = {
  description: 'An OAuth application',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OAuthApplicationSchema)) } },
}
export const SAMLConnectionsResponse = {
  description: 'A list of SAML Connections',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SAMLConnectionsSchema)) } },
}
export const SAMLConnectionResponse = {
  description: 'A SAML Connection',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SAMLConnectionSchema)) } },
}
export const EnterpriseConnectionsResponse = {
  description: 'A list of enterprise connections',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(EnterpriseConnectionsSchema)) },
  },
}
export const EnterpriseConnectionResponse = {
  description: 'An enterprise connection',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(EnterpriseConnectionSchema)) },
  },
}
export const EnterpriseConnectionTestRunsResponse = {
  description: 'A list of enterprise connection test runs',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(EnterpriseConnectionTestRunsSchema)),
    },
  },
}
export const EnterpriseConnectionTestRunResponse = {
  description: 'A URL to initiate an enterprise connection test run',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(EnterpriseConnectionTestRunResponseSchema)),
    },
  },
}
export const TestingTokenResponse = {
  description: 'A Testing Token',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TestingTokenSchema)) } },
}
export const WaitlistEntriesResponse = {
  description: 'List of waitlist entries',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Array(WaitlistEntrySchema),
            total_count: Type.Integer({ description: 'Total number of waitlist entries' }),
          }),
        ),
      ),
    },
  },
}
export const WaitlistEntryResponse = {
  description: 'A Waitlist Entry',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WaitlistEntrySchema)) } },
}
export const CommercePlanListResponse = {
  description: 'A list of commerce plans.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PaginatedCommercePlanResponseSchema)),
    },
  },
}
export const CommerceSubscriptionItemListResponse = {
  description: 'A list of commerce subscription items.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PaginatedCommerceSubscriptionItemResponseSchema)),
    },
  },
}
export const CommerceSubscriptionItemResponse = {
  description: 'A commerce subscription item.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CommerceSubscriptionItemSchema)) },
  },
}
export const CommercePriceTransitionResponse = {
  description: 'A commerce price transition.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(CommercePriceTransitionResponseSchema)),
    },
  },
}
export const CommerceDiscountRedemptionResponse = {
  description: 'A commerce discount redemption.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(CommerceDiscountRedemptionResponseSchema)),
    },
  },
}
export const PermissionsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PermissionsSchema)) } },
}
export const PermissionResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PermissionSchema)) } },
}
export const RoleSetsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSetsSchema)) } },
}
export const RoleSetResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSetSchema)) } },
}
export const LogListResponse = {
  description: 'A list of log entries with cursor-based pagination.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Array(
              Type.Union([
                Type.Intersect([LogSchema, Type.Object({ object: Type.Literal('log') })]),
                Type.Intersect([
                  LogGroupSchema,
                  Type.Object({ object: Type.Literal('log_group') }),
                ]),
              ]),
              {
                description:
                  'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
              },
            ),
            cursor: Type.Optional(
              Type.Object(
                {
                  starting_after: Type.Optional(
                    Type.Union([
                      Type.String({ description: 'Cursor to fetch the next page of results.' }),
                      Type.Null(),
                    ]),
                  ),
                  ending_before: Type.Optional(
                    Type.Union([
                      Type.String({ description: 'Cursor to fetch the previous page of results.' }),
                      Type.Null(),
                    ]),
                  ),
                  has_next_page: Type.Optional(
                    Type.Boolean({
                      description:
                        'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
                    }),
                  ),
                  next_page_status: Type.Optional(
                    Type.Union(
                      [Type.Literal('true'), Type.Literal('false'), Type.Literal('unknown')],
                      {
                        description:
                          'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
                      },
                    ),
                  ),
                  retention_limit_reached: Type.Optional(
                    Type.Boolean({
                      description:
                        'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
                    }),
                  ),
                  retention_days: Type.Optional(
                    Type.Integer({
                      description:
                        "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
                    }),
                  ),
                  retention_floor: Type.Optional(
                    Type.Integer({
                      description:
                        'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
                    }),
                  ),
                  searched_from: Type.Optional(
                    Type.Integer({
                      description:
                        'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
                    }),
                  ),
                  searched_to: Type.Optional(
                    Type.Integer({
                      description:
                        'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
                    }),
                  ),
                },
                { description: 'Cursor information for pagination.' },
              ),
            ),
          }),
        ),
      ),
    },
  },
}
export const LogSchemaResponse = {
  description: 'The payload schema of a log event type.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LogSchemaSchema)) } },
}
export const LogTypeListResponse = {
  description: 'Every log event type the instance can see, with its payload schema.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LogSchemaListSchema)) } },
}
export const LogReadResponse = {
  description: 'A single log entry with full payload.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LogWithPayloadSchema)) } },
}
