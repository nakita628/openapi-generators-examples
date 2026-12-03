import { t } from 'elysia'

export const JWKSEd25519PublicKeySchema = t.Object({
  kid: t.String(),
  alg: t.String(),
  use: t.String(),
  kty: t.Literal('OKP'),
  crv: t.Literal('Ed25519'),
  x: t.String(),
  x5c: t.Optional(t.Array(t.String())),
  x5t: t.Optional(t.String()),
  'x5t#S256': t.Optional(t.String()),
  x5u: t.Optional(t.String()),
})

export const JWKSEcdsaPublicKeySchema = t.Object({
  kid: t.String(),
  alg: t.String(),
  use: t.String(),
  kty: t.Literal('EC'),
  crv: t.String(),
  x: t.String(),
  y: t.String(),
  x5c: t.Optional(t.Array(t.String())),
  x5t: t.Optional(t.String()),
  'x5t#S256': t.Optional(t.String()),
  x5u: t.Optional(t.String()),
})

export const JWKSRsaPublicKeySchema = t.Object({
  kid: t.String(),
  alg: t.String(),
  use: t.String(),
  kty: t.Literal('RSA'),
  n: t.String(),
  e: t.String(),
  x5c: t.Optional(t.Array(t.String())),
  x5t: t.Optional(t.String()),
  'x5t#S256': t.Optional(t.String()),
  x5u: t.Optional(t.String()),
})

export const JWKSEd25519PrivateKeySchema = t.Object({
  kid: t.String(),
  alg: t.String(),
  use: t.String(),
  kty: t.Literal('OKP'),
  crv: t.Literal('Ed25519'),
  x: t.String(),
  d: t.String(),
  x5c: t.Optional(t.Array(t.String())),
  x5t: t.Optional(t.String()),
  'x5t#S256': t.Optional(t.String()),
  x5u: t.Optional(t.String()),
})

export const JWKSEcdsaPrivateKeySchema = t.Object({
  kid: t.String(),
  alg: t.String(),
  use: t.String(),
  kty: t.Literal('EC'),
  crv: t.String(),
  x: t.String(),
  y: t.String(),
  d: t.String(),
  x5c: t.Optional(t.Array(t.String())),
  x5t: t.Optional(t.String()),
  'x5t#S256': t.Optional(t.String()),
  x5u: t.Optional(t.String()),
})

export const JWKSRsaPrivateKeySchema = t.Object({
  kid: t.String(),
  alg: t.String(),
  use: t.String(),
  kty: t.Literal('RSA'),
  n: t.String(),
  e: t.String(),
  d: t.String(),
  p: t.String(),
  q: t.String(),
  dp: t.Optional(t.String()),
  dq: t.Optional(t.String()),
  qi: t.Optional(t.String()),
  x5c: t.Optional(t.Array(t.String())),
  x5t: t.Optional(t.String()),
  'x5t#S256': t.Optional(t.String()),
  x5u: t.Optional(t.String()),
})

export const JWKSSymmetricKeySchema = t.Object({
  kid: t.String(),
  alg: t.String(),
  use: t.String(),
  kty: t.Literal('oct'),
  k: t.String(),
  x5c: t.Optional(t.Array(t.String())),
  x5t: t.Optional(t.String()),
  'x5t#S256': t.Optional(t.String()),
  x5u: t.Optional(t.String()),
})

export const JWKSSchema = t.Object(
  {
    keys: t.Optional(
      t.Array(
        t.Union([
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
  { additionalProperties: false },
)

export const SessionActivityResponseSchema = t.Union([
  t.Object({
    object: t.String(),
    id: t.String(),
    device_type: t.Optional(t.String()),
    is_mobile: t.Boolean(),
    browser_name: t.Optional(t.String()),
    browser_version: t.Optional(t.String()),
    ip_address: t.Optional(t.String()),
    city: t.Optional(t.String()),
    country: t.Optional(t.String()),
  }),
  t.Null(),
])

export const SessionTaskSchema = t.Object({ key: t.String() })

export const SessionSchema = t.Object(
  {
    object: t.Literal('session', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: t.String(),
    user_id: t.String(),
    client_id: t.String(),
    actor: t.Optional(t.Union([t.Object({}), t.Null()])),
    status: t.UnionEnum(
      ['active', 'revoked', 'ended', 'expired', 'removed', 'abandoned', 'replaced', 'pending'],
      { default: undefined },
    ),
    last_active_organization_id: t.Optional(t.Union([t.String(), t.Null()])),
    last_active_at: t.Integer({ maximum: 9007199254740991 }),
    latest_activity: t.Optional(SessionActivityResponseSchema),
    expire_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp in milliseconds of expiration.\n',
    }),
    abandon_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp in milliseconds of abandonment.\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
    tasks: t.Optional(t.Union([t.Array(SessionTaskSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ClientSchema = t.Object(
  {
    object: t.Literal('client', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: t.String({ description: 'String representing the identifier of the session.\n' }),
    revoked_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp in milliseconds when this client was revoked.',
        }),
        t.Null(),
      ]),
    ),
    session_ids: t.Array(t.String()),
    sessions: t.Array(SessionSchema),
    sign_in_id: t.Union([t.String(), t.Null()]),
    sign_up_id: t.Union([t.String(), t.Null()]),
    last_active_session_id: t.Union([
      t.String({ description: 'Last active session_id.\n' }),
      t.Null(),
    ]),
    last_authentication_strategy: t.Union([
      t.String({
        description:
          'The authentication strategy that was last used to authenticate the user on this client.\n',
      }),
      t.Null(),
    ]),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
  },
  { additionalProperties: false },
)

export const ClerkErrorSchema = t.Object({
  message: t.String(),
  long_message: t.String(),
  code: t.String(),
  meta: t.Optional(t.Object({})),
})

export const ClerkErrorsSchema = t.Object({
  errors: t.Array(ClerkErrorSchema),
  meta: t.Optional(t.Object({})),
  clerk_trace_id: t.Optional(t.String()),
})

export const Session2Schema = t.Object(
  {
    object: t.Literal('session', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: t.String(),
    user_id: t.String(),
    client_id: t.String(),
    actor: t.Optional(t.Union([t.Object({}), t.Null()])),
    status: t.UnionEnum(
      ['active', 'revoked', 'ended', 'expired', 'removed', 'abandoned', 'replaced'],
      { default: undefined },
    ),
    last_active_organization_id: t.Optional(t.Union([t.String(), t.Null()])),
    last_active_at: t.Integer({ maximum: 9007199254740991 }),
    latest_activity: t.Optional(SessionActivityResponseSchema),
    expire_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp in milliseconds of expiration.\n',
    }),
    abandon_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp in milliseconds of abandonment.\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
  },
  { additionalProperties: false },
)

export const Client2Schema = t.Object(
  {
    object: t.Literal('client', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: t.String({ description: 'String representing the identifier of the session.\n' }),
    revoked_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp in milliseconds when this client was revoked.',
        }),
        t.Null(),
      ]),
    ),
    session_ids: t.Array(t.String()),
    sessions: t.Array(Session2Schema),
    sign_in_id: t.Union([t.String(), t.Null()]),
    sign_up_id: t.Union([t.String(), t.Null()]),
    last_active_session_id: t.Union([
      t.String({ description: 'Last active session_id.\n' }),
      t.Null(),
    ]),
    last_authentication_strategy: t.Union([
      t.String({
        description:
          'The authentication strategy that was last used to authenticate the user on this client.\n',
      }),
      t.Null(),
    ]),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
  },
  { additionalProperties: false },
)

export const VerificationOtpSchema = t.Object(
  {
    object: t.Optional(t.Literal('verification_otp')),
    status: t.UnionEnum(['unverified', 'verified', 'failed', 'expired'], { default: undefined }),
    strategy: t.UnionEnum(['phone_code', 'email_code', 'reset_password_email_code'], {
      default: undefined,
    }),
    attempts: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    expire_at: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    channel: t.Optional(
      t.Union([
        t.String({ description: 'The delivery channel of the code (phone codes only).' }),
        t.Null(),
      ]),
    ),
    verified_at_client: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VerificationAdminSchema = t.Object(
  {
    object: t.Optional(t.Literal('verification_admin')),
    status: t.Literal('verified'),
    strategy: t.Literal('admin'),
    attempts: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    expire_at: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    verified_at_client: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VerificationFromOauthSchema = t.Object(
  {
    object: t.Optional(t.Literal('verification_from_oauth')),
    status: t.UnionEnum(['unverified', 'verified'], { default: undefined }),
    strategy: t.String({ pattern: '^from_oauth_(?:(?:token_)|(?:custom_))?[a-z]+$' }),
    error: t.Optional(t.Union([ClerkErrorSchema, t.Null()])),
    expire_at: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    attempts: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    verified_at_client: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VerificationTicketSchema = t.Object(
  {
    object: t.Optional(t.Literal('verification_ticket')),
    status: t.UnionEnum(['unverified', 'verified', 'expired'], { default: undefined }),
    strategy: t.Literal('ticket'),
    attempts: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    expire_at: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    verified_at_client: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VerificationSamlSchema = t.Object(
  {
    object: t.Optional(t.Literal('verification_saml')),
    status: t.UnionEnum(['unverified', 'verified', 'failed', 'expired', 'transferable'], {
      default: undefined,
    }),
    strategy: t.Literal('saml'),
    external_verification_redirect_url: t.Optional(t.Union([t.String(), t.Null()])),
    error: t.Optional(t.Union([ClerkErrorSchema, t.Null()])),
    expire_at: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    attempts: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    verified_at_client: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VerificationEmailLinkSchema = t.Object(
  {
    object: t.Optional(t.Literal('verification_email_link')),
    status: t.UnionEnum(['unverified', 'verified', 'failed', 'expired'], { default: undefined }),
    strategy: t.Literal('email_link'),
    attempts: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    expire_at: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    verified_at_client: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VerificationScimSchema = t.Object(
  {
    object: t.Optional(t.Literal('verification_scim')),
    status: t.Literal('verified'),
    strategy: t.Literal('scim'),
    attempts: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    expire_at: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  },
  { additionalProperties: false },
)

export const IdentificationLinkSchema = t.Object(
  { type: t.String({ pattern: '^oauth_[a-z]+$' }), id: t.String() },
  { additionalProperties: false },
)

export const EmailAddressSchema = t.Object(
  {
    id: t.Optional(t.String()),
    object: t.Literal('email_address', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    email_address: t.String(),
    reserved: t.Boolean(),
    verification: t.Union([
      t.Union([
        VerificationOtpSchema,
        VerificationAdminSchema,
        VerificationFromOauthSchema,
        VerificationTicketSchema,
        VerificationSamlSchema,
        VerificationEmailLinkSchema,
        VerificationScimSchema,
      ]),
      t.Null(),
    ]),
    linked_to: t.Array(IdentificationLinkSchema),
    matches_sso_connection: t.Optional(
      t.Boolean({
        description:
          'Indicates whether this email address domain matches an active enterprise connection.\n',
      }),
    ),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation\n',
    }),
  },
  { additionalProperties: false },
)

export const DeletedObjectSchema = t.Object(
  {
    object: t.String(),
    id: t.Optional(t.String()),
    slug: t.Optional(t.String()),
    deleted: t.Boolean(),
    external_id: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const PhoneNumberSchema = t.Object(
  {
    id: t.Optional(t.String()),
    object: t.Literal('phone_number', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    phone_number: t.String(),
    reserved_for_second_factor: t.Optional(t.Boolean()),
    default_second_factor: t.Optional(t.Boolean()),
    reserved: t.Boolean(),
    verification: t.Union([t.Union([VerificationOtpSchema, VerificationAdminSchema]), t.Null()]),
    linked_to: t.Array(IdentificationLinkSchema),
    backup_codes: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation\n',
    }),
  },
  { additionalProperties: false },
)

export const TokenSchema = t.Object(
  {
    object: t.Literal('token', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    jwt: t.String({ description: 'String representing the encoded JSON Web Token (JWT) value.\n' }),
  },
  { additionalProperties: false },
)

export const CookiesSchema = t.Object(
  {
    object: t.Literal('cookies', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    cookies: t.Array(t.String(), { description: 'Array of cookie directives.' }),
  },
  { additionalProperties: false },
)

export const SessionRefreshSchema = t.Union([TokenSchema, CookiesSchema])

export const ReverificationSchema = t.Object(
  {
    object: t.Literal('reverification', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: t.String(),
    session_id: t.String(),
    user_id: t.String(),
    level: t.UnionEnum(['first_factor', 'second_factor', 'multi_factor'], {
      description: 'The level used for the reverification',
      default: undefined,
    }),
    status: t.UnionEnum(['needs_first_factor', 'needs_second_factor', 'complete'], {
      default: undefined,
    }),
    first_factor_verified_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unix timestamp (ms) of the first factor verification, or null if not verified.\n',
      }),
      t.Null(),
    ]),
    second_factor_verified_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unix timestamp (ms) of the second factor verification, or null if not verified.\n',
      }),
      t.Null(),
    ]),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
  },
  {
    additionalProperties: false,
    description:
      'A reverification scoped to a session. Returned so a resource server can validate a reverification id received from its client.\n',
  },
)

export const TemplateSchema = t.Object(
  {
    id: t.Optional(t.String()),
    object: t.Optional(
      t.Literal('template', {
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    ),
    instance_id: t.Optional(
      t.Union([
        t.String({ description: 'The ID of the instance to which the template belongs' }),
        t.Null(),
      ]),
    ),
    resource_type: t.Optional(
      t.String({ description: 'whether this is a system (default) or user overridden) template' }),
    ),
    template_type: t.Optional(
      t.String({ description: 'whether this is an email or SMS template' }),
    ),
    name: t.Optional(t.String({ description: 'user-friendly name of the template' })),
    slug: t.Optional(t.String({ description: 'machine-friendly name of the template' })),
    position: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'position with the listing of templates',
      }),
    ),
    can_revert: t.Optional(
      t.Boolean({
        description: 'whether this template can be reverted to the corresponding system default',
      }),
    ),
    can_delete: t.Optional(t.Boolean({ description: 'whether this template can be deleted' })),
    can_edit_body: t.Optional(
      t.Boolean({ description: 'whether the body of this template can be edited' }),
    ),
    can_toggle: t.Optional(
      t.Boolean({
        description:
          'whether this template can be enabled or disabled, true only for notification SMS templates',
      }),
    ),
    subject: t.Optional(t.Union([t.String({ description: 'email subject' }), t.Null()])),
    markup: t.Optional(
      t.String({ description: 'the editor markup used to generate the body of the template' }),
    ),
    body: t.Optional(t.String({ description: 'the template body before variable interpolation' })),
    available_variables: t.Optional(
      t.Array(t.String(), {
        description: 'list of variables that are available for use in the template body',
      }),
    ),
    required_variables: t.Optional(
      t.Array(t.String(), {
        description: 'list of variables that must be contained in the template body',
      }),
    ),
    from_email_name: t.Optional(t.String()),
    reply_to_email_name: t.Optional(t.String()),
    delivered_by_clerk: t.Optional(t.Boolean()),
    enabled: t.Optional(t.Boolean()),
    flagged_as_suspicious: t.Optional(t.Boolean()),
    updated_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of last update.\n',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of creation.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const VerificationWeb3Schema = t.Object(
  {
    object: t.Optional(t.Literal('verification_web3')),
    status: t.UnionEnum(['unverified', 'verified', 'failed', 'expired'], { default: undefined }),
    strategy: t.UnionEnum(
      [
        'web3_metamask_signature',
        'web3_base_signature',
        'web3_coinbase_wallet_signature',
        'web3_okx_wallet_signature',
        'web3_solana_signature',
      ],
      { default: undefined },
    ),
    nonce: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    attempts: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    expire_at: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    verified_at_client: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const Web3WalletSchema = t.Object(
  {
    id: t.Optional(t.String()),
    object: t.Literal('web3_wallet', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    web3_wallet: t.String(),
    verification: t.Union([t.Union([VerificationWeb3Schema, VerificationAdminSchema]), t.Null()]),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation\n',
    }),
  },
  { additionalProperties: false },
)

export const VerificationPasskeySchema = t.Object(
  {
    object: t.Optional(t.Literal('verification_passkey')),
    status: t.Literal('verified'),
    strategy: t.Literal('passkey'),
    nonce: t.Optional(t.Literal('nonce')),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    attempts: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    expire_at: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    verified_at_client: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PasskeySchema = t.Object(
  {
    id: t.Optional(t.String()),
    object: t.Literal('passkey', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    name: t.String(),
    last_used_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of when the passkey was last used.\n',
    }),
    verification: t.Union([VerificationPasskeySchema, t.Null()]),
  },
  { additionalProperties: false },
)

export const VerificationOauthSchema = t.Object(
  {
    object: t.Optional(t.Literal('verification_oauth')),
    status: t.UnionEnum(['unverified', 'verified', 'failed', 'expired', 'transferable'], {
      default: undefined,
    }),
    strategy: t.String({ pattern: '^oauth_(?:(?:token_)|(?:custom_))?[a-z]+$' }),
    external_verification_redirect_url: t.Optional(t.String()),
    error: t.Optional(t.Union([ClerkErrorSchema, t.Null()])),
    expire_at: t.Integer({ maximum: 9007199254740991 }),
    attempts: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    verified_at_client: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VerificationGoogleOneTapSchema = t.Object(
  {
    object: t.Optional(t.Literal('verification_google_one_tap')),
    status: t.UnionEnum(['unverified', 'verified'], { default: undefined }),
    strategy: t.Literal('google_one_tap'),
    expire_at: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    attempts: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    verified_at_client: t.Optional(t.Union([t.String(), t.Null()])),
    error: t.Optional(t.Union([ClerkErrorSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const ExternalAccountWithVerificationSchema = t.Object({
  object: t.UnionEnum(['external_account', 'facebook_account', 'google_account'], {
    description:
      "String representing the object's type. Objects of the same type share the same value.",
    default: undefined,
  }),
  id: t.String(),
  provider: t.String(),
  identification_id: t.String(),
  provider_user_id: t.String({
    description: "The unique ID of the user in the external provider's system",
  }),
  approved_scopes: t.String(),
  email_address: t.String(),
  email_address_verified: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Whether the email was verified by the OAuth provider at creation time. null = unknown (pre-migration data or custom OAuth providers), true = provider confirmed email was verified, false = provider confirmed email was NOT verified\n',
      }),
      t.Null(),
    ]),
  ),
  first_name: t.String(),
  last_name: t.String(),
  avatar_url: t.Optional(
    t.String({ description: 'Please use `image_url` instead', deprecated: true }),
  ),
  image_url: t.Optional(t.Union([t.String(), t.Null()])),
  username: t.Optional(t.Union([t.String(), t.Null()])),
  phone_number: t.Optional(t.Union([t.String(), t.Null()])),
  public_metadata: t.Object({}),
  label: t.Optional(t.Union([t.String(), t.Null()])),
  created_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp of creation\n',
  }),
  updated_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp of creation\n',
  }),
  verification: t.Union([
    t.Union([VerificationOauthSchema, VerificationGoogleOneTapSchema]),
    t.Null(),
  ]),
})

export const SAMLAccountConnectionSchema = t.Union([t.Unknown(), t.Unknown()])

export const SAMLAccountSchema = t.Object(
  {
    id: t.String(),
    object: t.Literal('saml_account', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    provider: t.String(),
    active: t.Boolean(),
    email_address: t.String(),
    first_name: t.Optional(t.Union([t.String(), t.Null()])),
    last_name: t.Optional(t.Union([t.String(), t.Null()])),
    provider_user_id: t.Optional(t.Union([t.String(), t.Null()])),
    last_authenticated_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp of last authentication.\n',
        }),
        t.Null(),
      ]),
    ),
    public_metadata: t.Optional(t.Object({})),
    verification: t.Union([t.Union([VerificationSamlSchema, VerificationTicketSchema]), t.Null()]),
    saml_connection: t.Optional(t.Union([SAMLAccountConnectionSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const EnterpriseAccountConnectionSchema = t.Union([t.Unknown(), t.Unknown()])

export const EnterpriseAccountSchema = t.Object(
  {
    id: t.String(),
    object: t.Literal('enterprise_account', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    protocol: t.Optional(
      t.UnionEnum(['oauth', 'saml'], {
        description: 'The authentication protocol used to sign in.\n',
        default: undefined,
      }),
    ),
    provider: t.String(),
    active: t.Boolean(),
    email_address: t.String(),
    first_name: t.Optional(t.Union([t.String(), t.Null()])),
    last_name: t.Optional(t.Union([t.String(), t.Null()])),
    provider_user_id: t.Optional(
      t.Union([
        t.String({ description: "The unique ID of the user in the external provider's system" }),
        t.Null(),
      ]),
    ),
    enterprise_connection_id: t.Optional(t.Union([t.String(), t.Null()])),
    public_metadata: t.Optional(t.Object({})),
    verification: t.Union([
      t.Union([VerificationTicketSchema, VerificationSamlSchema, VerificationOauthSchema]),
      t.Null(),
    ]),
    enterprise_connection: t.Optional(t.Union([EnterpriseAccountConnectionSchema, t.Null()])),
    last_authenticated_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp of last authentication.\n',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const OrganizationSchema = t.Object({
  object: t.Literal('organization'),
  id: t.String(),
  name: t.String(),
  slug: t.String(),
  image_url: t.Optional(t.String()),
  has_image: t.Boolean(),
  members_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  missing_member_with_elevated_permissions: t.Optional(t.Boolean()),
  pending_invitations_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  max_allowed_memberships: t.Integer({ maximum: 9007199254740991 }),
  admin_delete_enabled: t.Boolean(),
  self_serve_sso_enabled: t.Optional(
    t.Boolean({
      description: 'Whether this organization can configure self-serve enterprise SSO.\n',
    }),
  ),
  self_serve_directory_sync_enabled: t.Optional(
    t.Boolean({
      description: 'Whether this organization can configure self-serve Directory Sync (SCIM).\n',
    }),
  ),
  public_metadata: t.Object({}),
  private_metadata: t.Optional(t.Object({})),
  created_by: t.Optional(t.String()),
  created_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp of creation.\n',
  }),
  updated_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp of last update.\n',
  }),
  last_active_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last activity.\n',
    }),
  ),
  role_set_key: t.Optional(
    t.Union([
      t.String({
        description:
          'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) assigned to this organization.\n',
      }),
      t.Null(),
    ]),
  ),
})

export const OrganizationMembershipPublicUserDataSchema = t.Object(
  {
    user_id: t.String(),
    first_name: t.Union([t.String(), t.Null()]),
    last_name: t.Union([t.String(), t.Null()]),
    profile_image_url: t.Union([t.String({ deprecated: true }), t.Null()]),
    image_url: t.String(),
    has_image: t.Boolean(),
    identifier: t.Optional(t.Union([t.String(), t.Null()])),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    banned: t.Optional(t.Boolean()),
    deprovisioned: t.Optional(t.Boolean()),
  },
  {
    additionalProperties: false,
    description: 'An organization membership with public user data populated',
  },
)

export const OrganizationMembershipSchema = t.Object(
  {
    id: t.String(),
    object: t.Literal('organization_membership', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    role: t.String(),
    role_name: t.Optional(t.String()),
    permissions: t.Array(t.String()),
    public_metadata: t.Object(
      {},
      {
        description:
          'Metadata saved on the organization membership, accessible from both Frontend and Backend APIs',
      },
    ),
    private_metadata: t.Optional(
      t.Object(
        {},
        {
          description:
            'Metadata saved on the organization membership, accessible only from the Backend API',
        },
      ),
    ),
    organization: OrganizationSchema,
    public_user_data: t.Optional(OrganizationMembershipPublicUserDataSchema),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.',
    }),
  },
  { description: "A user's membership in an organization" },
)

export const SCIMUserMetadataSchema = t.Object(
  {
    id: t.String({ description: "The user's resource ID in this directory." }),
    directory_name: t.String(),
    provider: t.String(),
    enterprise_connection_id: t.Union([t.String(), t.Null()]),
    groups: t.Optional(
      t.Array(
        t.Object({ id: t.String(), display_name: t.String() }, { additionalProperties: false }),
        {
          description:
            'Omitted when groups were not loaded; an empty array means no group memberships.',
        },
      ),
    ),
    directory_id: t.String({
      description: 'The ID of the directory the user is provisioned from.\n',
    }),
    directory_enabled: t.Boolean({ description: 'Whether the directory is currently enabled.\n' }),
    external_id: t.Union([
      t.String({ description: "The user's external ID as reported by the directory, if any.\n" }),
      t.Null(),
    ]),
  },
  {
    additionalProperties: false,
    description:
      "Metadata describing a user's linkage to a directory. Included in user responses when directory data is requested, and in directory-triggered user webhooks. Its absence does not necessarily mean the user is not managed by a directory.\n",
  },
)

export const UserSchema = t.Object(
  {
    id: t.String(),
    object: t.Literal('user', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    external_id: t.Union([t.String(), t.Null()]),
    primary_email_address_id: t.Union([t.String(), t.Null()]),
    primary_phone_number_id: t.Union([t.String(), t.Null()]),
    primary_web3_wallet_id: t.Union([t.String(), t.Null()]),
    username: t.Union([t.String(), t.Null()]),
    first_name: t.Union([t.String(), t.Null()]),
    last_name: t.Union([t.String(), t.Null()]),
    locale: t.Optional(t.Union([t.String(), t.Null()])),
    timezone: t.Optional(t.Union([t.String(), t.Null()])),
    profile_image_url: t.Optional(t.String({ deprecated: true })),
    image_url: t.Optional(t.String()),
    has_image: t.Boolean(),
    public_metadata: t.Object({}),
    private_metadata: t.Optional(t.Union([t.Object({}), t.Null()])),
    unsafe_metadata: t.Optional(t.Object({})),
    email_addresses: t.Array(EmailAddressSchema),
    phone_numbers: t.Array(PhoneNumberSchema),
    web3_wallets: t.Array(Web3WalletSchema),
    passkeys: t.Array(PasskeySchema),
    password_enabled: t.Boolean(),
    two_factor_enabled: t.Boolean(),
    totp_enabled: t.Boolean(),
    backup_code_enabled: t.Boolean(),
    mfa_enabled_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unix timestamp of when MFA was last enabled for this user. It should be noted that this field is not nullified if MFA is disabled.\n',
      }),
      t.Null(),
    ]),
    mfa_disabled_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unix timestamp of when MFA was last disabled for this user. It should be noted that this field is not nullified if MFA is enabled again.\n',
      }),
      t.Null(),
    ]),
    password_last_updated_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: "Unix timestamp of when the user's password was last updated.\n",
        }),
        t.Null(),
      ]),
    ),
    external_accounts: t.Array(ExternalAccountWithVerificationSchema),
    saml_accounts: t.Array(SAMLAccountSchema),
    enterprise_accounts: t.Array(EnterpriseAccountSchema),
    organization_memberships: t.Optional(t.Array(OrganizationMembershipSchema)),
    last_sign_in_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of last sign-in.\n',
      }),
      t.Null(),
    ]),
    banned: t.Boolean({ description: 'Flag to denote whether user is banned or not.\n' }),
    locked: t.Boolean({
      description:
        'Flag to denote whether user is currently locked, i.e. restricted from signing in or not.\n',
    }),
    deprovisioned: t.Optional(
      t.Boolean({
        description:
          'Flag to denote whether user has been deprovisioned and is restricted from signing in.\n',
      }),
    ),
    lockout_expires_in_seconds: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The number of seconds remaining until the lockout period expires for a locked user. A null value for a locked user indicates that lockout never expires.\n',
      }),
      t.Null(),
    ]),
    verification_attempts_remaining: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The number of verification attempts remaining until the user is locked. Null if account lockout is not enabled. Note: if a user is locked explicitly via the Backend API, they may still have verification attempts remaining.\n',
      }),
      t.Null(),
    ]),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
    delete_self_enabled: t.Boolean({
      description: 'If enabled, user can delete themselves via FAPI.\n',
    }),
    create_organization_enabled: t.Boolean({
      description: 'If enabled, user can create organizations via FAPI.\n',
    }),
    create_organizations_limit: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The maximum number of organizations the user can create. 0 means unlimited.\n',
        }),
        t.Null(),
      ]),
    ),
    last_active_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1700690400000,
        description: 'Unix timestamp of the latest session activity, with day precision.\n',
      }),
      t.Null(),
    ]),
    legal_accepted_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1700690400000,
        description: 'Unix timestamp of when the user accepted the legal requirements.\n',
      }),
      t.Null(),
    ]),
    bypass_client_trust: t.Optional(
      t.Boolean({
        description: 'When set to `true`, the user will bypass Device Trust checks during sign-in.',
        default: false,
      }),
    ),
    directories: t.Optional(
      t.Array(SCIMUserMetadataSchema, {
        description:
          'All loaded directory links. Omitted when links were not loaded; an empty array means the user has no directory links.\n',
      }),
    ),
    directory: t.Optional(SCIMUserMetadataSchema),
    scim: t.Optional(t.Union([SCIMUserMetadataSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const UserCursorPageSchema = t.Object(
  {
    data: t.Array(UserSchema),
    cursor: t.Object(
      {
        starting_after: t.Union([
          t.String({
            description:
              'Cursor to fetch the next page of results. Pass it back as `starting_after` on the next request. Null on the last page.',
          }),
          t.Null(),
        ]),
        ending_before: t.Union([
          t.String({
            description:
              'Cursor to fetch the previous page of results. Pass it back as `ending_before` on the next request. Null on the first page.',
          }),
          t.Null(),
        ]),
        has_next_page: t.Boolean({
          description: 'Whether more results can be fetched using the `starting_after` cursor.',
        }),
        remaining_count_exact: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The number of users from the start of this page onward, this page included. Present when `remaining_count` was `exact`, or was a number and there are fewer users than it.',
          }),
        ),
        remaining_count_at_least: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'A lower bound on the number of users from the start of this page onward, this page included. Present when `remaining_count` was a number and the count stopped at it.',
          }),
        ),
      },
      { description: 'Cursor information for pagination.' },
    ),
  },
  { description: 'A page of users from `GET /v1/users` with `pagination=cursor`.' },
)

export const PasswordHasherSchema = t.String({
  description:
    'The hashing algorithm that was used to generate the password digest.\n\nThe algorithms we support at the moment are [`bcrypt`](https://en.wikipedia.org/wiki/Bcrypt), [`bcrypt_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/), [`md5`](https://en.wikipedia.org/wiki/MD5), `pbkdf2_sha1`, `pbkdf2_sha256`, [`pbkdf2_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/),\n`pbkdf2_sha512`, [`phpass`](https://www.openwall.com/phpass/), `md5_phpass`, [`scrypt_firebase`](https://firebaseopensource.com/projects/firebase/scrypt/),\n[`scrypt_werkzeug`](https://werkzeug.palletsprojects.com/en/3.0.x/utils/#werkzeug.security.generate_password_hash), [`sha256`](https://en.wikipedia.org/wiki/SHA-2),\n[`ldap_ssha`](https://www.openldap.org/faq/data/cache/347.html), the [`argon2`](https://argon2.online/) variants: `argon2i` and `argon2id`, `sha512_symfony`, the SHA-512 variant of the [Symfony](https://symfony.com/doc/current/security/passwords.html) legacy hasher,\nand `pbkdf2_sha512_hex`, a variant of `pbkdf2_sha512` that accepts hex-encoded salt and hash.\n\nEach of the supported hashers expects the incoming digest to be in a particular format. See the [Clerk docs](https://clerk.com/docs/references/backend/user/create-user) for more information.',
})

export const TotalCountSchema = t.Object(
  {
    object: t.Literal('total_count', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    total_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { additionalProperties: false },
)

export const CommerceMoneyResponseSchema = t.Object(
  {
    amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The amount in cents.',
    }),
    amount_formatted: t.String({
      description: 'The formatted amount as a string (e.g., "$49.99").',
    }),
    currency: t.String({ description: 'The currency code (e.g., "USD").' }),
    currency_symbol: t.String({ description: 'The currency symbol (e.g., "$").' }),
  },
  { additionalProperties: false },
)

export const CommerceSubscriptionCreditResponseSchema = t.Object(
  {
    amount: t.Optional(t.Union([CommerceMoneyResponseSchema, t.Null()])),
    cycle_remaining_percent: t.Optional(
      t.Number({ format: 'float', description: 'Percentage of the billing cycle remaining.' }),
    ),
  },
  { additionalProperties: false },
)

export const FeatureResponseSchema = t.Object(
  {
    object: t.Literal('feature', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: t.String({ description: 'Unique identifier for the feature.' }),
    name: t.String({ description: 'The name of the feature.' }),
    description: t.String({ description: 'The description of the feature.' }),
    slug: t.String({ description: 'The URL-friendly slug for the feature.' }),
    avatar_url: t.String({ description: "The URL of the feature's avatar image." }),
  },
  { additionalProperties: false },
)

export const CommercePlanSchema = t.Object(
  {
    object: t.Literal('commerce_plan', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: t.String({ description: 'Unique identifier for the commerce plan.' }),
    name: t.String({ description: 'The name of the commerce plan.' }),
    fee: t.Union([CommerceMoneyResponseSchema, t.Null()]),
    annual_monthly_fee: t.Union([CommerceMoneyResponseSchema, t.Null()]),
    annual_fee: t.Union([CommerceMoneyResponseSchema, t.Null()]),
    amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The amount in cents for the plan.',
    }),
    amount_formatted: t.String({
      description: 'The formatted amount as a string (e.g., "$49.99").',
    }),
    annual_monthly_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The monthly amount in cents when billed annually.',
    }),
    annual_monthly_amount_formatted: t.String({
      description: 'The formatted annual monthly amount as a string.',
    }),
    annual_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total annual amount in cents.',
    }),
    annual_amount_formatted: t.String({ description: 'The formatted annual amount as a string.' }),
    currency_symbol: t.String({ description: 'The currency symbol (e.g., "$").' }),
    currency: t.String({ description: 'The currency code (e.g., "USD").' }),
    description: t.String({ description: 'The description of the commerce plan.' }),
    product_id: t.String({ description: 'The ID of the product this plan belongs to.' }),
    is_default: t.Boolean({ description: 'Whether this is the default plan.' }),
    is_recurring: t.Boolean({ description: 'Whether this is a recurring plan.' }),
    publicly_visible: t.Boolean({ description: 'Whether this plan is publicly visible.' }),
    has_base_fee: t.Boolean({ description: 'Whether this plan has a base fee.' }),
    payer_type: t.Array(t.String(), { description: 'The types of payers that can use this plan.' }),
    for_payer_type: t.String({ description: 'The payer type this plan is designed for.' }),
    slug: t.String({ description: 'The URL-friendly slug for the plan.' }),
    avatar_url: t.String({ description: "The URL of the plan's avatar image." }),
    period: t.Optional(t.String({ description: 'The billing period for the plan.' })),
    interval: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The billing interval.',
      }),
    ),
    features: t.Array(FeatureResponseSchema, {
      description: 'The features included in this plan.',
    }),
    free_trial_enabled: t.Optional(
      t.Boolean({ description: 'Whether free trial is enabled for this plan.' }),
    ),
    free_trial_days: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of free trial days for this plan.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const CommercePaymentSourceResponseSchema = t.Object(
  {
    object: t.Literal('commerce_source', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: t.String({ description: 'Unique identifier for the payment source.' }),
    payer_id: t.String({ description: 'Unique identifier for the payer.' }),
    payment_method: t.UnionEnum(['card', 'apple_pay', 'google_pay'], {
      description: 'The payment method type.',
      default: undefined,
    }),
    is_default: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether this is the default payment source for the payer.' }),
        t.Null(),
      ]),
    ),
    gateway: t.String({ description: 'The payment gateway.' }),
    gateway_external_id: t.String({ description: 'External ID in the payment gateway.' }),
    gateway_external_account_id: t.Optional(
      t.Union([t.String({ description: 'External account ID in the payment gateway.' }), t.Null()]),
    ),
    last4: t.String({ description: 'Last 4 digits of the card (for card payment sources).' }),
    status: t.UnionEnum(['active', 'disconnected'], {
      description: 'Status of the payment source.',
      default: undefined,
    }),
    wallet_type: t.String({ description: 'Type of wallet (if applicable).' }),
    card_type: t.String({ description: 'Type of card (if applicable).' }),
    expiry_year: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Card expiration year (for card payment sources).',
      }),
    ),
    expiry_month: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Card expiration month (for card payment sources).',
      }),
    ),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (in milliseconds) when the payment source was created.',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (in milliseconds) when the payment source was last updated.',
    }),
    is_removable: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether this payment source can be removed.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const CommercePerUnitTotalTierSchema = t.Object(
  {
    quantity: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Units billed in this tier; null means unlimited.',
        }),
        t.Null(),
      ]),
    ),
    fee_per_block: CommerceMoneyResponseSchema,
    total: CommerceMoneyResponseSchema,
  },
  { additionalProperties: false },
)

export const CommercePerUnitTotalSchema = t.Object(
  {
    name: t.String({ description: 'Name of the billable unit (for example, `seats`).' }),
    block_size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of units included in each pricing block.',
    }),
    tiers: t.Array(CommercePerUnitTotalTierSchema, {
      description: 'Computed totals for each pricing tier.',
    }),
  },
  { additionalProperties: false },
)

export const CommerceProrationCreditDetailResponseSchema = t.Object(
  {
    amount: CommerceMoneyResponseSchema,
    cycle_days_remaining: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    cycle_days_total: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    cycle_remaining_percent: t.Number({ format: 'double' }),
  },
  { additionalProperties: false },
)

export const CommercePayerCreditResponseSchema = t.Object(
  { remaining_balance: CommerceMoneyResponseSchema, applied_amount: CommerceMoneyResponseSchema },
  { additionalProperties: false },
)

export const CommerceCreditsResponseSchema = t.Object(
  {
    proration: t.Union([CommerceProrationCreditDetailResponseSchema, t.Null()]),
    payer: t.Union([CommercePayerCreditResponseSchema, t.Null()]),
    total: CommerceMoneyResponseSchema,
  },
  { additionalProperties: false },
)

export const CommerceProrationDiscountResponseSchema = t.Object(
  {
    amount: CommerceMoneyResponseSchema,
    cycle_days_passed: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    cycle_days_total: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    cycle_passed_percent: t.Number({ format: 'float' }),
  },
  { additionalProperties: false },
)

export const CommerceDiscountsResponseSchema = t.Object(
  {
    proration: t.Union([CommerceProrationDiscountResponseSchema, t.Null()]),
    total: CommerceMoneyResponseSchema,
  },
  { additionalProperties: false },
)

export const CommerceTotalsResponseSchema = t.Object(
  {
    subtotal: CommerceMoneyResponseSchema,
    base_fee: CommerceMoneyResponseSchema,
    tax_total: CommerceMoneyResponseSchema,
    grand_total: CommerceMoneyResponseSchema,
    per_unit_totals: t.Optional(t.Array(CommercePerUnitTotalSchema)),
    credits: t.Optional(t.Union([CommerceCreditsResponseSchema, t.Null()])),
    discounts: t.Optional(t.Union([CommerceDiscountsResponseSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const CommerceSubscriptionItemNextPaymentResponseSchema = t.Object(
  {
    amount: t.Optional(t.Union([CommerceMoneyResponseSchema, t.Null()])),
    date: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp (in milliseconds) for the next payment date.',
        }),
        t.Null(),
      ]),
    ),
    per_unit_totals: t.Optional(
      t.Array(CommercePerUnitTotalSchema, {
        description: 'Per-unit total breakdown (for example, seats) for the next payment.',
      }),
    ),
    totals: t.Optional(t.Union([CommerceTotalsResponseSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const CommercePayerResponseSchema = t.Object(
  {
    object: t.Literal('commerce_payer', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: t.String({ description: 'Unique identifier for the payer.' }),
    instance_id: t.String({ description: 'Unique identifier for the Clerk instance.' }),
    user_id: t.Optional(t.String({ description: 'User ID for user-type payers.' })),
    first_name: t.String({ description: 'First name of the payer.' }),
    last_name: t.String({ description: 'Last name of the payer.' }),
    email: t.String({ description: 'Email address of the payer.' }),
    organization_id: t.Optional(t.String({ description: 'Organization ID for org-type payers.' })),
    organization_name: t.Optional(
      t.String({ description: 'Organization name for org-type payers.' }),
    ),
    image_url: t.String({ description: "URL of the payer's image/avatar." }),
    credits_balance: t.Optional(CommerceMoneyResponseSchema),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (in milliseconds) when the payer was created.',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (in milliseconds) when the payer was last updated.',
    }),
  },
  { additionalProperties: false },
)

export const CommerceSubscriptionItemSchema = t.Object(
  {
    object: t.Literal('commerce_subscription_item', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: t.String({ description: 'Unique identifier for the subscription item.' }),
    instance_id: t.String({ description: 'Unique identifier for the Clerk instance.' }),
    status: t.UnionEnum(['active', 'ended', 'past_due', 'upcoming', 'incomplete', 'abandoned'], {
      description: 'Current status of the subscription item.',
      default: undefined,
    }),
    credit: t.Optional(t.Union([CommerceSubscriptionCreditResponseSchema, t.Null()])),
    plan_id: t.String({ description: 'Unique identifier for the associated plan.' }),
    price_id: t.Optional(t.String({ description: 'Unique identifier for the associated price' })),
    plan: t.Union([CommercePlanSchema, t.Null()]),
    plan_period: t.UnionEnum(['month', 'annual'], {
      description: 'The billing period for this subscription.',
      default: undefined,
    }),
    payment_source_id: t.String({ description: 'Unique identifier for the payment source.' }),
    payment_source: t.Optional(t.Union([CommercePaymentSourceResponseSchema, t.Null()])),
    lifetime_paid: t.Optional(t.Union([CommerceMoneyResponseSchema, t.Null()])),
    amount: t.Optional(t.Union([CommerceMoneyResponseSchema, t.Null()])),
    next_invoice: t.Optional(
      t.Union([CommerceSubscriptionItemNextPaymentResponseSchema, t.Null()]),
    ),
    next_payment: t.Optional(
      t.Union([CommerceSubscriptionItemNextPaymentResponseSchema, t.Null()]),
    ),
    payer_id: t.String({ description: 'Unique identifier for the payer.' }),
    payer: t.Optional(t.Union([CommercePayerResponseSchema, t.Null()])),
    is_free_trial: t.Boolean({
      description: 'Whether this subscription is currently on a free trial.',
    }),
    period_start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp (in milliseconds) when the current period started.',
        }),
        t.Null(),
      ]),
    ),
    period_end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp (in milliseconds) when the current period ends.',
        }),
        t.Null(),
      ]),
    ),
    proration_date: t.String({ description: 'Date used for proration calculations.' }),
    canceled_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp (in milliseconds) when the subscription was canceled.',
        }),
        t.Null(),
      ]),
    ),
    past_due_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp (in milliseconds) when the subscription became past due.',
        }),
        t.Null(),
      ]),
    ),
    ended_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp (in milliseconds) when the subscription ended.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (in milliseconds) when the subscription was created.',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (in milliseconds) when the subscription was last updated.',
    }),
  },
  { additionalProperties: false },
)

export const CommerceSubscriptionNextPaymentSchema = t.Object(
  {
    time: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (milliseconds) of the next payment.',
    }),
    date: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (milliseconds) of the next payment date.',
    }),
    amount: CommerceMoneyResponseSchema,
    per_unit_totals: t.Optional(
      t.Array(CommercePerUnitTotalSchema, {
        description: 'Per-unit total breakdown (for example, seats) for the next payment.',
      }),
    ),
    totals: t.Optional(t.Union([CommerceTotalsResponseSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const CommerceSubscriptionSchema = t.Object(
  {
    object: t.Literal('commerce_subscription', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: t.String({ description: 'Unique identifier for the commerce subscription.' }),
    instance_id: t.String({ description: 'The ID of the instance this subscription belongs to.' }),
    status: t.UnionEnum(['active', 'past_due', 'canceled', 'ended', 'abandoned', 'incomplete'], {
      description: 'The current status of the subscription.',
      default: undefined,
    }),
    payer_id: t.String({ description: 'The ID of the payer for this subscription.' }),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (milliseconds) of creation.',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (milliseconds) of last update.',
    }),
    active_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp (milliseconds) when the subscription became active.',
        }),
        t.Null(),
      ]),
    ),
    past_due_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp (milliseconds) when the subscription became past due.',
        }),
        t.Null(),
      ]),
    ),
    subscription_items: t.Array(CommerceSubscriptionItemSchema, {
      description: 'Array of subscription items in this subscription.',
    }),
    next_payment: t.Optional(CommerceSubscriptionNextPaymentSchema),
    eligible_for_free_trial: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether the payer is eligible for a free trial.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const CommerceCreditBalanceResponseSchema = t.Object(
  {
    object: t.String({
      description: 'String representing the object\'s type. Always "commerce_credit_balance".',
    }),
    balance: t.Union([CommerceMoneyResponseSchema, t.Null()]),
  },
  { additionalProperties: false },
)

export const AdjustCreditBalanceRequestSchema = t.Object(
  {
    amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The credit amount in cents. Must be greater than zero.',
    }),
    action: t.UnionEnum(['increase', 'decrease'], {
      description: 'Whether to increase or decrease the credit balance.',
      default: undefined,
    }),
    currency: t.Optional(
      t.String({ description: 'The currency code (e.g. "USD"). Defaults to USD if not provided.' }),
    ),
    idempotency_key: t.String({
      description:
        'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
    }),
    note: t.Optional(t.String({ description: 'An optional note to attach to the ledger entry.' })),
  },
  { additionalProperties: false },
)

export const CommerceCreditLedgerResponseSchema = t.Object(
  {
    object: t.String({
      description: 'String representing the object\'s type. Always "commerce_credit_ledger".',
    }),
    id: t.String({ description: 'Unique identifier for the ledger entry.' }),
    payer_id: t.String({ description: 'The ID of the payer whose balance was adjusted.' }),
    amount: CommerceMoneyResponseSchema,
    source_type: t.String({
      description: 'The type of source that originated the adjustment (e.g. "grant").',
    }),
    source_id: t.String({ description: 'The ID of the source that originated the adjustment.' }),
    note: t.Optional(
      t.Union([
        t.String({ description: 'An optional note attached to the ledger entry.' }),
        t.Null(),
      ]),
    ),
    created_at: t.Date({ description: 'Timestamp when the ledger entry was created.' }),
  },
  { additionalProperties: false },
)

export const OAuthAccessTokenSchema = t.Array(
  t.Object(
    {
      object: t.Literal('oauth_access_token'),
      external_account_id: t.String({ description: 'External account ID' }),
      provider_user_id: t.String({
        description: "The unique ID of the user in the external provider's system",
      }),
      token: t.String({ description: 'The access token' }),
      expires_at: t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp of the access token expiration.',
        }),
        t.Null(),
      ]),
      provider: t.String({ description: 'The ID of the provider' }),
      public_metadata: t.Object({}),
      label: t.Union([t.String(), t.Null()]),
      scopes: t.Optional(
        t.Array(t.String(), {
          description:
            'The list of scopes that the token is valid for. Only present for OAuth 2.0 tokens.',
        }),
      ),
      id_token: t.Optional(
        t.String({
          description:
            'The ID token retrieved from the OIDC provider. Only present for OIDC-compliant OAuth 2.0 providers when available.',
        }),
      ),
      token_secret: t.Optional(
        t.String({ description: 'The token secret. Only present for OAuth 1.0 tokens.' }),
      ),
    },
    { additionalProperties: false },
  ),
)

export const OrganizationMembershipsSchema = t.Object(
  {
    data: t.Array(OrganizationMembershipSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of organization memberships\n',
    }),
  },
  { additionalProperties: false },
)

export const OrganizationInvitationPublicUserDataSchema = t.Union([
  t.Object(
    {
      user_id: t.String(),
      first_name: t.Union([t.String(), t.Null()]),
      last_name: t.Union([t.String(), t.Null()]),
      image_url: t.String(),
      has_image: t.Boolean(),
      identifier: t.String(),
    },
    { additionalProperties: false, description: "An organization inviter's public user data" },
  ),
  t.Null(),
])

export const OrganizationInvitationPublicOrganizationDataSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    slug: t.String(),
    image_url: t.Optional(t.String()),
    has_image: t.Boolean(),
  },
  { additionalProperties: false },
)

export const OrganizationInvitationWithPublicOrganizationDataSchema = t.Intersect(
  [
    t.Object({
      object: t.Optional(
        t.Literal('organization_invitation', {
          description:
            "String representing the object's type. Objects of the same type share the same value.\n",
        }),
      ),
      id: t.Optional(t.String()),
      email_address: t.Optional(t.String()),
      role: t.Optional(t.String()),
      role_name: t.Optional(t.String()),
      organization_id: t.Optional(t.String()),
      inviter_id: t.Optional(t.Union([t.String(), t.Null()])),
      public_inviter_data: t.Optional(OrganizationInvitationPublicUserDataSchema),
      status: t.Optional(t.String()),
      public_metadata: t.Optional(t.Object({})),
      private_metadata: t.Optional(t.Object({})),
      url: t.Optional(t.Union([t.String(), t.Null()])),
      expires_at: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Unix timestamp of expiration.',
          }),
          t.Null(),
        ]),
      ),
      created_at: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp of creation.',
        }),
      ),
      updated_at: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp of last update.',
        }),
      ),
    }),
    t.Object({
      public_organization_data: t.Optional(OrganizationInvitationPublicOrganizationDataSchema),
    }),
  ],
  { description: 'An organization invitation with public organization data populated' },
)

export const OrganizationInvitationsWithPublicOrganizationDataSchema = t.Object(
  {
    data: t.Array(OrganizationInvitationWithPublicOrganizationDataSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of organization invitations\n',
    }),
  },
  { additionalProperties: false },
)

export const TrustedDeviceSchema = t.Object(
  {
    object: t.Literal('trusted_device', { description: "String representing the object's type." }),
    id: t.String(),
    platform: t.UnionEnum(['ios', 'android'], { default: undefined }),
    app_identifier: t.String(),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    algorithm: t.Literal('ES256'),
    status: t.UnionEnum(['active', 'revoked'], { default: undefined }),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation in milliseconds.',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of the last update in milliseconds.',
    }),
    last_used_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp of the last use in milliseconds.',
        }),
        t.Null(),
      ]),
    ),
    revoked_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp of revocation in milliseconds.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const InvitationSchema = t.Object(
  {
    object: t.Literal('invitation'),
    id: t.String(),
    email_address: t.String({ format: 'email' }),
    public_metadata: t.Object({}),
    revoked: t.Optional(t.Boolean({ example: false })),
    status: t.UnionEnum(['pending', 'accepted', 'revoked', 'expired'], {
      example: 'pending',
      default: undefined,
    }),
    url: t.Optional(t.String()),
    expires_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp of expiration.\n',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
  },
  { additionalProperties: false },
)

export const AllowlistIdentifierSchema = t.Object(
  {
    object: t.Optional(
      t.Literal('allowlist_identifier', {
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    ),
    id: t.Optional(t.String()),
    invitation_id: t.Optional(t.String()),
    identifier: t.Optional(t.String({ description: 'An email address or a phone number.\n' })),
    identifier_type: t.Optional(
      t.UnionEnum(['email_address', 'phone_number', 'web3_wallet'], { default: undefined }),
    ),
    instance_id: t.Optional(t.String()),
    created_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of creation\n',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of last update.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BlocklistIdentifierSchema = t.Object(
  {
    object: t.Optional(
      t.Literal('blocklist_identifier', {
        description:
          "String representing the object's type. Objects of the same type share the same value.\n",
      }),
    ),
    id: t.Optional(t.String()),
    identifier: t.Optional(
      t.String({ description: 'An email address, email domain, phone number or web3 wallet.\n' }),
    ),
    identifier_type: t.Optional(
      t.UnionEnum(['email_address', 'phone_number', 'web3_wallet'], { default: undefined }),
    ),
    instance_id: t.Optional(t.String()),
    created_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of creation\n',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of last update.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BlocklistIdentifiersSchema = t.Object(
  {
    data: t.Array(BlocklistIdentifierSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of blocklist identifiers\n',
    }),
  },
  { additionalProperties: false },
)

export const ActorTokenSchema = t.Object(
  {
    object: t.Literal('actor_token'),
    id: t.String(),
    status: t.UnionEnum(['pending', 'accepted', 'revoked'], { default: undefined }),
    user_id: t.String(),
    actor: t.Object({}),
    token: t.Optional(t.String()),
    url: t.Optional(t.String()),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
  },
  { additionalProperties: false },
)

export const CNameTargetSchema = t.Object(
  {
    host: t.String(),
    value: t.String(),
    required: t.Boolean({
      description:
        'Denotes whether this CNAME target is required to be set in order for the domain to be considered deployed.\n',
    }),
  },
  { additionalProperties: false },
)

export const DNSTargetSchema = t.Object(
  {
    host: t.String(),
    value: t.String(),
    record_type: t.UnionEnum(['CNAME', 'TXT'], { default: undefined }),
    automation_disposition: t.Optional(
      t.UnionEnum(['already_satisfied', 'safe_to_create', 'manual_resolution_required'], {
        default: undefined,
      }),
    ),
    required: t.Boolean({
      description:
        'Denotes whether this DNS target is required to be set in order for the domain to be considered deployed.\n',
    }),
  },
  { additionalProperties: false },
)

export const DomainSchema = t.Object({
  object: t.Literal('domain'),
  id: t.String(),
  name: t.String(),
  is_satellite: t.Boolean(),
  frontend_api_url: t.String(),
  accounts_portal_url: t.Optional(
    t.Union([t.String({ description: 'Null for satellite domains.\n' }), t.Null()]),
  ),
  proxy_url: t.Optional(t.Union([t.String(), t.Null()])),
  development_origin: t.String(),
  cname_targets: t.Optional(
    t.Union([
      t.Array(CNameTargetSchema, {
        description: 'Legacy CNAME-only DNS targets. Prefer `dns_targets` when present.',
      }),
      t.Null(),
    ]),
  ),
  dns_targets: t.Optional(
    t.Union([
      t.Array(DNSTargetSchema, {
        description:
          'The complete typed DNS contract. Consumers should use this field instead of merging it with `cname_targets`.\n',
      }),
      t.Null(),
    ]),
  ),
})

export const DomainsSchema = t.Object(
  {
    data: t.Array(DomainSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of domains\n',
    }),
  },
  { additionalProperties: false },
)

export const InstanceSchema = t.Object({
  object: t.Literal('instance', {
    description:
      "String representing the object's type. Objects of the same type share the same value.",
  }),
  id: t.String(),
  environment_type: t.String({ example: 'development' }),
  allowed_origins: t.Union([
    t.Array(t.String(), { example: ['http://localhost:3000', 'https://some-domain'] }),
    t.Null(),
  ]),
  allowed_subdomains: t.Array(t.String(), {
    example: ['app.example.com', '*.preview.example.com'],
    description:
      "Subdomains of the instance's own domains that may originate requests, when the subdomain allowlist is enabled. Production instances only; always empty on a development instance.",
  }),
  subdomain_allowlist_enabled: t.Boolean({
    description:
      "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only; always false on a development instance.",
  }),
  workspace_id: t.Union([
    t.String({
      example: 'org_2abc123def456',
      description:
        "The ID of the Clerk workspace that owns the instance's application. It is null when the application has no owner.",
    }),
    t.Null(),
  ]),
  max_allowed_users: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description:
        "The maximum number of users the instance can hold. Creating a user fails with a `user_quota_exceeded` error once the instance's total user count, as returned by `GET /v1/users/count` without filters, reaches this value. It is null when the instance has no user limit.",
    }),
    t.Null(),
  ]),
})

export const InstanceRestrictionsSchema = t.Object({
  object: t.Literal('instance_restrictions', {
    description:
      "String representing the object's type. Objects of the same type share the same value.",
  }),
  allowlist: t.Boolean(),
  blocklist: t.Boolean(),
  allowlist_blocklist_disabled_on_sign_in: t.Boolean(),
  block_email_subaddresses: t.Boolean(),
  block_disposable_email_domains: t.Boolean(),
})

export const InstanceProtectSchema = t.Object({
  object: t.Literal('instance_protect'),
  rules_enabled: t.Boolean({
    description:
      'Whether Protect rules are enforced on this instance. False does not mean the instance is outside Protect — by default it is still evaluated in shadow, where rules are scored and recorded but never block.',
  }),
  specter_enabled: t.Readonly(
    t.Boolean({
      description:
        'Whether Device Intelligence is enabled. Managed automatically or by Clerk support.',
      readOnly: true,
    }),
  ),
  checks_bypassed: t.Boolean({
    description:
      'Whether the instance has opted out of the Protect prerequisite checks, asserting its setup already meets the requirements.',
  }),
  checks_verified: t.Boolean({
    description:
      "Whether the Protect system has verified the instance's prerequisite checks. Protect rules are gated on checks being verified, bypassed or exempt.",
  }),
  checks_exempt: t.Boolean({
    description:
      'Whether the instance was created into Protect and so was never subject to the prerequisite checks at all.',
  }),
})

export const InstanceCommunicationSchema = t.Object(
  {
    object: t.Literal('instance_communication'),
    blocked_country_codes: t.Array(t.String(), {
      description:
        "ISO 3166-1 alpha-2 country codes that are blocked for SMS delivery on this instance. Codes that aren't recognized are silently dropped.",
    }),
  },
  { description: 'Per-instance SMS communication settings, including the SMS country blocklist.' },
)

export const OAuthApplicationSettingsSchema = t.Object({
  object: t.Literal('oauth_application_settings', {
    description:
      "String representing the object's type. Objects of the same type share the same value.",
  }),
  dynamic_oauth_client_registration: t.Boolean({
    description:
      'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
  }),
  dynamic_client_allowed_scopes: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
      }),
      t.Null(),
    ]),
  ),
  default_scopes: t.Union([
    t.Array(t.String(), {
      uniqueItems: true,
      description:
        'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Contains built-in keys and custom catalog keys. Null means Clerk-provided defaults. `advertised` does not affect eligibility. An empty input array is stored and returned as null.\n',
    }),
    t.Null(),
  ]),
  oauth_jwt_access_tokens: t.Boolean({
    description:
      'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
  }),
  aud_claim_enabled: t.Boolean({
    description:
      'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
  }),
  aud_claim_refresh_backfill_enabled: t.Boolean({
    description:
      'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
  }),
  pkce_required: t.Boolean({
    description:
      'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
  }),
  revoke_oauth_grants_on_session_end: t.Boolean({
    description:
      "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
  }),
  client_id_metadata_documents_advertised: t.Boolean({
    description:
      'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
  }),
  client_id_metadata_documents_only_allow_pre_registered_clients: t.Boolean({
    description:
      'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
  }),
  client_id_metadata_documents_block_implicitly_allowed_clients: t.Boolean({
    description:
      'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
  }),
})

export const OrganizationSettingsSchema = t.Object(
  {
    object: t.Literal('organization_settings', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    enabled: t.Boolean(),
    max_allowed_memberships: t.Integer({ maximum: 9007199254740991 }),
    max_allowed_roles: t.Integer({ maximum: 9007199254740991 }),
    max_role_sets_allowed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    max_allowed_domains: t.Integer({ maximum: 9007199254740991 }),
    max_allowed_permissions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'max_allowed_permissions is now a no-op, as permissions are now unlimited',
        deprecated: true,
      }),
    ),
    creator_role: t.String({
      description: 'The role key that a user will be assigned after creating an organization.',
    }),
    admin_delete_enabled: t.Boolean({
      description:
        'The default for whether an admin can delete an organization with the Frontend API.',
    }),
    domains_enabled: t.Boolean(),
    slug_disabled: t.Optional(t.Boolean()),
    domains_enrollment_modes: t.Array(
      t.UnionEnum(['manual_invitation', 'automatic_invitation', 'automatic_suggestion'], {
        default: undefined,
      }),
    ),
    domains_default_role: t.String({
      description:
        'The role key that it will be used in order to create an organization invitation or suggestion.',
    }),
    initial_role_set_key: t.Optional(
      t.Union([
        t.String({
          description: 'The role set key that it will be used to create new organizations.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const SvixURLSchema = t.Object({ svix_url: t.String() }, { additionalProperties: false })

export const JWTTemplateSchema = t.Object(
  {
    object: t.Literal('jwt_template'),
    id: t.String(),
    name: t.String(),
    claims: t.Object({}),
    lifetime: t.Integer({ maximum: 9007199254740991 }),
    allowed_clock_skew: t.Integer({ maximum: 9007199254740991 }),
    custom_signing_key: t.Boolean(),
    signing_algorithm: t.String(),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
  },
  { additionalProperties: false },
)

export const MachineWithoutScopedMachinesSchema = t.Object({
  object: t.Literal('machine'),
  id: t.String({ description: 'Unique identifier for the machine.' }),
  name: t.String({ minLength: 1, maxLength: 255, description: 'The name of the machine.' }),
  instance_id: t.String({ description: 'The ID of the instance this machine belongs to.' }),
  created_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp of creation.',
  }),
  updated_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp of last update.',
  }),
  default_token_ttl: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The default time-to-live (TTL) in seconds for tokens created by this machine.',
      default: 3600,
    }),
  ),
})

export const MachineSchema = t.Intersect([
  MachineWithoutScopedMachinesSchema,
  t.Object({
    scoped_machines: t.Array(MachineWithoutScopedMachinesSchema, {
      description: 'Array of machines this machine has access to.',
    }),
  }),
])

export const MachineScopeSchema = t.Object({
  object: t.Literal('machine_scope'),
  from_machine_id: t.String({
    description: 'The ID of the machine that has access to the target machine.',
  }),
  to_machine_id: t.String({ description: 'The ID of the machine that is being accessed.' }),
  created_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp of creation.',
  }),
})

export const OrganizationsSchema = t.Object(
  {
    data: t.Array(OrganizationSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of organizations\n',
    }),
  },
  { additionalProperties: false },
)

export const ReassignmentMappingsSchema = t.Record(t.String(), t.String(), {
  description: 'Mappings from source role keys to destination role keys for role reassignment',
})

export const OrganizationWithLogoSchema = t.Intersect([
  OrganizationSchema,
  t.Object({
    logo_url: t.Optional(t.String({ deprecated: true })),
    image_url: t.String(),
    has_image: t.Boolean(),
  }),
])

export const OrganizationInvitationSchema = t.Object(
  {
    object: t.Literal('organization_invitation', {
      description:
        "String representing the object's type. Objects of the same type share the same value.\n",
    }),
    id: t.String(),
    email_address: t.String(),
    role: t.String(),
    role_name: t.String(),
    organization_id: t.Optional(t.String()),
    inviter_id: t.Union([t.String(), t.Null()]),
    public_inviter_data: OrganizationInvitationPublicUserDataSchema,
    status: t.Optional(t.String()),
    public_metadata: t.Object({}),
    private_metadata: t.Optional(t.Object({})),
    url: t.Union([t.String(), t.Null()]),
    expires_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of expiration.',
      }),
      t.Null(),
    ]),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.',
    }),
  },
  { additionalProperties: false, description: 'An organization invitation' },
)

export const OrganizationInvitationsSchema = t.Object(
  {
    data: t.Array(OrganizationInvitationSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of organization invitations\n',
    }),
  },
  { additionalProperties: false },
)

export const PermissionSchema = t.Object({
  object: t.Literal('permission'),
  id: t.String(),
  name: t.String(),
  key: t.String(),
  description: t.String(),
  type: t.String(),
  created_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp of creation.\n',
  }),
  updated_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp of last update.\n',
  }),
})

export const RoleSchema = t.Object(
  {
    object: t.Literal('role'),
    id: t.String(),
    name: t.String(),
    key: t.String(),
    description: t.Union([t.String(), t.Null()]),
    is_creator_eligible: t.Boolean({
      description: 'Whether this role is eligible to be an organization creator role',
    }),
    permissions: t.Array(PermissionSchema),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
  },
  { additionalProperties: false },
)

export const RolesSchema = t.Object(
  {
    data: t.Array(RoleSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of roles\n',
    }),
  },
  { additionalProperties: false },
)

export const OrganizationDomainVerificationSchema = t.Object(
  {
    status: t.String({
      description:
        'Status of the verification. It can be `unverified`, `verified`, `failed`, or `expired`.',
    }),
    strategy: t.String({ description: 'Name of the strategy used to verify the domain' }),
    attempts: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'How many attempts have been made to verify the domain',
      }),
      t.Null(),
    ]),
    expire_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of when the verification will expire',
      }),
      t.Null(),
    ]),
    verified_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unix timestamp of when ownership was verified. Only populated on `ownership_verification`; null on `affiliation_verification`.\n',
      }),
      t.Null(),
    ]),
  },
  { description: 'The verification object from an organization domain' },
)

export const OrganizationDomainSchema = t.Object(
  {
    object: t.Literal('organization_domain', {
      description:
        "String representing the object's type. Objects of the same type share the same value. Always `organization_domain`\n",
    }),
    id: t.String({ description: 'Unique identifier for the organization domain' }),
    organization_id: t.String({ description: 'Unique identifier for the organization' }),
    name: t.String({ description: 'Name of the organization domain' }),
    enrollment_mode: t.UnionEnum(
      ['manual_invitation', 'automatic_invitation', 'automatic_suggestion', 'enterprise_sso'],
      { description: 'Mode of enrollment for the domain', default: undefined },
    ),
    affiliation_email_address: t.Union([
      t.String({ description: 'Affiliation email address for the domain, if available.' }),
      t.Null(),
    ]),
    affiliation_verification: t.Union([OrganizationDomainVerificationSchema, t.Null()]),
    ownership_verification: t.Union([OrganizationDomainVerificationSchema, t.Null()]),
    verification: t.Union([OrganizationDomainVerificationSchema, t.Null()]),
    total_pending_invitations: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of pending invitations associated with this domain',
    }),
    total_pending_suggestions: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of pending suggestions associated with this domain',
    }),
    public_organization_data: t.Optional(
      t.Union([OrganizationInvitationPublicOrganizationDataSchema, t.Null()]),
    ),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp when the domain was created',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of the last update to the domain',
    }),
  },
  { description: 'An organization domain' },
)

export const OrganizationDomainsSchema = t.Object(
  {
    data: t.Array(OrganizationDomainSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of organization domains\n',
    }),
  },
  { additionalProperties: false },
)

export const ProxyCheckSchema = t.Object(
  {
    object: t.Literal('proxy_check'),
    id: t.String(),
    domain_id: t.String(),
    last_run_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of last run.\n',
      }),
      t.Null(),
    ]),
    proxy_url: t.String(),
    successful: t.Boolean(),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
  },
  { additionalProperties: false },
)

export const RedirectURLSchema = t.Object(
  {
    object: t.Literal('redirect_url'),
    id: t.String(),
    url: t.String(),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
  },
  { additionalProperties: false },
)

export const SignInTokenSchema = t.Object(
  {
    object: t.Literal('sign_in_token'),
    id: t.String(),
    status: t.UnionEnum(['pending', 'accepted', 'revoked'], { default: undefined }),
    user_id: t.String(),
    token: t.Optional(t.String()),
    url: t.Optional(t.Union([t.String(), t.Null()])),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
  },
  { additionalProperties: false },
)

export const SignUpVerificationSchema = t.Union([
  t.Object({
    next_action: t.Optional(
      t.UnionEnum(['needs_prepare', 'needs_attempt', ''], { default: undefined }),
    ),
    supported_strategies: t.Optional(t.Array(t.String())),
  }),
  t.Null(),
])

export const SignUpVerificationsSchema = t.Object(
  {
    email_address: SignUpVerificationSchema,
    phone_number: SignUpVerificationSchema,
    web3_wallet: SignUpVerificationSchema,
    external_account: t.Union([t.Object({}), t.Null()]),
  },
  { additionalProperties: false },
)

export const SignUpSchema = t.Object(
  {
    object: t.Literal('sign_up_attempt'),
    id: t.String(),
    status: t.UnionEnum(['missing_requirements', 'complete', 'abandoned'], { default: undefined }),
    required_fields: t.Array(t.String()),
    optional_fields: t.Array(t.String()),
    missing_fields: t.Array(t.String()),
    unverified_fields: t.Array(t.String()),
    verifications: SignUpVerificationsSchema,
    username: t.Union([t.String(), t.Null()]),
    email_address: t.Union([t.String(), t.Null()]),
    phone_number: t.Union([t.String(), t.Null()]),
    web3_wallet: t.Union([t.String(), t.Null()]),
    password_enabled: t.Boolean(),
    first_name: t.Union([t.String(), t.Null()]),
    last_name: t.Union([t.String(), t.Null()]),
    unsafe_metadata: t.Optional(t.Object({})),
    public_metadata: t.Optional(t.Object({})),
    custom_action: t.Boolean(),
    external_id: t.Union([t.String(), t.Null()]),
    created_session_id: t.Union([t.String(), t.Null()]),
    created_user_id: t.Union([t.String(), t.Null()]),
    abandon_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1700690400000,
      description: 'Unix timestamp at which the user abandoned the sign up attempt.\n',
    }),
    legal_accepted_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1700690400000,
        description: 'Unix timestamp at which the user accepted the legal requirements.\n',
      }),
      t.Null(),
    ]),
    timezone: t.Optional(
      t.Union([
        t.String({
          example: 'America/New_York',
          description: 'The IANA timezone associated with the sign-up attempt.',
        }),
        t.Null(),
      ]),
    ),
    locale: t.Optional(
      t.Union([
        t.String({
          example: 'en-US',
          description:
            'The user locale preference for the sign-up specified as a BCP-47 language tag.',
        }),
        t.Null(),
      ]),
    ),
    external_account: t.Optional(t.Object({}, { deprecated: true })),
  },
  { additionalProperties: false },
)

export const OAuthApplicationClientIDMetadataDocumentDetailsSchema = t.Object(
  {
    pre_registered: t.Boolean({
      description:
        "True when the client was pre-registered through the Dashboard or the Backend API. False when Clerk provisioned it on the client's first OAuth flow.\n",
    }),
    status: t.UnionEnum(['explicitly_allowed', 'implicitly_allowed', 'blocked'], {
      description:
        'Whether the instance currently admits the client. Pre-registered clients are `explicitly_allowed`. Other clients are `blocked` when the instance blocks implicitly allowed clients, and `implicitly_allowed` otherwise.\n',
      default: undefined,
    }),
    metadata_status: t.UnionEnum(['ok', 'error', 'metadata_unavailable'], {
      description:
        'The outcome of the last metadata document fetch, or `metadata_unavailable` when no fetched document backs the client.\n',
      default: undefined,
    }),
    metadata_fetched_at: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unix timestamp in milliseconds of the last successful metadata document fetch.\n',
      }),
      t.Null(),
    ]),
    metadata_error: t.Union([
      t.String({
        description:
          'Why the last metadata document fetch failed, when `metadata_status` is `error`.\n',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The admission and metadata state of a client identified by a Client ID Metadata Document. Null unless `client_id_metadata_document` is true.\n',
  },
)

export const OAuthApplicationSchema = t.Object({
  object: t.Literal('oauth_application'),
  id: t.String(),
  instance_id: t.String(),
  name: t.String(),
  client_id: t.String(),
  client_uri: t.Union([t.String(), t.Null()]),
  client_image_url: t.Union([
    t.String({
      description:
        "The URL of the application's logo. For a client identified by a Client ID Metadata Document, this is the copy of the document's `logo_uri` that Clerk imports and hosts. Clerk starts the import when the client is registered or first starts an OAuth flow, and this is null until the import finishes.\n",
    }),
    t.Null(),
  ]),
  dynamically_registered: t.Boolean(),
  client_id_metadata_document: t.Boolean({
    description:
      "True when `client_id` is the HTTPS URL of the client's Client ID Metadata Document (CIMD) rather than an identifier Clerk generated. The metadata document defines the client's redirect URIs. Clerk always makes these clients public, with PKCE and the consent screen required.\n",
  }),
  client_id_metadata_document_details: t.Union([
    OAuthApplicationClientIDMetadataDocumentDetailsSchema,
    t.Null(),
  ]),
  consent_screen_enabled: t.Boolean(),
  pkce_required: t.Boolean(),
  audience_uri: t.Union([
    t.String({
      description:
        'The active application audience URI, whose registry identity is permanently reserved to this application.',
    }),
    t.Null(),
  ]),
  token_exchange_enabled: t.Boolean({
    description:
      'Whether this confidential application accepts token exchanges from its active audience.',
  }),
  device_authorization_grant_enabled: t.Boolean(),
  public: t.Boolean(),
  scopes: t.String({
    description:
      'The complete scope ceiling for the OAuth application, as a space-delimited list of built-in and assigned custom scope keys.\n',
  }),
  redirect_uris: t.Array(t.String()),
  callback_url: t.String({
    description: 'Deprecated: Use redirect_uris instead.\n',
    deprecated: true,
  }),
  authorize_url: t.String(),
  token_fetch_url: t.String(),
  user_info_url: t.String(),
  discovery_url: t.String(),
  token_introspection_url: t.String(),
  created_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp of creation.\n',
  }),
  updated_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp of last update.\n',
  }),
})

export const OAuthApplicationsSchema = t.Object(
  {
    data: t.Array(OAuthApplicationSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of OAuth applications\n',
    }),
  },
  { additionalProperties: false },
)

export const OAuthApplicationWithSecretSchema = t.Intersect([
  OAuthApplicationSchema,
  t.Object({ client_secret: t.Optional(t.String({ description: 'Empty if public client.\n' })) }),
])

export const SAMLConnectionAttributeMappingSchema = t.Object(
  { user_id: t.String(), email_address: t.String(), first_name: t.String(), last_name: t.String() },
  { additionalProperties: false },
)

export const SAMLConnectionLoginHintSchema = t.Object(
  {
    mode: t.UnionEnum(['email_address', 'custom_attribute', 'off'], {
      description: 'Controls the login_hint sent to the IdP on SSO sign-in',
      default: undefined,
    }),
    source: t.Optional(
      t.String({
        description:
          'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Configuration for the login_hint sent to the IdP on SSO sign-in',
  },
)

export const SAMLConnectionSchema = t.Union([t.Unknown(), t.Unknown()])

export const SAMLConnectionsSchema = t.Object(
  {
    data: t.Array(SAMLConnectionSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of SAML Connections\n',
    }),
  },
  { additionalProperties: false },
)

export const EnterpriseConnectionSchema = t.Object({
  object: t.Literal('enterprise_connection'),
  id: t.String({ description: 'The enterprise connection ID' }),
  name: t.String({ description: 'The display name of the connection' }),
  provider: t.String(),
  logo_public_url: t.Optional(t.Union([t.String(), t.Null()])),
  active: t.Boolean({ description: 'Whether the enterprise connection is active' }),
  domains: t.Array(t.String(), {
    description: 'Domains associated with the enterprise connection',
  }),
  organization_id: t.Optional(
    t.Union([
      t.String({ description: 'Organization ID when the connection is linked to an organization' }),
      t.Null(),
    ]),
  ),
  sync_user_attributes: t.Optional(
    t.Boolean({ description: "Controls whether to update the user's attributes on each sign-in" }),
  ),
  disable_additional_identifications: t.Optional(
    t.Boolean({
      description:
        'When true, users cannot add additional identifications when using this connection',
    }),
  ),
  allow_organization_account_linking: t.Optional(
    t.Boolean({
      description: 'Whether this connection supports account linking via organization membership',
    }),
  ),
  custom_attributes: t.Optional(
    t.Array(
      t.Object(
        {
          name: t.String({ description: 'Display name for the custom attribute' }),
          key: t.String({
            description:
              "Key used to store the attribute in the user's public/private/unsafe metadata",
          }),
          sso_path: t.Optional(
            t.String({
              description:
                'Path to extract the attribute value from SSO claims (SAML assertions or OIDC claims)',
            }),
          ),
          scim_path: t.Optional(
            t.String({
              description: 'GJSON path to extract the attribute value from SCIM user resources',
            }),
          ),
          directory_path: t.Optional(
            t.String({
              description:
                'GJSON path to extract the attribute value from directory sync user resources. Same value as `scim_path`.',
            }),
          ),
          multi_valued: t.Optional(
            t.Boolean({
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
  saml_connection: t.Optional(
    t.Union([
      t.Object(
        {
          id: t.Optional(t.String({ description: 'SAML connection ID' })),
          name: t.Optional(t.String({ description: 'SAML connection display name' })),
          idp_entity_id: t.Optional(
            t.Union([
              t.String({
                description: 'IdP entity ID (optional, when connection details are loaded)',
              }),
              t.Null(),
            ]),
          ),
          idp_sso_url: t.Optional(
            t.Union([
              t.String({
                description: 'IdP SSO URL (optional, when connection details are loaded)',
              }),
              t.Null(),
            ]),
          ),
          idp_certificate: t.Optional(
            t.Union([
              t.String({
                description:
                  'Primary IdP X.509 signing certificate (optional, when connection details are loaded)',
              }),
              t.Null(),
            ]),
          ),
          idp_certificate_issued_at: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  "Unix timestamp (milliseconds) of the primary certificate's X.509 NotBefore",
              }),
              t.Null(),
            ]),
          ),
          idp_certificate_expires_at: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  "Unix timestamp (milliseconds) of the primary certificate's X.509 NotAfter",
              }),
              t.Null(),
            ]),
          ),
          idp_certificates: t.Optional(
            t.Array(
              t.Object({
                certificate: t.String({
                  description: 'The X.509 certificate, base64 DER without PEM armor',
                }),
                issued_at: t.Union([
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description: 'Unix timestamp (milliseconds) of the X.509 NotBefore',
                  }),
                  t.Null(),
                ]),
                expires_at: t.Union([
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description: 'Unix timestamp (milliseconds) of the X.509 NotAfter',
                  }),
                  t.Null(),
                ]),
              }),
              {
                description:
                  'Every IdP signing certificate the connection trusts, primary first. A SAML response verifies against any of them.\n',
              },
            ),
          ),
          idp_metadata_url: t.Optional(
            t.Union([
              t.String({
                description: 'IdP metadata URL (optional, when connection details are loaded)',
              }),
              t.Null(),
            ]),
          ),
          acs_url: t.Optional(
            t.Union([t.String({ description: 'Assertion Consumer Service URL' }), t.Null()]),
          ),
          sp_entity_id: t.Optional(
            t.Union([t.String({ description: 'Service Provider entity ID' }), t.Null()]),
          ),
          sp_metadata_url: t.Optional(
            t.Union([t.String({ description: 'Service Provider metadata URL' }), t.Null()]),
          ),
          active: t.Optional(t.Boolean({ description: 'Whether the SAML connection is active' })),
          allow_idp_initiated: t.Optional(
            t.Boolean({ description: 'Whether IdP-initiated SSO is allowed' }),
          ),
          allow_subdomains: t.Optional(
            t.Boolean({ description: 'Whether subdomains are allowed for domain matching' }),
          ),
          force_authn: t.Optional(t.Boolean({ description: 'Whether to force re-authentication' })),
          login_hint: t.Optional(
            t.Object(
              {
                mode: t.UnionEnum(['email_address', 'custom_attribute', 'off'], {
                  description: 'Controls the login_hint sent to the IdP on SSO sign-in',
                  default: undefined,
                }),
                source: t.Optional(
                  t.String({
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
      t.Null(),
    ]),
  ),
  oauth_config: t.Optional(
    t.Union([
      t.Object(
        {
          id: t.Optional(t.String({ description: 'OAuth config ID' })),
          name: t.Optional(t.String({ description: 'Custom OIDC provider display name' })),
          provider_key: t.Optional(
            t.String({
              description: 'OAuth provider key (e.g. oidc_custom, oidc_ghe_*, oidc_gitlab_ent_*)',
            }),
          ),
          client_id: t.Optional(t.Union([t.String({ description: 'OAuth client ID' }), t.Null()])),
          discovery_url: t.Optional(
            t.Union([t.String({ description: 'OIDC discovery URL' }), t.Null()]),
          ),
          auth_url: t.Optional(
            t.Union([
              t.String({
                description:
                  'OAuth authorization endpoint URL (present when configured or resolved from discovery)',
              }),
              t.Null(),
            ]),
          ),
          token_url: t.Optional(
            t.Union([
              t.String({
                description:
                  'OAuth token endpoint URL (present when configured or resolved from discovery)',
              }),
              t.Null(),
            ]),
          ),
          user_info_url: t.Optional(
            t.Union([
              t.String({
                description:
                  'OIDC userinfo endpoint URL (present when configured or resolved from discovery)',
              }),
              t.Null(),
            ]),
          ),
          requires_pkce: t.Optional(
            t.Boolean({ description: 'Whether PKCE is required for this OAuth client' }),
          ),
          logo_public_url: t.Optional(
            t.Union([t.String({ description: 'Logo URL for the provider' }), t.Null()]),
          ),
          created_at: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'Unix timestamp in milliseconds when the config was created',
            }),
          ),
          updated_at: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'Unix timestamp in milliseconds when the config was last updated',
            }),
          ),
        },
        { description: 'Present when the enterprise connection uses OIDC or EASIE' },
      ),
      t.Null(),
    ]),
  ),
  created_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp in milliseconds when the connection was created',
  }),
  updated_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp in milliseconds when the connection was last updated',
  }),
})

export const EnterpriseConnectionsSchema = t.Object(
  {
    data: t.Array(EnterpriseConnectionSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of enterprise connections',
    }),
  },
  { additionalProperties: false },
)

export const EnterpriseConnectionTestRunSchema = t.Object(
  {
    id: t.String({ description: 'The test run ID' }),
    status: t.UnionEnum(['pending', 'success', 'failed'], {
      description: 'The status of the test run',
      default: undefined,
    }),
    connection_type: t.UnionEnum(['saml', 'oauth'], {
      description: 'The type of enterprise connection the test run was performed against',
      default: undefined,
    }),
    parsed_user_info: t.Optional(
      t.Union([
        t.Object(
          {
            email_address: t.Optional(t.String()),
            first_name: t.Optional(t.String()),
            last_name: t.Optional(t.String()),
            user_id: t.Optional(t.String()),
          },
          {
            additionalProperties: false,
            description: 'The user information parsed from the IdP response',
          },
        ),
        t.Null(),
      ]),
    ),
    logs: t.Optional(
      t.Array(
        t.Object(
          {
            level: t.String(),
            code: t.Optional(t.String()),
            short_message: t.Optional(t.String()),
            message: t.String(),
          },
          { additionalProperties: false },
        ),
        { description: 'Log entries captured during the test run' },
      ),
    ),
    saml: t.Optional(
      t.Union([
        t.Object(
          {
            saml_request: t.Optional(t.String()),
            saml_response: t.Optional(t.String()),
            relay_state: t.Optional(t.String()),
          },
          {
            additionalProperties: false,
            description: 'SAML-specific metadata, present for SAML connections',
          },
        ),
        t.Null(),
      ]),
    ),
    oauth: t.Optional(
      t.Union([
        t.Object(
          {
            id_token: t.Optional(t.String()),
            access_token: t.Optional(t.String()),
            user_info: t.Optional(t.String()),
          },
          {
            additionalProperties: false,
            description: 'OAuth-specific metadata, present for OIDC connections',
          },
        ),
        t.Null(),
      ]),
    ),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp in milliseconds when the test run was created',
    }),
  },
  { additionalProperties: false },
)

export const EnterpriseConnectionTestRunsSchema = t.Object(
  {
    data: t.Array(EnterpriseConnectionTestRunSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of test runs',
    }),
  },
  { additionalProperties: false },
)

export const EnterpriseConnectionTestRunResponseSchema = t.Object(
  {
    url: t.String({
      description: 'A short-lived URL that can be used to initiate the test run flow',
    }),
  },
  { additionalProperties: false },
)

export const TestingTokenSchema = t.Object({
  object: t.Literal('testing_token'),
  token: t.String({
    example: '1713877200-c_2J2MvPu9PnXcuhbPZNao0LOXqK9A7YrnBn0HmIWxy',
    description:
      'The actual token. This value is meant to be passed in the `__clerk_testing_token` query parameter with requests to the Frontend API.',
  }),
  expires_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1713880800,
    description: "Unix timestamp of the token's expiration time.\n",
  }),
})

export const WaitlistEntrySchema = t.Object(
  {
    object: t.Literal('waitlist_entry'),
    id: t.String(),
    email_address: t.String({ format: 'email' }),
    status: t.UnionEnum(['pending', 'invited', 'rejected', 'completed'], {
      example: 'pending',
      default: undefined,
    }),
    is_locked: t.Optional(
      t.Boolean({
        description:
          'Indicates if the waitlist entry is locked. Locked entries are being processed in a batch action and are unavailable for other actions.\n',
      }),
    ),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of creation.\n',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last update.\n',
    }),
    invitation: t.Optional(t.Union([InvitationSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const PaginatedCommercePlanResponseSchema = t.Object(
  {
    data: t.Array(CommercePlanSchema, { description: 'Array of commerce plans.' }),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of commerce plans.',
    }),
  },
  { additionalProperties: false },
)

export const PaginatedCommerceSubscriptionItemResponseSchema = t.Object(
  {
    data: t.Array(CommerceSubscriptionItemSchema, {
      description: 'Array of commerce subscription items.',
    }),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of commerce subscription items.',
    }),
  },
  { additionalProperties: false },
)

export const ExtendFreeTrialRequestSchema = t.Object(
  {
    extend_to: t.Date({
      example: '2026-01-08T00:00:00Z',
      description:
        'RFC3339 timestamp to extend the free trial to.\nMust be in the future and not more than 365 days from now.',
    }),
  },
  { additionalProperties: false },
)

export const PriceTransitionRequestSchema = t.Object(
  {
    from_price_id: t.String({ description: 'The current price ID of the subscription item.' }),
    to_price_id: t.String({ description: 'The target price ID to transition to.' }),
  },
  { additionalProperties: false },
)

export const BillingPriceResponseSchema = t.Object(
  {
    object: t.Literal('commerce_price', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: t.String({ description: 'Unique identifier for the price.' }),
    plan_id: t.String({ description: 'Unique identifier for the associated plan.' }),
    instance_id: t.String({ description: 'Unique identifier for the instance.' }),
    currency: t.String({ description: 'The currency code (e.g., "USD").' }),
    currency_symbol: t.String({ description: 'The currency symbol (e.g., "$").' }),
    amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The amount in cents for the price.',
    }),
    annual_monthly_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The monthly amount in cents when billed annually.',
    }),
    fee: t.Union([CommerceMoneyResponseSchema, t.Null()]),
    annual_monthly_fee: t.Union([CommerceMoneyResponseSchema, t.Null()]),
    description: t.Optional(
      t.Union([t.String({ description: 'The description of the price.' }), t.Null()]),
    ),
    is_default: t.Boolean({ description: 'Whether this price is the default price for its plan.' }),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (milliseconds) of creation.',
    }),
    supported_billing_periods: t.UnionEnum(['month', 'annual', 'both'], {
      description: 'Which billing periods this price supports.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const CommercePriceTransitionDetailsSchema = t.Object(
  {
    previous_plan: CommercePlanSchema,
    previous_price: BillingPriceResponseSchema,
    effective_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (milliseconds) when the new price takes effect.',
    }),
    effective_mode: t.UnionEnum(['immediate', 'end_of_period'], {
      description: 'When the new price takes effect.',
      default: undefined,
    }),
    next_billing_date: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp (milliseconds) for the next billing date.',
        }),
        t.Null(),
      ]),
    ),
    charged_immediately: t.Boolean({ description: 'Whether an immediate charge was made.' }),
    immediate_charge: t.Optional(t.Union([CommerceMoneyResponseSchema, t.Null()])),
    previous_subscription_item_status: t.UnionEnum(['canceled', 'ended', 'abandoned'], {
      description: 'The status of the previous subscription item after transition.',
      default: undefined,
    }),
    previous_subscription_item_id: t.String({
      description: 'The ID of the previous subscription item.',
    }),
  },
  { additionalProperties: false },
)

export const CommercePriceTransitionResponseSchema = t.Object(
  {
    object: t.Literal('commerce_price_transition', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    subscription_item: CommerceSubscriptionItemSchema,
    transition: CommercePriceTransitionDetailsSchema,
  },
  { additionalProperties: false },
)

export const ApplyCommerceDiscountRequestSchema = t.Object(
  {
    discount_id: t.String({
      description: 'The ID of the discount to apply to the subscription item.',
    }),
  },
  { additionalProperties: false },
)

export const CommerceDiscountRedemptionResponseSchema = t.Object(
  {
    object: t.Literal('commerce_discount_redemption', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
    id: t.String({ description: 'Unique identifier for the discount redemption.' }),
    subscription_item_id: t.String({
      description: 'Unique identifier for the subscription item the discount was applied to.',
    }),
    discount_id: t.String({ description: 'Unique identifier for the discount that was applied.' }),
    name: t.Optional(t.String({ description: 'The display name of the discount.' })),
    source: t.UnionEnum(['promotion', 'manual', 'promo_code'], {
      description: 'How the discount was applied to the subscription item.',
      default: undefined,
    }),
    promo_code: t.Optional(
      t.String({ description: 'The promo code used to redeem the discount, when applicable.' }),
    ),
    effect: t.Optional(
      t.UnionEnum(['percentage', 'fixed_amount'], {
        description: 'The snapshotted discount effect.',
        default: undefined,
      }),
    ),
    percent_off: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Percent off when the effect is percentage.' }),
        t.Null(),
      ]),
    ),
    amount_off: t.Optional(t.Union([CommerceMoneyResponseSchema, t.Null()])),
    amount: t.Optional(t.Union([CommerceMoneyResponseSchema, t.Null()])),
    cycles_remaining: t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Remaining billing cycles the discount applies to. Null means the discount lasts forever.',
      }),
      t.Null(),
    ]),
    cycles_applied: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of billing cycles the discount has already been applied to.',
    }),
    status: t.Optional(
      t.UnionEnum(['active', 'exhausted', 'removed'], {
        description: 'Current status of the discount redemption.',
        default: undefined,
      }),
    ),
    redeemed_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp (in milliseconds) when the discount was redeemed.',
    }),
    redeemed_by: t.Union([
      t.String({
        description: 'Identifier of the actor that redeemed the discount, when available.',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false },
)

export const PermissionsSchema = t.Object(
  {
    data: t.Array(PermissionSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of permissions\n',
    }),
  },
  { additionalProperties: false },
)

export const RoleSetItemSchema = t.Object(
  {
    object: t.Literal('role_set_item'),
    id: t.String({ description: 'The unique identifier of the role' }),
    name: t.String({ description: 'The name of the role' }),
    key: t.String({ description: 'The key of the role (e.g., "org:admin", "org:member")' }),
    description: t.Union([t.String({ description: 'Optional description of the role' }), t.Null()]),
    members_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The number of members assigned to this role within the role set',
        }),
        t.Null(),
      ]),
    ),
    has_members: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Whether this role has any members assigned within the role set',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of role creation',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last role update',
    }),
  },
  { additionalProperties: false, description: 'A role within a role set' },
)

export const RoleSetMigrationSchema = t.Object(
  {
    object: t.Literal('role_set_migration'),
    id: t.String({ description: 'The unique identifier of the migration' }),
    organization_id: t.Optional(
      t.Union([
        t.String({
          description: 'The organization ID if the migration is scoped to a specific organization',
        }),
        t.Null(),
      ]),
    ),
    instance_id: t.String({ description: 'The instance ID this migration belongs to' }),
    source_role_set_id: t.String({
      description: 'The ID of the source role set being migrated from',
    }),
    dest_role_set_id: t.Optional(
      t.Union([
        t.String({ description: 'The ID of the destination role set being migrated to' }),
        t.Null(),
      ]),
    ),
    trigger_type: t.String({
      description: 'What triggered this migration (e.g., "role_set_deletion", "role_removal")',
    }),
    status: t.String({
      description: 'Current status of the migration (e.g., "enqueued", "in_progress", "completed")',
    }),
    migrated_members: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of members that have been migrated so far',
    }),
    mappings: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description: 'Role key mappings from source to destination roles',
        }),
        t.Null(),
      ]),
    ),
    started_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp when the migration started',
        }),
        t.Null(),
      ]),
    ),
    completed_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp when the migration completed',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of migration creation',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last migration update',
    }),
  },
  { additionalProperties: false, description: 'Information about an ongoing role set migration' },
)

export const RoleSetSchema = t.Object(
  {
    object: t.Literal('role_set'),
    id: t.String({ description: 'The unique identifier of the role set' }),
    name: t.String({ description: 'The name of the role set' }),
    key: t.String({ description: 'A unique key for the role set (e.g., "role_set:default")' }),
    description: t.Union([
      t.String({ description: 'Optional description of the role set' }),
      t.Null(),
    ]),
    roles: t.Array(RoleSetItemSchema, { description: 'The list of roles in this role set' }),
    default_role: t.Optional(t.Union([RoleSetItemSchema, t.Null()])),
    creator_role: t.Optional(t.Union([RoleSetItemSchema, t.Null()])),
    type: t.UnionEnum(['initial', 'custom'], {
      description: 'The type of the role set ("initial" or "custom")',
      default: undefined,
    }),
    role_set_migration: t.Optional(t.Union([RoleSetMigrationSchema, t.Null()])),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of role set creation',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of last role set update',
    }),
  },
  {
    additionalProperties: false,
    description:
      'A role set defines a collection of roles that can be assigned to organization members',
  },
)

export const RoleSetsSchema = t.Object(
  {
    data: t.Array(RoleSetSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of role sets',
    }),
  },
  { additionalProperties: false },
)

export const LogApplicationContextSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ description: 'The application ID.' }), t.Null()])),
    name: t.Optional(t.Union([t.String({ description: 'The application name.' }), t.Null()])),
  },
  { description: 'Application context information.' },
)

export const LogDomainContextSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ description: 'The domain ID.' }), t.Null()])),
    name: t.Optional(t.Union([t.String({ description: 'The domain name.' }), t.Null()])),
  },
  { description: 'Domain context information.' },
)

export const LogEnvironmentContextSchema = t.Object(
  {
    type: t.Optional(
      t.Union([
        t.String({ description: 'The environment type (e.g., "development", "production").' }),
        t.Null(),
      ]),
    ),
    application: t.Optional(LogApplicationContextSchema),
    domain: t.Optional(LogDomainContextSchema),
    primary_domain: t.Optional(LogDomainContextSchema),
  },
  { description: 'Environment context for the log event.' },
)

export const LogBrowserContextSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String({ description: 'The browser name.' }), t.Null()])),
    version: t.Optional(t.Union([t.String({ description: 'The browser version.' }), t.Null()])),
  },
  { description: 'Browser information.' },
)

export const LogLocationContextSchema = t.Object(
  {
    city: t.Optional(t.Union([t.String({ description: 'The city name.' }), t.Null()])),
    country: t.Optional(
      t.Union([t.String({ description: 'The country, as recorded for the event.' }), t.Null()]),
    ),
    country_code: t.Optional(
      t.String({
        example: 'US',
        description:
          'The ISO 3166-1 alpha-2 code of `country`. Omitted when the\ncountry cannot be resolved to a known code.',
      }),
    ),
  },
  { description: 'Geographic location information.' },
)

export const LogDeviceContextSchema = t.Object(
  {
    ip_address: t.Optional(
      t.Union([t.String({ description: 'The IP address of the client.' }), t.Null()]),
    ),
    user_agent: t.Optional(
      t.Union([t.String({ description: 'The user agent string of the client.' }), t.Null()]),
    ),
    browser: t.Optional(LogBrowserContextSchema),
    device_type: t.Optional(
      t.Union([
        t.String({ description: 'The type of device (e.g., "desktop", "mobile", "tablet").' }),
        t.Null(),
      ]),
    ),
    is_mobile: t.Optional(
      t.Union([t.Boolean({ description: 'Whether the device is a mobile device.' }), t.Null()]),
    ),
    location: t.Optional(LogLocationContextSchema),
    clerk_js_version: t.Optional(
      t.Union([t.String({ description: 'The version of Clerk.js used by the client.' }), t.Null()]),
    ),
    is_native: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether the client is a native application.' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Device information for the log event.' },
)

export const LogContextSchema = t.Object(
  {
    environment: t.Optional(LogEnvironmentContextSchema),
    device: t.Optional(LogDeviceContextSchema),
  },
  { description: 'Context information about the environment and device where the event occurred.' },
)

export const LogSchema = t.Object(
  {
    object: t.String({
      example: 'log',
      description: 'String representing the object\'s type. Always "log".',
    }),
    id: t.String({ format: 'uuid', description: 'Unique identifier for the log event.' }),
    event_time: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The timestamp when the event occurred (Unix timestamp in milliseconds).',
    }),
    actor: t.String({
      description:
        'The ID of whoever triggered the event. `actor_type` says what kind\nof principal it is: an end user, a Clerk Dashboard user, an\ninstance key, an API key, an integration, or Clerk itself. In an\nimpersonated session, it is the impersonated user and\n`impersonator` holds whoever started the impersonation.',
    }),
    actor_type: t.Optional(
      t.String({
        example: 'dashboard_user',
        description:
          'The kind of principal the `actor` identifies, classified when the\nevent was recorded: `user` (an end user of your application),\n`dashboard_user` (a member of your Clerk Dashboard workspace),\n`instance_key`, `api_key`, `integration`, or `clerk_system`.',
      }),
    ),
    impersonator: t.Optional(
      t.Union([
        t.Object(
          {
            user_id: t.Optional(
              t.Union([t.String({ description: 'The user ID of the impersonator.' }), t.Null()]),
            ),
          },
          { description: 'The impersonator that performed the action.' },
        ),
        t.Null(),
      ]),
    ),
    subject: t.String({
      description:
        "The ID of the resource the event is about, such as a user or an\norganization. A change to a child record, such as an email address\nor a membership, uses the ID of its parent user or organization.\nEvents that affect several resources use their lowest common\nparent, and side effects use the primary resource's subject. The\ninstance ID is used when nothing more specific applies.\nEvents in the same flow can have different subjects; use\n`group_id` to follow a flow.",
    }),
    type: t.String({ description: 'The type of the log event.' }),
    client_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The client ID of the request. Set on FAPI requests, unset on BAPI requests.',
        }),
        t.Null(),
      ]),
    ),
    source: t.Union([
      t.String({ description: 'The source service that generated the event.' }),
      t.Null(),
    ]),
    session_id: t.Optional(
      t.Union([
        t.String({ description: 'The ID of the session the event occurred in, if any.' }),
        t.Null(),
      ]),
    ),
    trace_id: t.String({ description: 'Trace ID for distributed tracing (32 hex characters).' }),
    span_id: t.String({ description: 'Span ID for distributed tracing (16 hex characters).' }),
    parent_span_id: t.Optional(
      t.Union([t.String({ description: 'Parent span ID for hierarchical tracing.' }), t.Null()]),
    ),
    event_context: LogContextSchema,
    group_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the event group (a flow such as a sign-in) the event\nbelongs to, e.g. a sign-in ID. Null for an event outside any group.',
        }),
        t.Null(),
      ]),
    ),
    group_type: t.Optional(
      t.Union([
        t.String({
          description:
            'The kind of event group the event belongs to, e.g. `sign_in`. Null for an event outside any group.',
        }),
        t.Null(),
      ]),
    ),
    group_started_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            "When the event's group started (Unix timestamp in milliseconds). Null for an event outside any group.",
        }),
        t.Null(),
      ]),
    ),
    payload: t.Optional(
      t.Object(
        {},
        {
          description:
            "Present only when the request selected payload fields via\n`payload_fields`. Partial by construction: contains just the\nrequested fields, keyed by their dot-paths, with fields absent\nfrom this event's payload omitted (an empty object when the\nevent carries none of them). Use the single-event endpoint for\nthe full payload.",
        },
      ),
    ),
  },
  { description: 'A log entry representing a recorded event.' },
)

export const LogGroupSchema = t.Object(
  {
    object: t.Literal('log_group', {
      description: 'String representing the object\'s type. Always "log_group".',
    }),
    group_id: t.String({ description: "The group's ID, e.g. a sign-in ID." }),
    group_type: t.String({ description: 'The kind of flow the group collects, e.g. `sign_in`.' }),
    started_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'When the flow started (Unix timestamp in milliseconds). The list sorts groups by it.',
    }),
    event_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of events in the group.',
    }),
    matched_event_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "How many of the group's events matched the request's event filters. Present only when event filters were applied.",
      }),
    ),
    status: t.Union([
      t.String({
        description:
          'How the flow ended: `completed`, `failed`, or `abandoned` when\nnothing concluded it before its abandon deadline passed (a\nsign-in or sign-up nobody finished). Null while the flow is still\ngoing.',
      }),
      t.Null(),
    ]),
    status_label: t.Union([
      t.String({ description: 'A display label for `status`. Null when `status` is.' }),
      t.Null(),
    ]),
    subject: t.String({
      description:
        "Who the flow is about: the user ID of the latest event in the\ngroup whose subject is a user, or, when the flow never\nidentified a user, the first event's subject (usually the\ninstance ID). Unlike `first_event.subject`, it names the user\neven when the flow started before the user was known.",
    }),
    first_event: t.Union([LogSchema, t.Null()]),
    events: t.Array(LogSchema, {
      description:
        "The group's first events, oldest first. Only events matching the request's event filters when any were applied.",
    }),
    has_more_events: t.Boolean({
      description:
        'Whether the group has more events than `events` holds. Load them from the group events endpoint.',
    }),
    events_cursor: t.Union([
      t.String({
        description:
          'When `has_more_events` is true, the `starting_after` to pass to the group events endpoint to load the rest. Null otherwise.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'An event group in the grouped log list: the events of one flow, such\nas a sign-in, shown as a single item.',
  },
)

export const LogSchemaFieldSchema = t.Object(
  {
    path: t.String({
      example: 'user_id',
      description:
        "The field's dot-path (nested fields use dots, e.g.\n`captcha_attempt_payload.provider`) — the exact string\n`payload_filter` and `payload_fields` accept.",
    }),
    type: t.UnionEnum(['string', 'boolean', 'integer', 'number'], {
      description: "The field's data type.",
      default: undefined,
    }),
    optional: t.Boolean({
      description:
        'Whether the field is optional in the payload. Note that even\nnon-optional fields can be absent from a stored event when they\nheld their zero value at record time.',
    }),
    enum: t.Optional(
      t.Array(t.String(), {
        description:
          'The accepted values, present for enum-backed fields (which have\ntype `string`).',
      }),
    ),
  },
  { description: 'One payload field, addressed by dot-path.' },
)

export const LogSchemaSchema = t.Object(
  {
    object: t.String({
      example: 'log_schema',
      description: 'String representing the object\'s type. Always "log_schema".',
    }),
    event_type: t.String({
      example: 'sign_in.completed',
      description:
        'The event type this schema describes: a concrete type\n(`sign_in.completed`) or a trailing-`*` wildcard (`sign_in.*`).\nA bare family name in the request (`sign_in`) is normalized to\nits wildcard form here.',
    }),
    description: t.Optional(
      t.String({
        example: 'Sign in was completed',
        description:
          'Human-readable description of the event type. Present only for\nconcrete types.',
      }),
    ),
    severity: t.Optional(
      t.String({
        example: 'success',
        description:
          'Severity of the event type (e.g. `info`, `success`,\n`warning_external`). Present only for concrete types.',
      }),
    ),
    docs_group: t.Optional(
      t.String({
        example: 'Sign-in events',
        description:
          'The documentation group the event type belongs to. Present only\nfor concrete types.',
      }),
    ),
    matched_event_types: t.Optional(
      t.Array(t.String(), {
        description:
          'The concrete event types a wildcard expanded to. Present only\nfor wildcard lookups, whose `fields` are the intersection across\nthese types.',
      }),
    ),
    fields: t.Array(LogSchemaFieldSchema),
  },
  {
    description:
      'The payload schema of a log event type: the fields its payload\ncarries, addressed by the dot-paths that `payload_filter` and\n`payload_fields` accept. Field entries use JSON Schema vocabulary\n(`type` is the data type, `enum` the accepted values); the event\ntype identifier lives in `event_type`.',
  },
)

export const LogSchemaListSchema = t.Object(
  {
    object: t.String({
      example: 'list',
      description: 'String representing the object\'s type. Always "list".',
    }),
    data: t.Array(LogSchemaSchema, {
      description:
        'One schema per concrete event type, each the same as the\nresponse to a lookup by that type.',
    }),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of event type schemas in the list.',
    }),
  },
  {
    description:
      'The schema of every log event type the instance can see, sorted by\n`event_type`. Not paginated.',
  },
)

export const LogWithPayloadSchema = t.Intersect(
  [
    LogSchema,
    t.Object({ payload: t.Object({}, { description: 'Additional event-specific data.' }) }),
  ],
  {
    description:
      'A log entry with the full event payload. Returned by the\nsingle-event endpoint. List responses use Log, whose payload is\nabsent unless specific fields were requested via `payload_fields`.',
  },
)
