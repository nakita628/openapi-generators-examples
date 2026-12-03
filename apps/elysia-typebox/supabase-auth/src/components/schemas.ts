import { t } from 'elysia'

export const GoTrueSecuritySchema = t.Object(
  { captcha_token: t.Optional(t.String()) },
  {
    description:
      'Use this property to pass a CAPTCHA token only if you have enabled CAPTCHA protection.\n',
  },
)

export const ErrorSchemaSchema = t.Object({
  error: t.Optional(
    t.String({
      description:
        'Certain responses will contain this property with the provided values.\n\nUsually one of these:\n  - invalid_request\n  - unauthorized_client\n  - access_denied\n  - server_error\n  - temporarily_unavailable\n  - unsupported_otp_type',
    }),
  ),
  error_description: t.Optional(
    t.String({
      description:
        'Certain responses that have an `error` property may have this property which describes the error.\n',
    }),
  ),
  code: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 400,
      description: 'The HTTP status code. Usually missing if `error` is present.\n',
    }),
  ),
  msg: t.Optional(
    t.String({
      description:
        'A basic message describing the problem with the request. Usually missing if `error` is present.\n',
    }),
  ),
  error_code: t.Optional(
    t.String({ description: 'A short code used to describe the class of error encountered.\n' }),
  ),
  weak_password: t.Optional(
    t.Object(
      {
        reasons: t.Optional(
          t.Array(t.UnionEnum(['length', 'characters', 'pwned'], { default: undefined })),
        ),
      },
      {
        description:
          'Only returned on the `/signup` endpoint if the password used is too weak. Inspect the `reasons` and `msg` property to identify the causes.\n',
      },
    ),
  ),
})

export const MFAFactorSchemaSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid' })),
    status: t.Optional(t.String({ description: 'Usually one of:\n- verified\n- unverified' })),
    friendly_name: t.Optional(t.String()),
    factor_type: t.Optional(
      t.String({ description: 'Usually one of:\n- totp\n- phone\n- webauthn\n- recovery_code' }),
    ),
    webauthn_credential: t.Optional(t.String()),
    phone: t.Optional(t.Union([t.String(), t.Null()])),
    created_at: t.Optional(t.Date()),
    updated_at: t.Optional(t.Date()),
    last_challenged_at: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { description: 'Represents a MFA factor.' },
)

export const IdentitySchemaSchema = t.Object({
  identity_id: t.Optional(t.String({ format: 'uuid' })),
  id: t.Optional(t.String({ format: 'uuid' })),
  user_id: t.Optional(t.String({ format: 'uuid' })),
  identity_data: t.Optional(t.Object({})),
  provider: t.Optional(t.String()),
  last_sign_in_at: t.Optional(t.Date()),
  created_at: t.Optional(t.Date()),
  updated_at: t.Optional(t.Date()),
  email: t.Optional(t.String({ format: 'email' })),
})

export const UserSchemaSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid' })),
    aud: t.Optional(t.String({ deprecated: true })),
    role: t.Optional(t.String()),
    email: t.Optional(
      t.String({
        description:
          "User's primary contact email. In most cases you can uniquely identify a user by their email address, but not in all cases.",
      }),
    ),
    email_confirmed_at: t.Optional(t.Date()),
    phone: t.Optional(
      t.String({
        description:
          "User's primary contact phone number. In most cases you can uniquely identify a user by their phone number, but not in all cases.",
      }),
    ),
    phone_confirmed_at: t.Optional(t.Date()),
    confirmation_sent_at: t.Optional(t.Date()),
    confirmed_at: t.Optional(t.Date()),
    recovery_sent_at: t.Optional(t.Date()),
    new_email: t.Optional(t.String({ format: 'email' })),
    email_change_sent_at: t.Optional(t.Date()),
    new_phone: t.Optional(t.String()),
    phone_change_sent_at: t.Optional(t.Date()),
    reauthentication_sent_at: t.Optional(t.Date()),
    last_sign_in_at: t.Optional(t.Date()),
    app_metadata: t.Optional(t.Object({})),
    user_metadata: t.Optional(t.Object({})),
    factors: t.Optional(t.Array(MFAFactorSchemaSchema)),
    identities: t.Optional(t.Array(IdentitySchemaSchema)),
    banned_until: t.Optional(t.Date()),
    created_at: t.Optional(t.Date()),
    updated_at: t.Optional(t.Date()),
    deleted_at: t.Optional(t.Date()),
    is_anonymous: t.Optional(t.Boolean()),
  },
  { description: 'Object describing the user related to the issued access and refresh tokens.' },
)

export const SAMLAttributeMappingSchemaSchema = t.Object({ keys: t.Optional(t.Object({})) })

export const SSOProviderSchemaSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  sso_domains: t.Optional(
    t.Array(t.Object({ domain: t.Optional(t.String({ format: 'hostname' })) })),
  ),
  saml: t.Optional(
    t.Object({
      entity_id: t.Optional(t.String()),
      metadata_xml: t.Optional(t.String()),
      metadata_url: t.Optional(t.String()),
      attribute_mapping: t.Optional(SAMLAttributeMappingSchemaSchema),
      dedicated_scope: t.Optional(
        t.Boolean({
          description:
            "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
        }),
      ),
    }),
  ),
})

export const AccessTokenResponseSchemaSchema = t.Object({
  access_token: t.Optional(
    t.String({ description: 'A valid JWT that will expire in `expires_in` seconds.' }),
  ),
  refresh_token: t.Optional(
    t.String({
      description:
        'An opaque string that can be used once to obtain a new access and refresh token.',
    }),
  ),
  token_type: t.Optional(
    t.String({
      description: 'What type of token this is. Only `bearer` returned, may change in the future.',
    }),
  ),
  expires_in: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of seconds after which the `access_token` should be renewed by using the refresh token with the `refresh_token` grant type.',
    }),
  ),
  expires_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'UNIX timestamp after which the `access_token` should be renewed by using the refresh token with the `refresh_token` grant type.',
    }),
  ),
  weak_password: t.Optional(
    t.Object(
      {
        reasons: t.Optional(
          t.Array(t.UnionEnum(['length', 'characters', 'pwned'], { default: undefined })),
        ),
        message: t.Optional(t.String()),
      },
      {
        description:
          'Only returned on the `/token?grant_type=password` endpoint. When present, it indicates that the password used is weak. Inspect the `reasons` and/or `message` properties to identify why.',
      },
    ),
  ),
  user: t.Optional(UserSchemaSchema),
})

export const MFARecoveryCodesStatusSchemaSchema = t.Object(
  {
    id: t.Optional(
      t.String({ format: 'uuid', description: "ID of the user's `recovery_code` factor." }),
    ),
    type: t.Optional(t.String({ description: 'Always `recovery_code`.' })),
    total: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'Number of codes in the current set.',
      }),
    ),
    remaining: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 9,
        description: 'Number of codes in the current set that have not been used yet.',
      }),
    ),
  },
  {
    description: "Enrollment status of the user's MFA recovery codes. Never contains code values.",
  },
)

export const MFARecoveryCodesSchemaSchema = t.Object(
  {
    id: t.Optional(
      t.String({ format: 'uuid', description: "ID of the user's `recovery_code` factor." }),
    ),
    type: t.Optional(t.String({ description: 'Always `recovery_code`.' })),
    friendly_name: t.Optional(t.String({ example: 'Recovery codes' })),
    total: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'Number of codes in the set.',
      }),
    ),
    codes: t.Optional(
      t.Array(t.String({ example: 'k4m9x7qp2ab8ht3z' }), {
        description:
          'The plaintext single-use codes in canonical form (16 characters by default). Show them to the user once.\n',
      }),
    ),
  },
  {
    description:
      'A freshly generated set of MFA recovery codes. Returned only by `POST /factors/recovery-codes` and `POST /factors/recovery-codes/regenerate`; the codes cannot be retrieved afterwards.\n',
  },
)

export const TOTPPhoneChallengeResponseSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '14c1560e-2749-4522-bb62-d1458451830a',
    description: 'ID of the challenge.',
  }),
  type: t.UnionEnum(['totp', 'phone'], {
    description: 'Type of the challenge.',
    default: undefined,
  }),
  expires_at: t.Integer({
    maximum: 9007199254740991,
    example: 1674840917,
    description: 'UNIX seconds of the timestamp past which the challenge should not be verified.',
  }),
})

export const PublicKeyCredentialDescriptorSchema = t.Object({
  type: t.Literal('public-key', { description: 'Credential type' }),
  id: t.String({ pattern: '^[A-Za-z0-9_-]*$', description: 'Credential ID' }),
  transports: t.Optional(
    t.Array(t.UnionEnum(['usb', 'nfc', 'ble', 'internal', 'hybrid'], { default: undefined }), {
      description: 'Supported transports for this credential',
    }),
  ),
})

export const CredentialCreationOptionsSchema = t.Object(
  {
    rp: t.Object({
      id: t.String({ description: 'Relying Party ID (usually the domain)' }),
      name: t.String({ description: 'Human-readable Relying Party name' }),
    }),
    user: t.Object({
      id: t.Union([t.String({ pattern: '^[A-Za-z0-9_-]*$' }), t.String()], {
        description: 'User handle (opaque byte sequence, base64url encoded string or raw bytes)',
      }),
      name: t.String({ description: 'User account identifier (e.g., username or email)' }),
      displayName: t.String({ description: 'Human-readable user display name' }),
    }),
    challenge: t.String({
      pattern: '^[A-Za-z0-9_-]*$',
      description: 'A challenge to be signed by the authenticator',
    }),
    pubKeyCredParams: t.Array(
      t.Object({
        type: t.Literal('public-key'),
        alg: t.Integer({
          maximum: 9007199254740991,
          description: 'COSE algorithm identifier (e.g., -7 for ES256, -257 for RS256)',
        }),
      }),
      { description: 'List of supported public key algorithms' },
    ),
    timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Time (in milliseconds) that the caller is willing to wait for the call to complete',
      }),
    ),
    excludeCredentials: t.Optional(
      t.Array(PublicKeyCredentialDescriptorSchema, {
        description: 'List of credentials to exclude (prevent re-registration)',
      }),
    ),
    authenticatorSelection: t.Optional(
      t.Object({
        authenticatorAttachment: t.Optional(
          t.UnionEnum(['platform', 'cross-platform'], {
            description: 'Preferred authenticator type',
            default: undefined,
          }),
        ),
        requireResidentKey: t.Optional(
          t.Boolean({
            description: 'Whether to require a resident key (deprecated, use residentKey)',
          }),
        ),
        residentKey: t.Optional(
          t.UnionEnum(['required', 'preferred', 'discouraged'], {
            description: 'Resident key requirement',
            default: undefined,
          }),
        ),
        userVerification: t.Optional(
          t.UnionEnum(['required', 'preferred', 'discouraged'], {
            description: 'User verification requirement',
            default: undefined,
          }),
        ),
      }),
    ),
    attestation: t.Optional(
      t.UnionEnum(['none', 'indirect', 'direct', 'enterprise'], {
        description: 'Attestation conveyance preference',
        default: undefined,
      }),
    ),
    attestationFormats: t.Optional(
      t.Array(t.String(), { description: 'Preferred attestation statement formats' }),
    ),
    hints: t.Optional(
      t.Array(t.UnionEnum(['security-key', 'client-device', 'hybrid'], { default: undefined }), {
        description: 'Hints for the browser about what types of authenticators to show',
      }),
    ),
    extensions: t.Optional(t.Object({}, { description: 'WebAuthn extensions to enable' })),
  },
  { description: 'PublicKeyCredentialCreationOptions for WebAuthn registration' },
)

export const CredentialRequestOptionsSchema = t.Object(
  {
    challenge: t.String({
      pattern: '^[A-Za-z0-9_-]*$',
      description: 'A challenge to be signed by the authenticator',
    }),
    timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Time (in milliseconds) that the caller is willing to wait for the call to complete',
      }),
    ),
    rpId: t.Optional(t.String({ description: 'Relying Party ID' })),
    allowCredentials: t.Optional(
      t.Array(PublicKeyCredentialDescriptorSchema, {
        description: 'List of acceptable credentials for authentication',
      }),
    ),
    userVerification: t.Optional(
      t.UnionEnum(['required', 'preferred', 'discouraged'], {
        description: 'User verification requirement',
        default: undefined,
      }),
    ),
    hints: t.Optional(
      t.Array(t.UnionEnum(['security-key', 'client-device', 'hybrid'], { default: undefined }), {
        description: 'Hints for the browser about what types of authenticators to show',
      }),
    ),
    extensions: t.Optional(t.Object({}, { description: 'WebAuthn extensions to enable' })),
  },
  { description: 'PublicKeyCredentialRequestOptions for WebAuthn authentication' },
)

export const WebAuthnChallengeResponseSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '14c1560e-2749-4522-bb62-d1458451830a',
    description: 'ID of the challenge.',
  }),
  type: t.Literal('webauthn', { description: 'Type of the challenge.' }),
  expires_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1674840917,
      description: 'UNIX seconds of the timestamp past which the challenge should not be verified.',
    }),
  ),
  webauthn: t.Union([
    t.Object({
      type: t.Literal('create', { description: 'Credential creation operation' }),
      credential_options: t.Object({ publicKey: CredentialCreationOptionsSchema }),
    }),
    t.Object({
      type: t.Literal('request', { description: 'Credential request operation' }),
      credential_options: t.Object({ publicKey: CredentialRequestOptionsSchema }),
    }),
  ]),
})

export const OAuthClientSchemaSchema = t.Object(
  {
    client_id: t.Optional(t.String({ description: 'Unique client identifier' })),
    client_name: t.Optional(
      t.String({ description: 'Human-readable name of the client application' }),
    ),
    client_secret: t.Optional(
      t.String({
        description:
          'Client secret for confidential clients (only returned on registration/regeneration)',
      }),
    ),
    client_type: t.Optional(
      t.UnionEnum(['public', 'confidential'], {
        description: 'Type of the client',
        default: undefined,
      }),
    ),
    token_endpoint_auth_method: t.Optional(
      t.UnionEnum(['none', 'client_secret_basic', 'client_secret_post'], {
        description: 'Authentication method for the token endpoint',
        default: undefined,
      }),
    ),
    registration_type: t.Optional(
      t.UnionEnum(['dynamic', 'manual'], {
        description: 'Registration type of the client',
        default: undefined,
      }),
    ),
    client_uri: t.Optional(
      t.String({ format: 'uri', description: "URL of the client application's homepage" }),
    ),
    logo_uri: t.Optional(
      t.String({ format: 'uri', description: "URL of the client application's logo" }),
    ),
    redirect_uris: t.Optional(
      t.Array(t.String({ format: 'uri' }), {
        description: 'Array of redirect URIs used by the client',
      }),
    ),
    grant_types: t.Optional(
      t.Array(t.UnionEnum(['authorization_code', 'refresh_token'], { default: undefined }), {
        description: 'OAuth grant types the client is authorized to use',
      }),
    ),
    response_types: t.Optional(
      t.Array(t.Literal('code'), { description: 'OAuth response types the client can use' }),
    ),
    scope: t.Optional(t.String({ description: 'Space-separated list of scope values' })),
    created_at: t.Optional(t.Date()),
    updated_at: t.Optional(t.Date()),
  },
  { description: 'Represents an OAuth 2.1 client' },
)

export const CustomOAuthProviderSchemaSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Unique provider identifier' }),
    provider_type: t.UnionEnum(['oauth2', 'oidc'], {
      description: 'Type of OAuth provider',
      default: undefined,
    }),
    identifier: t.String({
      pattern: '^custom:[a-zA-Z0-9_-]+$',
      example: 'custom:mycompany',
      description: "Unique identifier for the provider (must start with 'custom:' prefix)",
    }),
    name: t.String({
      example: 'My Company SSO',
      description: 'Human-readable name of the provider',
    }),
    client_id: t.String({ description: 'OAuth client ID' }),
    client_auth_method: t.Optional(
      t.UnionEnum(['client_secret', 'private_key_jwt'], {
        description:
          "How the server authenticates to the provider's token endpoint. The client secret itself is never returned.",
        default: undefined,
      }),
    ),
    client_assertion_audience: t.Optional(
      t.String({
        description: 'Override for the aud claim of client assertions. Omitted when not set.',
      }),
    ),
    acceptable_client_ids: t.Optional(
      t.Array(t.String(), { description: 'Additional acceptable client IDs for token validation' }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        example: ['openid', 'email', 'profile'],
        description: "OAuth scopes to request (OIDC providers will automatically include 'openid')",
      }),
    ),
    pkce_enabled: t.Optional(
      t.Boolean({
        description: 'Whether PKCE (Proof Key for Code Exchange) is enabled',
        default: true,
      }),
    ),
    attribute_mapping: t.Optional(
      t.Object(
        {},
        {
          example: { email: 'user_email', name: 'full_name' },
          description: 'Maps provider claims to user attributes',
        },
      ),
    ),
    custom_claims_allowlist: t.Optional(
      t.Array(t.String(), {
        example: ['groups', 'org_id'],
        description:
          "Raw IdP claim keys copied verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
      }),
    ),
    authorization_params: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { prompt: 'consent' },
        description:
          'Additional parameters to include in authorization requests as string key-value pairs (cannot override reserved OAuth parameters)',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'Whether the provider is enabled', default: true }),
    ),
    email_optional: t.Optional(
      t.Boolean({
        description: 'Whether email is optional for users from this provider',
        default: false,
      }),
    ),
    issuer: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://accounts.google.com',
        description: 'OIDC issuer URL (required for OIDC providers)',
      }),
    ),
    discovery_url: t.Optional(
      t.String({
        format: 'uri',
        description:
          'OIDC discovery URL (optional, defaults to {issuer}/.well-known/openid-configuration)',
      }),
    ),
    skip_nonce_check: t.Optional(
      t.Boolean({
        description: 'Skip nonce validation for OIDC (not recommended for production)',
        default: false,
      }),
    ),
    authorization_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'OAuth 2.0 authorization endpoint (required for OAuth2 providers)',
      }),
    ),
    token_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'OAuth 2.0 token endpoint (required for OAuth2 providers)',
      }),
    ),
    userinfo_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'OAuth 2.0 userinfo endpoint (required for OAuth2 providers)',
      }),
    ),
    jwks_uri: t.Optional(
      t.String({
        format: 'uri',
        description: 'JWKS URI for token validation (optional for OAuth2 providers)',
      }),
    ),
    created_at: t.Optional(t.Date()),
    updated_at: t.Optional(t.Date()),
  },
  { description: 'Represents a custom OAuth 2.0 or OIDC provider configuration' },
)
