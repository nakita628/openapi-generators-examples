import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const GoTrueSecuritySchema = Type.Object(
  { captcha_token: Type.Optional(Type.String()) },
  {
    ref: 'GoTrueSecurity',
    description:
      'Use this property to pass a CAPTCHA token only if you have enabled CAPTCHA protection.\n',
  },
)

export type GoTrueSecurity = Static<typeof GoTrueSecuritySchema>

export const ErrorSchemaSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description:
          'Certain responses will contain this property with the provided values.\n\nUsually one of these:\n  - invalid_request\n  - unauthorized_client\n  - access_denied\n  - server_error\n  - temporarily_unavailable\n  - unsupported_otp_type',
      }),
    ),
    error_description: Type.Optional(
      Type.String({
        description:
          'Certain responses that have an `error` property may have this property which describes the error.\n',
      }),
    ),
    code: Type.Optional(
      Type.Integer({
        description: 'The HTTP status code. Usually missing if `error` is present.\n',
        examples: [400],
      }),
    ),
    msg: Type.Optional(
      Type.String({
        description:
          'A basic message describing the problem with the request. Usually missing if `error` is present.\n',
      }),
    ),
    error_code: Type.Optional(
      Type.String({
        description: 'A short code used to describe the class of error encountered.\n',
      }),
    ),
    weak_password: Type.Optional(
      Type.Object(
        {
          reasons: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('length'),
                Type.Literal('characters'),
                Type.Literal('pwned'),
              ]),
            ),
          ),
        },
        {
          description:
            'Only returned on the `/signup` endpoint if the password used is too weak. Inspect the `reasons` and `msg` property to identify the causes.\n',
        },
      ),
    ),
  },
  { ref: 'ErrorSchema' },
)

export type ErrorSchema = Static<typeof ErrorSchemaSchema>

export const MFAFactorSchemaSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    status: Type.Optional(
      Type.String({ description: 'Usually one of:\n- verified\n- unverified' }),
    ),
    friendly_name: Type.Optional(Type.String()),
    factor_type: Type.Optional(
      Type.String({ description: 'Usually one of:\n- totp\n- phone\n- webauthn\n- recovery_code' }),
    ),
    webauthn_credential: Type.Optional(Type.String()),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_challenged_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
  },
  { ref: 'MFAFactorSchema', description: 'Represents a MFA factor.' },
)

export type MFAFactorSchema = Static<typeof MFAFactorSchemaSchema>

export const IdentitySchemaSchema = Type.Object(
  {
    identity_id: Type.Optional(Type.String({ format: 'uuid' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    user_id: Type.Optional(Type.String({ format: 'uuid' })),
    identity_data: Type.Optional(Type.Object({})),
    provider: Type.Optional(Type.String()),
    last_sign_in_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    email: Type.Optional(Type.String({ format: 'email' })),
  },
  { ref: 'IdentitySchema' },
)

export type IdentitySchema = Static<typeof IdentitySchemaSchema>

export const UserSchemaSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    aud: Type.Optional(Type.String({ deprecated: true })),
    role: Type.Optional(Type.String()),
    email: Type.Optional(
      Type.String({
        description:
          "User's primary contact email. In most cases you can uniquely identify a user by their email address, but not in all cases.",
      }),
    ),
    email_confirmed_at: Type.Optional(Type.String({ format: 'date-time' })),
    phone: Type.Optional(
      Type.String({
        description:
          "User's primary contact phone number. In most cases you can uniquely identify a user by their phone number, but not in all cases.",
      }),
    ),
    phone_confirmed_at: Type.Optional(Type.String({ format: 'date-time' })),
    confirmation_sent_at: Type.Optional(Type.String({ format: 'date-time' })),
    confirmed_at: Type.Optional(Type.String({ format: 'date-time' })),
    recovery_sent_at: Type.Optional(Type.String({ format: 'date-time' })),
    new_email: Type.Optional(Type.String({ format: 'email' })),
    email_change_sent_at: Type.Optional(Type.String({ format: 'date-time' })),
    new_phone: Type.Optional(Type.String()),
    phone_change_sent_at: Type.Optional(Type.String({ format: 'date-time' })),
    reauthentication_sent_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_sign_in_at: Type.Optional(Type.String({ format: 'date-time' })),
    app_metadata: Type.Optional(Type.Object({})),
    user_metadata: Type.Optional(Type.Object({})),
    factors: Type.Optional(Type.Array(MFAFactorSchemaSchema)),
    identities: Type.Optional(Type.Array(IdentitySchemaSchema)),
    banned_until: Type.Optional(Type.String({ format: 'date-time' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    deleted_at: Type.Optional(Type.String({ format: 'date-time' })),
    is_anonymous: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'UserSchema',
    description: 'Object describing the user related to the issued access and refresh tokens.',
  },
)

export type UserSchema = Static<typeof UserSchemaSchema>

export const SAMLAttributeMappingSchemaSchema = Type.Object(
  {
    keys: Type.Optional(
      Type.Object(
        {},
        {
          patternProperties: {
            '.+': Type.Object({
              name: Type.Optional(Type.String()),
              names: Type.Optional(Type.Array(Type.String())),
              default: Type.Optional(
                Type.Union([Type.String(), Type.Number(), Type.Boolean(), Type.Object({})]),
              ),
            }),
          },
        },
      ),
    ),
  },
  { ref: 'SAMLAttributeMappingSchema' },
)

export type SAMLAttributeMappingSchema = Static<typeof SAMLAttributeMappingSchemaSchema>

export const SSOProviderSchemaSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    sso_domains: Type.Optional(Type.Array(Type.Object({ domain: Type.Optional(Type.String()) }))),
    saml: Type.Optional(
      Type.Object({
        entity_id: Type.Optional(Type.String()),
        metadata_xml: Type.Optional(Type.String()),
        metadata_url: Type.Optional(Type.String()),
        attribute_mapping: Type.Optional(SAMLAttributeMappingSchemaSchema),
        dedicated_scope: Type.Optional(
          Type.Boolean({
            description:
              "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
          }),
        ),
      }),
    ),
  },
  { ref: 'SSOProviderSchema' },
)

export type SSOProviderSchema = Static<typeof SSOProviderSchemaSchema>

export const AccessTokenResponseSchemaSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({ description: 'A valid JWT that will expire in `expires_in` seconds.' }),
    ),
    refresh_token: Type.Optional(
      Type.String({
        description:
          'An opaque string that can be used once to obtain a new access and refresh token.',
      }),
    ),
    token_type: Type.Optional(
      Type.String({
        description:
          'What type of token this is. Only `bearer` returned, may change in the future.',
      }),
    ),
    expires_in: Type.Optional(
      Type.Integer({
        description:
          'Number of seconds after which the `access_token` should be renewed by using the refresh token with the `refresh_token` grant type.',
      }),
    ),
    expires_at: Type.Optional(
      Type.Integer({
        description:
          'UNIX timestamp after which the `access_token` should be renewed by using the refresh token with the `refresh_token` grant type.',
      }),
    ),
    weak_password: Type.Optional(
      Type.Object(
        {
          reasons: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('length'),
                Type.Literal('characters'),
                Type.Literal('pwned'),
              ]),
            ),
          ),
          message: Type.Optional(Type.String()),
        },
        {
          description:
            'Only returned on the `/token?grant_type=password` endpoint. When present, it indicates that the password used is weak. Inspect the `reasons` and/or `message` properties to identify why.',
        },
      ),
    ),
    user: Type.Optional(UserSchemaSchema),
  },
  { ref: 'AccessTokenResponseSchema' },
)

export type AccessTokenResponseSchema = Static<typeof AccessTokenResponseSchemaSchema>

export const MFARecoveryCodesStatusSchemaSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: "ID of the user's `recovery_code` factor." }),
    ),
    type: Type.Optional(Type.String({ description: 'Always `recovery_code`.' })),
    total: Type.Optional(
      Type.Integer({ description: 'Number of codes in the current set.', examples: [10] }),
    ),
    remaining: Type.Optional(
      Type.Integer({
        description: 'Number of codes in the current set that have not been used yet.',
        examples: [9],
      }),
    ),
  },
  {
    ref: 'MFARecoveryCodesStatusSchema',
    description: "Enrollment status of the user's MFA recovery codes. Never contains code values.",
  },
)

export type MFARecoveryCodesStatusSchema = Static<typeof MFARecoveryCodesStatusSchemaSchema>

export const MFARecoveryCodesSchemaSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: "ID of the user's `recovery_code` factor." }),
    ),
    type: Type.Optional(Type.String({ description: 'Always `recovery_code`.' })),
    friendly_name: Type.Optional(Type.String({ examples: ['Recovery codes'] })),
    total: Type.Optional(
      Type.Integer({ description: 'Number of codes in the set.', examples: [10] }),
    ),
    codes: Type.Optional(
      Type.Array(Type.String({ examples: ['k4m9x7qp2ab8ht3z'] }), {
        description:
          'The plaintext single-use codes in canonical form (16 characters by default). Show them to the user once.\n',
      }),
    ),
  },
  {
    ref: 'MFARecoveryCodesSchema',
    description:
      'A freshly generated set of MFA recovery codes. Returned only by `POST /factors/recovery-codes` and `POST /factors/recovery-codes/regenerate`; the codes cannot be retrieved afterwards.\n',
  },
)

export type MFARecoveryCodesSchema = Static<typeof MFARecoveryCodesSchemaSchema>

export const TOTPPhoneChallengeResponseSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'ID of the challenge.',
      examples: ['14c1560e-2749-4522-bb62-d1458451830a'],
    }),
    type: Type.Union([Type.Literal('totp'), Type.Literal('phone')], {
      description: 'Type of the challenge.',
    }),
    expires_at: Type.Integer({
      description: 'UNIX seconds of the timestamp past which the challenge should not be verified.',
      examples: [1674840917],
    }),
  },
  { ref: 'TOTPPhoneChallengeResponse' },
)

export type TOTPPhoneChallengeResponse = Static<typeof TOTPPhoneChallengeResponseSchema>

export const PublicKeyCredentialDescriptorSchema = Type.Object(
  {
    type: Type.Literal('public-key', { description: 'Credential type' }),
    id: Type.String({ description: 'Credential ID' }),
    transports: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('usb'),
          Type.Literal('nfc'),
          Type.Literal('ble'),
          Type.Literal('internal'),
          Type.Literal('hybrid'),
        ]),
        { description: 'Supported transports for this credential' },
      ),
    ),
  },
  { ref: 'PublicKeyCredentialDescriptor' },
)

export type PublicKeyCredentialDescriptor = Static<typeof PublicKeyCredentialDescriptorSchema>

export const CredentialCreationOptionsSchema = Type.Object(
  {
    rp: Type.Object({
      id: Type.String({ description: 'Relying Party ID (usually the domain)' }),
      name: Type.String({ description: 'Human-readable Relying Party name' }),
    }),
    user: Type.Object({
      id: Type.Union([Type.String(), Type.String()], {
        description: 'User handle (opaque byte sequence, base64url encoded string or raw bytes)',
      }),
      name: Type.String({ description: 'User account identifier (e.g., username or email)' }),
      displayName: Type.String({ description: 'Human-readable user display name' }),
    }),
    challenge: Type.String({ description: 'A challenge to be signed by the authenticator' }),
    pubKeyCredParams: Type.Array(
      Type.Object({
        type: Type.Literal('public-key'),
        alg: Type.Integer({
          description: 'COSE algorithm identifier (e.g., -7 for ES256, -257 for RS256)',
        }),
      }),
      { description: 'List of supported public key algorithms' },
    ),
    timeout: Type.Optional(
      Type.Integer({
        description:
          'Time (in milliseconds) that the caller is willing to wait for the call to complete',
      }),
    ),
    excludeCredentials: Type.Optional(
      Type.Array(PublicKeyCredentialDescriptorSchema, {
        description: 'List of credentials to exclude (prevent re-registration)',
      }),
    ),
    authenticatorSelection: Type.Optional(
      Type.Object({
        authenticatorAttachment: Type.Optional(
          Type.Union([Type.Literal('platform'), Type.Literal('cross-platform')], {
            description: 'Preferred authenticator type',
          }),
        ),
        requireResidentKey: Type.Optional(
          Type.Boolean({
            description: 'Whether to require a resident key (deprecated, use residentKey)',
          }),
        ),
        residentKey: Type.Optional(
          Type.Union(
            [Type.Literal('required'), Type.Literal('preferred'), Type.Literal('discouraged')],
            { description: 'Resident key requirement' },
          ),
        ),
        userVerification: Type.Optional(
          Type.Union(
            [Type.Literal('required'), Type.Literal('preferred'), Type.Literal('discouraged')],
            { description: 'User verification requirement' },
          ),
        ),
      }),
    ),
    attestation: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('indirect'),
          Type.Literal('direct'),
          Type.Literal('enterprise'),
        ],
        { description: 'Attestation conveyance preference' },
      ),
    ),
    attestationFormats: Type.Optional(
      Type.Array(Type.String(), { description: 'Preferred attestation statement formats' }),
    ),
    hints: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('security-key'),
          Type.Literal('client-device'),
          Type.Literal('hybrid'),
        ]),
        { description: 'Hints for the browser about what types of authenticators to show' },
      ),
    ),
    extensions: Type.Optional(Type.Object({}, { description: 'WebAuthn extensions to enable' })),
  },
  {
    ref: 'CredentialCreationOptions',
    description: 'PublicKeyCredentialCreationOptions for WebAuthn registration',
  },
)

export type CredentialCreationOptions = Static<typeof CredentialCreationOptionsSchema>

export const CredentialRequestOptionsSchema = Type.Object(
  {
    challenge: Type.String({ description: 'A challenge to be signed by the authenticator' }),
    timeout: Type.Optional(
      Type.Integer({
        description:
          'Time (in milliseconds) that the caller is willing to wait for the call to complete',
      }),
    ),
    rpId: Type.Optional(Type.String({ description: 'Relying Party ID' })),
    allowCredentials: Type.Optional(
      Type.Array(PublicKeyCredentialDescriptorSchema, {
        description: 'List of acceptable credentials for authentication',
      }),
    ),
    userVerification: Type.Optional(
      Type.Union(
        [Type.Literal('required'), Type.Literal('preferred'), Type.Literal('discouraged')],
        { description: 'User verification requirement' },
      ),
    ),
    hints: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('security-key'),
          Type.Literal('client-device'),
          Type.Literal('hybrid'),
        ]),
        { description: 'Hints for the browser about what types of authenticators to show' },
      ),
    ),
    extensions: Type.Optional(Type.Object({}, { description: 'WebAuthn extensions to enable' })),
  },
  {
    ref: 'CredentialRequestOptions',
    description: 'PublicKeyCredentialRequestOptions for WebAuthn authentication',
  },
)

export type CredentialRequestOptions = Static<typeof CredentialRequestOptionsSchema>

export const WebAuthnChallengeResponseSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'ID of the challenge.',
      examples: ['14c1560e-2749-4522-bb62-d1458451830a'],
    }),
    type: Type.Literal('webauthn', { description: 'Type of the challenge.' }),
    expires_at: Type.Optional(
      Type.Integer({
        description:
          'UNIX seconds of the timestamp past which the challenge should not be verified.',
        examples: [1674840917],
      }),
    ),
    webauthn: Type.Union([
      Type.Object({
        type: Type.Literal('create', { description: 'Credential creation operation' }),
        credential_options: Type.Object({ publicKey: CredentialCreationOptionsSchema }),
      }),
      Type.Object({
        type: Type.Literal('request', { description: 'Credential request operation' }),
        credential_options: Type.Object({ publicKey: CredentialRequestOptionsSchema }),
      }),
    ]),
  },
  { ref: 'WebAuthnChallengeResponse' },
)

export type WebAuthnChallengeResponse = Static<typeof WebAuthnChallengeResponseSchema>

export const OAuthClientSchemaSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String({ description: 'Unique client identifier' })),
    client_name: Type.Optional(
      Type.String({ description: 'Human-readable name of the client application' }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description:
          'Client secret for confidential clients (only returned on registration/regeneration)',
      }),
    ),
    client_type: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('confidential')], {
        description: 'Type of the client',
      }),
    ),
    token_endpoint_auth_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('client_secret_basic'),
          Type.Literal('client_secret_post'),
        ],
        { description: 'Authentication method for the token endpoint' },
      ),
    ),
    registration_type: Type.Optional(
      Type.Union([Type.Literal('dynamic'), Type.Literal('manual')], {
        description: 'Registration type of the client',
      }),
    ),
    client_uri: Type.Optional(
      Type.String({ format: 'uri', description: "URL of the client application's homepage" }),
    ),
    logo_uri: Type.Optional(
      Type.String({ format: 'uri', description: "URL of the client application's logo" }),
    ),
    redirect_uris: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), {
        description: 'Array of redirect URIs used by the client',
      }),
    ),
    grant_types: Type.Optional(
      Type.Array(Type.Union([Type.Literal('authorization_code'), Type.Literal('refresh_token')]), {
        description: 'OAuth grant types the client is authorized to use',
      }),
    ),
    response_types: Type.Optional(
      Type.Array(Type.Literal('code'), { description: 'OAuth response types the client can use' }),
    ),
    scope: Type.Optional(Type.String({ description: 'Space-separated list of scope values' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'OAuthClientSchema', description: 'Represents an OAuth 2.1 client' },
)

export type OAuthClientSchema = Static<typeof OAuthClientSchemaSchema>

export const CustomOAuthProviderSchemaSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Unique provider identifier' }),
    provider_type: Type.Union([Type.Literal('oauth2'), Type.Literal('oidc')], {
      description: 'Type of OAuth provider',
    }),
    identifier: Type.String({
      pattern: '^custom:[a-zA-Z0-9_-]+$',
      description: "Unique identifier for the provider (must start with 'custom:' prefix)",
      examples: ['custom:mycompany'],
    }),
    name: Type.String({
      description: 'Human-readable name of the provider',
      examples: ['My Company SSO'],
    }),
    client_id: Type.String({ description: 'OAuth client ID' }),
    client_auth_method: Type.Optional(
      Type.Union([Type.Literal('client_secret'), Type.Literal('private_key_jwt')], {
        description:
          "How the server authenticates to the provider's token endpoint. The client secret itself is never returned.",
      }),
    ),
    client_assertion_audience: Type.Optional(
      Type.String({
        description: 'Override for the aud claim of client assertions. Omitted when not set.',
      }),
    ),
    acceptable_client_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Additional acceptable client IDs for token validation',
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description: "OAuth scopes to request (OIDC providers will automatically include 'openid')",
        examples: [['openid', 'email', 'profile']],
      }),
    ),
    pkce_enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether PKCE (Proof Key for Code Exchange) is enabled',
        default: true,
      }),
    ),
    attribute_mapping: Type.Optional(
      Type.Any({
        description: 'Maps provider claims to user attributes',
        examples: [{ email: 'user_email', name: 'full_name' }],
      }),
    ),
    custom_claims_allowlist: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Raw IdP claim keys copied verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
        examples: [['groups', 'org_id']],
      }),
    ),
    authorization_params: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional parameters to include in authorization requests as string key-value pairs (cannot override reserved OAuth parameters)',
        examples: [{ prompt: 'consent' }],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the provider is enabled', default: true }),
    ),
    email_optional: Type.Optional(
      Type.Boolean({
        description: 'Whether email is optional for users from this provider',
        default: false,
      }),
    ),
    issuer: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'OIDC issuer URL (required for OIDC providers)',
        examples: ['https://accounts.google.com'],
      }),
    ),
    discovery_url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'OIDC discovery URL (optional, defaults to {issuer}/.well-known/openid-configuration)',
      }),
    ),
    skip_nonce_check: Type.Optional(
      Type.Boolean({
        description: 'Skip nonce validation for OIDC (not recommended for production)',
        default: false,
      }),
    ),
    authorization_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'OAuth 2.0 authorization endpoint (required for OAuth2 providers)',
      }),
    ),
    token_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'OAuth 2.0 token endpoint (required for OAuth2 providers)',
      }),
    ),
    userinfo_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'OAuth 2.0 userinfo endpoint (required for OAuth2 providers)',
      }),
    ),
    jwks_uri: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'JWKS URI for token validation (optional for OAuth2 providers)',
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'CustomOAuthProviderSchema',
    description: 'Represents a custom OAuth 2.0 or OIDC provider configuration',
  },
)

export type CustomOAuthProviderSchema = Static<typeof CustomOAuthProviderSchemaSchema>

export const UserAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'An access token in the form of a JWT issued by this server.\n',
}
export const AdminAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'A special admin JWT.\n',
}
export const APIKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'apikey',
  description:
    'When deployed on Supabase, this server requires an `apikey` header containing a valid Supabase-issued API key to call any endpoint.\n',
}

export const OAuthCallbackRedirectResponseResponse = {
  description:
    'HTTP Redirect to a URL containing the `error` and `error_description` query parameters which should be shown to the user requesting the OAuth sign-in flow.\n',
  headers: {
    Location: {
      description: 'URL containing the `error` and `error_description` query parameters.\n',
      schema: resolver(
        toStandardSchemaV1(
          Type.String({
            format: 'uri',
            examples: [
              'https://example.com/?error=server_error&error_description=User%20does%20not%20exist.',
            ],
          }),
        ),
      ),
    },
  },
}
export const OAuthAuthorizeRedirectResponseResponse = {
  description: "HTTP Redirect to the OAuth identity provider's authorization URL.\n",
  headers: {
    Location: {
      description:
        'URL to which the user agent should redirect (or open in a browser for mobile apps).\n',
      schema: resolver(toStandardSchemaV1(Type.String({ format: 'uri' }))),
    },
  },
}
export const RateLimitResponseResponse = {
  description: 'HTTP Too Many Requests response, when a rate limiter has been breached.\n',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            code: Type.Optional(Type.Integer({ examples: [429] })),
            msg: Type.Optional(
              Type.String({
                description:
                  'A basic message describing the rate limit breach. Do not use as an error code identifier.',
                examples: ['Too many requests. Please try again in a few seconds.'],
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const BadRequestResponseResponse = {
  description:
    'HTTP Bad Request response. Can occur if the passed in JSON cannot be unmarshalled properly or when CAPTCHA verification was not successful. In certain cases can also occur when features are disabled on the server (e.g. sign ups). It may also mean that the operation failed due to some constraint not being met (such a user already exists for example).\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) } },
}
export const UnauthorizedResponseResponse = {
  description: 'HTTP Unauthorized response.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) } },
}
export const ForbiddenResponseResponse = {
  description: 'HTTP Forbidden response.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) } },
}
export const InternalServerErrorResponseResponse = {
  description: 'HTTP Internal Server Error.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) } },
}
export const AccessRefreshTokenRedirectResponseResponse = {
  description:
    'HTTP See Other redirect response where `Location` is a specially formatted URL that includes an `access_token`, `refresh_token`, `expires_in` as URL query encoded values in the URL fragment (anything after `#`). These values are encoded in the fragment as this value is only visible to the browser handling the redirect and is not sent to the server.\n',
  headers: {
    Location: {
      schema: resolver(
        toStandardSchemaV1(
          Type.String({
            format: 'uri',
            examples: ['https://example.com/#access_token=...&refresh_token=...&expires_in=...'],
          }),
        ),
      ),
    },
  },
}
