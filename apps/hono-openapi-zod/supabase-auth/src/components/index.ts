import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const GoTrueSecuritySchema = z
  .object({ captcha_token: z.string().exactOptional() })
  .meta({
    description:
      'Use this property to pass a CAPTCHA token only if you have enabled CAPTCHA protection.\n',
  })
  .meta({ ref: 'GoTrueSecurity' })

export type GoTrueSecurity = z.infer<typeof GoTrueSecuritySchema>

export const ErrorSchemaSchema = z
  .object({
    error: z
      .string()
      .meta({
        description:
          'Certain responses will contain this property with the provided values.\n\nUsually one of these:\n  - invalid_request\n  - unauthorized_client\n  - access_denied\n  - server_error\n  - temporarily_unavailable\n  - unsupported_otp_type',
      })
      .exactOptional(),
    error_description: z
      .string()
      .meta({
        description:
          'Certain responses that have an `error` property may have this property which describes the error.\n',
      })
      .exactOptional(),
    code: z
      .int()
      .meta({
        description: 'The HTTP status code. Usually missing if `error` is present.\n',
        examples: [400],
      })
      .exactOptional(),
    msg: z
      .string()
      .meta({
        description:
          'A basic message describing the problem with the request. Usually missing if `error` is present.\n',
      })
      .exactOptional(),
    error_code: z
      .string()
      .meta({ description: 'A short code used to describe the class of error encountered.\n' })
      .exactOptional(),
    weak_password: z
      .object({ reasons: z.array(z.enum(['length', 'characters', 'pwned'])).exactOptional() })
      .meta({
        description:
          'Only returned on the `/signup` endpoint if the password used is too weak. Inspect the `reasons` and `msg` property to identify the causes.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorSchema' })

export type ErrorSchema = z.infer<typeof ErrorSchemaSchema>

export const MFAFactorSchemaSchema = z
  .object({
    id: z.uuid().exactOptional(),
    status: z
      .string()
      .meta({ description: 'Usually one of:\n- verified\n- unverified' })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    factor_type: z
      .string()
      .meta({ description: 'Usually one of:\n- totp\n- phone\n- webauthn\n- recovery_code' })
      .exactOptional(),
    webauthn_credential: z.string().exactOptional(),
    phone: z.string().nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    last_challenged_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ description: 'Represents a MFA factor.' })
  .meta({ ref: 'MFAFactorSchema' })

export type MFAFactorSchema = z.infer<typeof MFAFactorSchemaSchema>

export const IdentitySchemaSchema = z
  .object({
    identity_id: z.uuid().exactOptional(),
    id: z.uuid().exactOptional(),
    user_id: z.uuid().exactOptional(),
    identity_data: z.object({}).exactOptional(),
    provider: z.string().exactOptional(),
    last_sign_in_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    email: z.email().exactOptional(),
  })
  .meta({ ref: 'IdentitySchema' })

export type IdentitySchema = z.infer<typeof IdentitySchemaSchema>

export const UserSchemaSchema = z
  .object({
    id: z.uuid().exactOptional(),
    aud: z.string().meta({ deprecated: true }).exactOptional(),
    role: z.string().exactOptional(),
    email: z
      .string()
      .meta({
        description:
          "User's primary contact email. In most cases you can uniquely identify a user by their email address, but not in all cases.",
      })
      .exactOptional(),
    email_confirmed_at: z.iso.datetime({ offset: true }).exactOptional(),
    phone: z
      .string()
      .meta({
        description:
          "User's primary contact phone number. In most cases you can uniquely identify a user by their phone number, but not in all cases.",
      })
      .exactOptional(),
    phone_confirmed_at: z.iso.datetime({ offset: true }).exactOptional(),
    confirmation_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
    confirmed_at: z.iso.datetime({ offset: true }).exactOptional(),
    recovery_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
    new_email: z.email().exactOptional(),
    email_change_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
    new_phone: z.string().exactOptional(),
    phone_change_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
    reauthentication_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
    last_sign_in_at: z.iso.datetime({ offset: true }).exactOptional(),
    app_metadata: z.object({}).exactOptional(),
    user_metadata: z.object({}).exactOptional(),
    factors: z.array(MFAFactorSchemaSchema).exactOptional(),
    identities: z.array(IdentitySchemaSchema).exactOptional(),
    banned_until: z.iso.datetime({ offset: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    deleted_at: z.iso.datetime({ offset: true }).exactOptional(),
    is_anonymous: z.boolean().exactOptional(),
  })
  .meta({
    description: 'Object describing the user related to the issued access and refresh tokens.',
  })
  .meta({ ref: 'UserSchema' })

export type UserSchema = z.infer<typeof UserSchemaSchema>

export const SAMLAttributeMappingSchemaSchema = z
  .object({
    keys: z
      .looseObject({})
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            !new RegExp('.+').test(key) ||
            z
              .object({
                name: z.string().exactOptional(),
                names: z.array(z.string()).exactOptional(),
                default: z.xor([z.string(), z.number(), z.boolean(), z.object({})]).exactOptional(),
              })
              .safeParse(value).success,
        ),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SAMLAttributeMappingSchema' })

export type SAMLAttributeMappingSchema = z.infer<typeof SAMLAttributeMappingSchemaSchema>

export const SSOProviderSchemaSchema = z
  .object({
    id: z.uuid().exactOptional(),
    sso_domains: z.array(z.object({ domain: z.hostname().exactOptional() })).exactOptional(),
    saml: z
      .object({
        entity_id: z.string().exactOptional(),
        metadata_xml: z.string().exactOptional(),
        metadata_url: z.string().exactOptional(),
        attribute_mapping: SAMLAttributeMappingSchemaSchema.exactOptional(),
        dedicated_scope: z
          .boolean()
          .meta({
            description:
              "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'SSOProviderSchema' })

export type SSOProviderSchema = z.infer<typeof SSOProviderSchemaSchema>

export const AccessTokenResponseSchemaSchema = z
  .object({
    access_token: z
      .string()
      .meta({ description: 'A valid JWT that will expire in `expires_in` seconds.' })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description:
          'An opaque string that can be used once to obtain a new access and refresh token.',
      })
      .exactOptional(),
    token_type: z
      .string()
      .meta({
        description:
          'What type of token this is. Only `bearer` returned, may change in the future.',
      })
      .exactOptional(),
    expires_in: z
      .int()
      .meta({
        description:
          'Number of seconds after which the `access_token` should be renewed by using the refresh token with the `refresh_token` grant type.',
      })
      .exactOptional(),
    expires_at: z
      .int()
      .meta({
        description:
          'UNIX timestamp after which the `access_token` should be renewed by using the refresh token with the `refresh_token` grant type.',
      })
      .exactOptional(),
    weak_password: z
      .object({
        reasons: z.array(z.enum(['length', 'characters', 'pwned'])).exactOptional(),
        message: z.string().exactOptional(),
      })
      .meta({
        description:
          'Only returned on the `/token?grant_type=password` endpoint. When present, it indicates that the password used is weak. Inspect the `reasons` and/or `message` properties to identify why.',
      })
      .exactOptional(),
    user: UserSchemaSchema.exactOptional(),
  })
  .meta({ ref: 'AccessTokenResponseSchema' })

export type AccessTokenResponseSchema = z.infer<typeof AccessTokenResponseSchemaSchema>

export const MFARecoveryCodesStatusSchemaSchema = z
  .object({
    id: z.uuid().meta({ description: "ID of the user's `recovery_code` factor." }).exactOptional(),
    type: z.string().meta({ description: 'Always `recovery_code`.' }).exactOptional(),
    total: z
      .int()
      .meta({ description: 'Number of codes in the current set.', examples: [10] })
      .exactOptional(),
    remaining: z
      .int()
      .meta({
        description: 'Number of codes in the current set that have not been used yet.',
        examples: [9],
      })
      .exactOptional(),
  })
  .meta({
    description: "Enrollment status of the user's MFA recovery codes. Never contains code values.",
  })
  .meta({ ref: 'MFARecoveryCodesStatusSchema' })

export type MFARecoveryCodesStatusSchema = z.infer<typeof MFARecoveryCodesStatusSchemaSchema>

export const MFARecoveryCodesSchemaSchema = z
  .object({
    id: z.uuid().meta({ description: "ID of the user's `recovery_code` factor." }).exactOptional(),
    type: z.string().meta({ description: 'Always `recovery_code`.' }).exactOptional(),
    friendly_name: z
      .string()
      .meta({ examples: ['Recovery codes'] })
      .exactOptional(),
    total: z
      .int()
      .meta({ description: 'Number of codes in the set.', examples: [10] })
      .exactOptional(),
    codes: z
      .array(z.string().meta({ examples: ['k4m9x7qp2ab8ht3z'] }))
      .meta({
        description:
          'The plaintext single-use codes in canonical form (16 characters by default). Show them to the user once.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A freshly generated set of MFA recovery codes. Returned only by `POST /factors/recovery-codes` and `POST /factors/recovery-codes/regenerate`; the codes cannot be retrieved afterwards.\n',
  })
  .meta({ ref: 'MFARecoveryCodesSchema' })

export type MFARecoveryCodesSchema = z.infer<typeof MFARecoveryCodesSchemaSchema>

export const TOTPPhoneChallengeResponseSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description: 'ID of the challenge.',
        examples: ['14c1560e-2749-4522-bb62-d1458451830a'],
      }),
    type: z.enum(['totp', 'phone']).meta({ description: 'Type of the challenge.' }),
    expires_at: z
      .int()
      .meta({
        description:
          'UNIX seconds of the timestamp past which the challenge should not be verified.',
        examples: [1674840917],
      }),
  })
  .meta({ ref: 'TOTPPhoneChallengeResponse' })

export type TOTPPhoneChallengeResponse = z.infer<typeof TOTPPhoneChallengeResponseSchema>

export const PublicKeyCredentialDescriptorSchema = z
  .object({
    type: z.literal('public-key').meta({ description: 'Credential type' }),
    id: z.base64url().meta({ description: 'Credential ID' }),
    transports: z
      .array(z.enum(['usb', 'nfc', 'ble', 'internal', 'hybrid']))
      .meta({ description: 'Supported transports for this credential' })
      .exactOptional(),
  })
  .meta({ ref: 'PublicKeyCredentialDescriptor' })

export type PublicKeyCredentialDescriptor = z.infer<typeof PublicKeyCredentialDescriptorSchema>

export const CredentialCreationOptionsSchema = z
  .object({
    rp: z.object({
      id: z.string().meta({ description: 'Relying Party ID (usually the domain)' }),
      name: z.string().meta({ description: 'Human-readable Relying Party name' }),
    }),
    user: z.object({
      id: z
        .xor([z.base64url(), z.string()])
        .meta({
          description: 'User handle (opaque byte sequence, base64url encoded string or raw bytes)',
        }),
      name: z.string().meta({ description: 'User account identifier (e.g., username or email)' }),
      displayName: z.string().meta({ description: 'Human-readable user display name' }),
    }),
    challenge: z.base64url().meta({ description: 'A challenge to be signed by the authenticator' }),
    pubKeyCredParams: z
      .array(
        z.object({
          type: z.literal('public-key'),
          alg: z
            .int()
            .meta({
              description: 'COSE algorithm identifier (e.g., -7 for ES256, -257 for RS256)',
            }),
        }),
      )
      .meta({ description: 'List of supported public key algorithms' }),
    timeout: z
      .int()
      .meta({
        description:
          'Time (in milliseconds) that the caller is willing to wait for the call to complete',
      })
      .exactOptional(),
    excludeCredentials: z
      .array(PublicKeyCredentialDescriptorSchema)
      .meta({ description: 'List of credentials to exclude (prevent re-registration)' })
      .exactOptional(),
    authenticatorSelection: z
      .object({
        authenticatorAttachment: z
          .enum(['platform', 'cross-platform'])
          .meta({ description: 'Preferred authenticator type' })
          .exactOptional(),
        requireResidentKey: z
          .boolean()
          .meta({ description: 'Whether to require a resident key (deprecated, use residentKey)' })
          .exactOptional(),
        residentKey: z
          .enum(['required', 'preferred', 'discouraged'])
          .meta({ description: 'Resident key requirement' })
          .exactOptional(),
        userVerification: z
          .enum(['required', 'preferred', 'discouraged'])
          .meta({ description: 'User verification requirement' })
          .exactOptional(),
      })
      .exactOptional(),
    attestation: z
      .enum(['none', 'indirect', 'direct', 'enterprise'])
      .meta({ description: 'Attestation conveyance preference' })
      .exactOptional(),
    attestationFormats: z
      .array(z.string())
      .meta({ description: 'Preferred attestation statement formats' })
      .exactOptional(),
    hints: z
      .array(z.enum(['security-key', 'client-device', 'hybrid']))
      .meta({ description: 'Hints for the browser about what types of authenticators to show' })
      .exactOptional(),
    extensions: z.object({}).meta({ description: 'WebAuthn extensions to enable' }).exactOptional(),
  })
  .meta({ description: 'PublicKeyCredentialCreationOptions for WebAuthn registration' })
  .meta({ ref: 'CredentialCreationOptions' })

export type CredentialCreationOptions = z.infer<typeof CredentialCreationOptionsSchema>

export const CredentialRequestOptionsSchema = z
  .object({
    challenge: z.base64url().meta({ description: 'A challenge to be signed by the authenticator' }),
    timeout: z
      .int()
      .meta({
        description:
          'Time (in milliseconds) that the caller is willing to wait for the call to complete',
      })
      .exactOptional(),
    rpId: z.string().meta({ description: 'Relying Party ID' }).exactOptional(),
    allowCredentials: z
      .array(PublicKeyCredentialDescriptorSchema)
      .meta({ description: 'List of acceptable credentials for authentication' })
      .exactOptional(),
    userVerification: z
      .enum(['required', 'preferred', 'discouraged'])
      .meta({ description: 'User verification requirement' })
      .exactOptional(),
    hints: z
      .array(z.enum(['security-key', 'client-device', 'hybrid']))
      .meta({ description: 'Hints for the browser about what types of authenticators to show' })
      .exactOptional(),
    extensions: z.object({}).meta({ description: 'WebAuthn extensions to enable' }).exactOptional(),
  })
  .meta({ description: 'PublicKeyCredentialRequestOptions for WebAuthn authentication' })
  .meta({ ref: 'CredentialRequestOptions' })

export type CredentialRequestOptions = z.infer<typeof CredentialRequestOptionsSchema>

export const WebAuthnChallengeResponseSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description: 'ID of the challenge.',
        examples: ['14c1560e-2749-4522-bb62-d1458451830a'],
      }),
    type: z.literal('webauthn').meta({ description: 'Type of the challenge.' }),
    expires_at: z
      .int()
      .meta({
        description:
          'UNIX seconds of the timestamp past which the challenge should not be verified.',
        examples: [1674840917],
      })
      .exactOptional(),
    webauthn: z.discriminatedUnion('type', [
      z.object({
        type: z.literal('create').meta({ description: 'Credential creation operation' }),
        credential_options: z.object({ publicKey: CredentialCreationOptionsSchema }),
      }),
      z.object({
        type: z.literal('request').meta({ description: 'Credential request operation' }),
        credential_options: z.object({ publicKey: CredentialRequestOptionsSchema }),
      }),
    ]),
  })
  .meta({ ref: 'WebAuthnChallengeResponse' })

export type WebAuthnChallengeResponse = z.infer<typeof WebAuthnChallengeResponseSchema>

export const OAuthClientSchemaSchema = z
  .object({
    client_id: z.string().meta({ description: 'Unique client identifier' }).exactOptional(),
    client_name: z
      .string()
      .meta({ description: 'Human-readable name of the client application' })
      .exactOptional(),
    client_secret: z
      .string()
      .meta({
        description:
          'Client secret for confidential clients (only returned on registration/regeneration)',
      })
      .exactOptional(),
    client_type: z
      .enum(['public', 'confidential'])
      .meta({ description: 'Type of the client' })
      .exactOptional(),
    token_endpoint_auth_method: z
      .enum(['none', 'client_secret_basic', 'client_secret_post'])
      .meta({ description: 'Authentication method for the token endpoint' })
      .exactOptional(),
    registration_type: z
      .enum(['dynamic', 'manual'])
      .meta({ description: 'Registration type of the client' })
      .exactOptional(),
    client_uri: z
      .url()
      .meta({ description: "URL of the client application's homepage" })
      .exactOptional(),
    logo_uri: z.url().meta({ description: "URL of the client application's logo" }).exactOptional(),
    redirect_uris: z
      .array(z.url())
      .meta({ description: 'Array of redirect URIs used by the client' })
      .exactOptional(),
    grant_types: z
      .array(z.enum(['authorization_code', 'refresh_token']))
      .meta({ description: 'OAuth grant types the client is authorized to use' })
      .exactOptional(),
    response_types: z
      .array(z.literal('code'))
      .meta({ description: 'OAuth response types the client can use' })
      .exactOptional(),
    scope: z.string().meta({ description: 'Space-separated list of scope values' }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'Represents an OAuth 2.1 client' })
  .meta({ ref: 'OAuthClientSchema' })

export type OAuthClientSchema = z.infer<typeof OAuthClientSchemaSchema>

export const CustomOAuthProviderSchemaSchema = z
  .object({
    id: z.uuid().meta({ description: 'Unique provider identifier' }),
    provider_type: z.enum(['oauth2', 'oidc']).meta({ description: 'Type of OAuth provider' }),
    identifier: z
      .string()
      .regex(/^custom:[a-zA-Z0-9_-]+$/)
      .meta({
        description: "Unique identifier for the provider (must start with 'custom:' prefix)",
        examples: ['custom:mycompany'],
      }),
    name: z
      .string()
      .meta({ description: 'Human-readable name of the provider', examples: ['My Company SSO'] }),
    client_id: z.string().meta({ description: 'OAuth client ID' }),
    client_auth_method: z
      .enum(['client_secret', 'private_key_jwt'])
      .meta({
        description:
          "How the server authenticates to the provider's token endpoint. The client secret itself is never returned.",
      })
      .exactOptional(),
    client_assertion_audience: z
      .string()
      .meta({
        description: 'Override for the aud claim of client assertions. Omitted when not set.',
      })
      .exactOptional(),
    acceptable_client_ids: z
      .array(z.string())
      .meta({ description: 'Additional acceptable client IDs for token validation' })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description: "OAuth scopes to request (OIDC providers will automatically include 'openid')",
        examples: [['openid', 'email', 'profile']],
      })
      .exactOptional(),
    pkce_enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether PKCE (Proof Key for Code Exchange) is enabled' })
      .exactOptional(),
    attribute_mapping: z
      .any()
      .meta({
        description: 'Maps provider claims to user attributes',
        examples: [{ email: 'user_email', name: 'full_name' }],
      })
      .exactOptional(),
    custom_claims_allowlist: z
      .array(z.string())
      .meta({
        description:
          "Raw IdP claim keys copied verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
        examples: [['groups', 'org_id']],
      })
      .exactOptional(),
    authorization_params: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional parameters to include in authorization requests as string key-value pairs (cannot override reserved OAuth parameters)',
        examples: [{ prompt: 'consent' }],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether the provider is enabled' })
      .exactOptional(),
    email_optional: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether email is optional for users from this provider' })
      .exactOptional(),
    issuer: z
      .url()
      .meta({
        description: 'OIDC issuer URL (required for OIDC providers)',
        examples: ['https://accounts.google.com'],
      })
      .exactOptional(),
    discovery_url: z
      .url()
      .meta({
        description:
          'OIDC discovery URL (optional, defaults to {issuer}/.well-known/openid-configuration)',
      })
      .exactOptional(),
    skip_nonce_check: z
      .boolean()
      .default(false)
      .meta({ description: 'Skip nonce validation for OIDC (not recommended for production)' })
      .exactOptional(),
    authorization_url: z
      .url()
      .meta({ description: 'OAuth 2.0 authorization endpoint (required for OAuth2 providers)' })
      .exactOptional(),
    token_url: z
      .url()
      .meta({ description: 'OAuth 2.0 token endpoint (required for OAuth2 providers)' })
      .exactOptional(),
    userinfo_url: z
      .url()
      .meta({ description: 'OAuth 2.0 userinfo endpoint (required for OAuth2 providers)' })
      .exactOptional(),
    jwks_uri: z
      .url()
      .meta({ description: 'JWKS URI for token validation (optional for OAuth2 providers)' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'Represents a custom OAuth 2.0 or OIDC provider configuration' })
  .meta({ ref: 'CustomOAuthProviderSchema' })

export type CustomOAuthProviderSchema = z.infer<typeof CustomOAuthProviderSchemaSchema>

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
        z
          .url()
          .meta({
            examples: [
              'https://example.com/?error=server_error&error_description=User%20does%20not%20exist.',
            ],
          }),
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
      schema: resolver(z.url()),
    },
  },
}
export const RateLimitResponseResponse = {
  description: 'HTTP Too Many Requests response, when a rate limiter has been breached.\n',
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          code: z
            .int()
            .meta({ examples: [429] })
            .exactOptional(),
          msg: z
            .string()
            .meta({
              description:
                'A basic message describing the rate limit breach. Do not use as an error code identifier.',
              examples: ['Too many requests. Please try again in a few seconds.'],
            })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const BadRequestResponseResponse = {
  description:
    'HTTP Bad Request response. Can occur if the passed in JSON cannot be unmarshalled properly or when CAPTCHA verification was not successful. In certain cases can also occur when features are disabled on the server (e.g. sign ups). It may also mean that the operation failed due to some constraint not being met (such a user already exists for example).\n',
  content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
}
export const UnauthorizedResponseResponse = {
  description: 'HTTP Unauthorized response.\n',
  content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
}
export const ForbiddenResponseResponse = {
  description: 'HTTP Forbidden response.\n',
  content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
}
export const InternalServerErrorResponseResponse = {
  description: 'HTTP Internal Server Error.\n',
  content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
}
export const AccessRefreshTokenRedirectResponseResponse = {
  description:
    'HTTP See Other redirect response where `Location` is a specially formatted URL that includes an `access_token`, `refresh_token`, `expires_in` as URL query encoded values in the URL fragment (anything after `#`). These values are encoded in the fragment as this value is only visible to the browser handling the redirect and is not sent to the server.\n',
  headers: {
    Location: {
      schema: resolver(
        z
          .url()
          .meta({
            examples: ['https://example.com/#access_token=...&refresh_token=...&expires_in=...'],
          }),
      ),
    },
  },
}
