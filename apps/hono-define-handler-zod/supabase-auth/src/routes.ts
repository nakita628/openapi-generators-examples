import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoTrueSecuritySchema = z
  .object({ captcha_token: z.string().exactOptional() })
  .meta({
    description:
      'Use this property to pass a CAPTCHA token only if you have enabled CAPTCHA protection.\n',
  })

export type GoTrueSecurity = z.infer<typeof GoTrueSecuritySchema>

export const ErrorSchemaSchema = z.object({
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

export type MFAFactorSchema = z.infer<typeof MFAFactorSchemaSchema>

export const IdentitySchemaSchema = z.object({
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

export type UserSchema = z.infer<typeof UserSchemaSchema>

export const SAMLAttributeMappingSchemaSchema = z.object({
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

export type SAMLAttributeMappingSchema = z.infer<typeof SAMLAttributeMappingSchemaSchema>

export const SSOProviderSchemaSchema = z.object({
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

export type SSOProviderSchema = z.infer<typeof SSOProviderSchemaSchema>

export const AccessTokenResponseSchemaSchema = z.object({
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
      description: 'What type of token this is. Only `bearer` returned, may change in the future.',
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

export type MFARecoveryCodesSchema = z.infer<typeof MFARecoveryCodesSchemaSchema>

export const TOTPPhoneChallengeResponseSchema = z.object({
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
      description: 'UNIX seconds of the timestamp past which the challenge should not be verified.',
      examples: [1674840917],
    }),
})

export type TOTPPhoneChallengeResponse = z.infer<typeof TOTPPhoneChallengeResponseSchema>

export const PublicKeyCredentialDescriptorSchema = z.object({
  type: z.literal('public-key').meta({ description: 'Credential type' }),
  id: z.base64url().meta({ description: 'Credential ID' }),
  transports: z
    .array(z.enum(['usb', 'nfc', 'ble', 'internal', 'hybrid']))
    .meta({ description: 'Supported transports for this credential' })
    .exactOptional(),
})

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

export type CredentialRequestOptions = z.infer<typeof CredentialRequestOptionsSchema>

export const WebAuthnChallengeResponseSchema = z.object({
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
      description: 'UNIX seconds of the timestamp past which the challenge should not be verified.',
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
      schema: z
        .url()
        .meta({
          examples: [
            'https://example.com/?error=server_error&error_description=User%20does%20not%20exist.',
          ],
        }),
    },
  },
}
export const OAuthAuthorizeRedirectResponseResponse = {
  description: "HTTP Redirect to the OAuth identity provider's authorization URL.\n",
  headers: {
    Location: {
      description:
        'URL to which the user agent should redirect (or open in a browser for mobile apps).\n',
      schema: z.url(),
    },
  },
}
export const RateLimitResponseResponse = {
  description: 'HTTP Too Many Requests response, when a rate limiter has been breached.\n',
  content: {
    'application/json': {
      schema: z.object({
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
    },
  },
}
export const BadRequestResponseResponse = {
  description:
    'HTTP Bad Request response. Can occur if the passed in JSON cannot be unmarshalled properly or when CAPTCHA verification was not successful. In certain cases can also occur when features are disabled on the server (e.g. sign ups). It may also mean that the operation failed due to some constraint not being met (such a user already exists for example).\n',
  content: { 'application/json': { schema: ErrorSchemaSchema } },
}
export const UnauthorizedResponseResponse = {
  description: 'HTTP Unauthorized response.\n',
  content: { 'application/json': { schema: ErrorSchemaSchema } },
}
export const ForbiddenResponseResponse = {
  description: 'HTTP Forbidden response.\n',
  content: { 'application/json': { schema: ErrorSchemaSchema } },
}
export const InternalServerErrorResponseResponse = {
  description: 'HTTP Internal Server Error.\n',
  content: { 'application/json': { schema: ErrorSchemaSchema } },
}
export const AccessRefreshTokenRedirectResponseResponse = {
  description:
    'HTTP See Other redirect response where `Location` is a specially formatted URL that includes an `access_token`, `refresh_token`, `expires_in` as URL query encoded values in the URL fragment (anything after `#`). These values are encoded in the fragment as this value is only visible to the browser handling the redirect and is not sent to the server.\n',
  headers: {
    Location: {
      schema: z
        .url()
        .meta({
          examples: ['https://example.com/#access_token=...&refresh_token=...&expires_in=...'],
        }),
    },
  },
}

export const postTokenHandler = defineHandler({
  query: z.object({
    grant_type: z.enum(['password', 'refresh_token', 'id_token', 'pkce', 'web3']),
  }),
  json: z
    .object({
      refresh_token: z.string().exactOptional(),
      password: z.string().exactOptional(),
      email: z.email().exactOptional(),
      phone: z.string().exactOptional(),
      id_token: z.string().exactOptional(),
      access_token: z
        .string()
        .meta({
          description:
            'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
        })
        .exactOptional(),
      nonce: z.string().exactOptional(),
      provider: z.enum(['google', 'apple', 'azure', 'facebook', 'keycloak']).exactOptional(),
      client_id: z.string().exactOptional(),
      issuer: z
        .string()
        .meta({
          description:
            'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
        })
        .exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      auth_code: z.uuid().exactOptional(),
      code_verifier: z.string().exactOptional(),
      message: z
        .string()
        .meta({
          description:
            'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
        })
        .exactOptional(),
      signature: z
        .string()
        .meta({
          description:
            'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
        })
        .exactOptional(),
      chain: z
        .enum(['solana', 'ethereum'])
        .meta({
          description: 'What blockchain is the Web3 message and signature for.',
          examples: ['solana'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'For the refresh token flow, supply only `refresh_token`.\nFor the email/phone with password flow, supply `email`, `phone` and `password` with an optional `gotrue_meta_security`.\nFor the OIDC ID token flow, supply `id_token`, `nonce`, `provider`, `client_id`, `issuer` with an optional `gotrue_meta_security`.\nFor the Web3 flow, supply `message`, `signature`, and `chain`.',
    }),
  response: AccessTokenResponseSchemaSchema,
})

export const postLogoutHandler = defineHandler({
  query: z.object({ scope: z.enum(['global', 'local', 'others']).exactOptional() }),
})

export const getVerifyHandler = defineHandler({
  query: z.object({
    token: z.string(),
    type: z.enum(['signup', 'invite', 'recovery', 'magiclink', 'email_change']),
    redirect_to: z.url().exactOptional(),
  }),
})

export const postVerifyHandler = defineHandler({
  json: z.object({
    type: z
      .enum(['signup', 'recovery', 'invite', 'magiclink', 'email_change', 'sms', 'phone_change'])
      .exactOptional(),
    token: z.string().exactOptional(),
    token_hash: z
      .string()
      .meta({
        description:
          'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
      })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'Applicable only if `type` is with regards to an email address.\n' })
      .exactOptional(),
    phone: z
      .string()
      .meta({ description: 'Applicable only if `type` is with regards to an phone number.\n' })
      .exactOptional(),
    redirect_to: z
      .url()
      .meta({
        description:
          '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
      })
      .exactOptional(),
  }),
  response: AccessTokenResponseSchemaSchema,
})

export const getAuthorizeHandler = defineHandler({
  query: z.object({
    provider: z.string().regex(/^[a-zA-Z0-9]+$/),
    scopes: z.string().regex(/[^ ]+( +[^ ]+)*/),
    invite_token: z.string().exactOptional(),
    redirect_to: z.url().exactOptional(),
    code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
  }),
})

export const postSignupHandler = defineHandler({
  json: z.object({
    email: z.email().exactOptional(),
    phone: z.string().exactOptional(),
    channel: z.enum(['sms', 'whatsapp']).exactOptional(),
    password: z.string().exactOptional(),
    data: z.object({}).exactOptional(),
    code_challenge: z.string().exactOptional(),
    code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
    gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
  }),
  response: z.xor([AccessTokenResponseSchemaSchema, UserSchemaSchema]),
})

export const postRecoverHandler = defineHandler({
  json: z.object({
    email: z.email(),
    code_challenge: z.string().exactOptional(),
    code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
    gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
  }),
  response: z.object({}),
})

export const postResendHandler = defineHandler({
  json: z.object({
    email: z
      .email()
      .meta({ description: 'Applicable only if `type` is with regards to an email address.\n' })
      .exactOptional(),
    phone: z
      .string()
      .meta({ description: 'Applicable only if `type` is with regards to an phone number.\n' })
      .exactOptional(),
    type: z.enum(['signup', 'email_change', 'sms', 'phone_change']).exactOptional(),
    gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
  }),
  response: z.object({
    message_id: z
      .string()
      .meta({
        description:
          'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
      })
      .exactOptional(),
  }),
})

export const postMagiclinkHandler = defineHandler({
  json: z.object({
    email: z.email(),
    data: z.object({}).exactOptional(),
    gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
  }),
  response: z.object({}),
})

export const postOtpHandler = defineHandler({
  json: z.object({
    email: z.email().exactOptional(),
    phone: z.string().exactOptional(),
    channel: z.enum(['sms', 'whatsapp']).exactOptional(),
    create_user: z.boolean().exactOptional(),
    data: z.object({}).exactOptional(),
    code_challenge_method: z.enum(['s256', 'plain']).exactOptional(),
    code_challenge: z.string().exactOptional(),
    gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
  }),
  response: z.object({
    message_id: z
      .string()
      .meta({
        description:
          'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
      })
      .exactOptional(),
  }),
})

export const getUserHandler = defineHandler({ response: UserSchemaSchema })

export const putUserHandler = defineHandler({
  json: z.object({
    email: z.email().exactOptional(),
    phone: z.string().exactOptional(),
    password: z.string().exactOptional(),
    nonce: z.string().exactOptional(),
    data: z.object({}).exactOptional(),
    app_metadata: z.object({}).exactOptional(),
    channel: z.enum(['sms', 'whatsapp']).exactOptional(),
  }),
  response: UserSchemaSchema,
})

export const getUserIdentitiesAuthorizeHandler = defineHandler({
  query: z.object({
    provider: z.string().regex(/^[a-zA-Z0-9]+$/),
    scopes: z.string().regex(/[^ ]+( +[^ ]+)*/),
    redirect_to: z.url().exactOptional(),
    code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
  }),
})

export const deleteUserIdentitiesIdentityIdHandler = defineHandler({
  param: z.object({ identityId: z.uuid() }),
  response: z.object({}),
})

export const getUserOauthGrantsHandler = defineHandler({
  response: z.array(
    z.object({
      client: z
        .object({
          id: z.uuid().meta({ description: 'Unique client identifier' }).exactOptional(),
          name: z
            .string()
            .meta({ description: 'Human-readable name of the client application' })
            .exactOptional(),
          uri: z
            .url()
            .meta({ description: "URL of the client application's homepage" })
            .exactOptional(),
          logo_uri: z
            .url()
            .meta({ description: "URL of the client application's logo" })
            .exactOptional(),
        })
        .meta({ description: 'OAuth client details' })
        .exactOptional(),
      scopes: z
        .array(z.string())
        .meta({ description: 'List of scopes granted to this client' })
        .exactOptional(),
      granted_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Timestamp when grant was authorized' })
        .exactOptional(),
    }),
  ),
})

export const deleteUserOauthGrantsHandler = defineHandler({
  query: z.object({ client_id: z.uuid() }),
})

export const postReauthenticateHandler = defineHandler({ response: z.object({}) })

export const postFactorsHandler = defineHandler({
  json: z.object({
    factor_type: z.enum(['totp', 'phone', 'webauthn']),
    friendly_name: z.string().exactOptional(),
    issuer: z.url().exactOptional(),
    phone: z.string().exactOptional(),
  }),
  response: z.object({
    id: z.string().exactOptional(),
    type: z.enum(['totp', 'phone', 'webauthn']).exactOptional(),
    totp: z
      .object({
        qr_code: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        uri: z.string().exactOptional(),
      })
      .exactOptional(),
    phone: z.string().exactOptional(),
  }),
})

export const postFactorsFactorIdChallengeHandler = defineHandler({
  param: z.object({ factorId: z.uuid() }),
  json: z.object({ channel: z.enum(['sms', 'whatsapp']).exactOptional() }),
  response: z.xor([TOTPPhoneChallengeResponseSchema, WebAuthnChallengeResponseSchema]),
})

export const postFactorsFactorIdVerifyHandler = defineHandler({
  param: z.object({ factorId: z.uuid() }),
  json: z.object({
    challenge_id: z.uuid(),
    code: z.string().exactOptional(),
    webauthn: z
      .object({
        type: z.enum(['create', 'request']).meta({ description: 'Type of WebAuthn operation' }),
        credential_response: z
          .object({})
          .meta({ description: 'WebAuthn credential response from the client' }),
      })
      .exactOptional(),
  }),
  response: AccessTokenResponseSchemaSchema,
})

export const deleteFactorsFactorIdHandler = defineHandler({
  param: z.object({ factorId: z.uuid() }),
  response: z.object({
    id: z
      .uuid()
      .meta({ examples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'] })
      .exactOptional(),
  }),
})

export const getFactorsRecoveryCodesHandler = defineHandler({
  response: MFARecoveryCodesStatusSchemaSchema,
})

export const postFactorsRecoveryCodesHandler = defineHandler({
  json: z.object({
    friendly_name: z
      .string()
      .meta({
        description:
          "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
      })
      .exactOptional(),
  }),
  response: MFARecoveryCodesSchemaSchema,
})

export const deleteFactorsRecoveryCodesHandler = defineHandler({
  response: z.object({
    id: z
      .uuid()
      .meta({ examples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'] })
      .exactOptional(),
  }),
})

export const postFactorsRecoveryCodesVerifyHandler = defineHandler({
  json: z.object({
    code: z
      .string()
      .meta({
        description:
          'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
        examples: ['K4M9-X7QP-2AB8-HT3Z'],
      }),
  }),
  response: AccessTokenResponseSchemaSchema,
})

export const postFactorsRecoveryCodesRegenerateHandler = defineHandler({
  response: MFARecoveryCodesSchemaSchema,
})

export const getCallbackHandler = defineHandler({})

export const postCallbackHandler = defineHandler({})

export const postSsoHandler = defineHandler({
  json: z.object({
    domain: z
      .hostname()
      .meta({ description: 'Email address domain used to identify the SSO provider.' })
      .exactOptional(),
    provider_id: z
      .uuid()
      .meta({ examples: ['40451fc2-4997-429c-bf7f-cc6f33c788e6'] })
      .exactOptional(),
    redirect_to: z.url().exactOptional(),
    skip_http_redirect: z
      .boolean()
      .meta({
        description:
          'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
      })
      .exactOptional(),
    code_challenge: z.string().exactOptional(),
    code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
    gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
  }),
  response: z.object({ url: z.url().exactOptional() }),
})

export const getSamlMetadataHandler = defineHandler({
  query: z.object({ download: z.stringbool().exactOptional() }),
})

export const postSamlAcsHandler = defineHandler({
  query: z.object({
    RelayState: z
      .union([
        z
          .url()
          .meta({
            description:
              'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
          }),
        z
          .uuid()
          .meta({
            description:
              'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
          }),
      ])
      .exactOptional(),
    SAMLArt: z.string().exactOptional(),
    SAMLResponse: z.string().exactOptional(),
  }),
})

export const postInviteHandler = defineHandler({
  json: z.object({ email: z.string(), data: z.object({}).exactOptional() }),
  response: UserSchemaSchema,
})

export const postAdminGenerateLinkHandler = defineHandler({
  json: z.object({
    type: z.enum(['magiclink', 'signup', 'recovery', 'email_change_current', 'email_change_new']),
    email: z.email(),
    new_email: z.email().exactOptional(),
    password: z.string().exactOptional(),
    data: z.object({}).exactOptional(),
    redirect_to: z.url().exactOptional(),
  }),
  response: z.looseObject({
    action_link: z.url().exactOptional(),
    email_otp: z.string().exactOptional(),
    hashed_token: z.string().exactOptional(),
    verification_type: z.string().exactOptional(),
    redirect_to: z.url().exactOptional(),
  }),
})

export const getAdminAuditHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(50)
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      id: z.uuid().exactOptional(),
      payload: z
        .object({
          actor_id: z.string().exactOptional(),
          actor_via_sso: z
            .boolean()
            .meta({
              description:
                'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
            })
            .exactOptional(),
          actor_username: z.string().exactOptional(),
          actor_name: z.string().exactOptional(),
          traits: z.object({}).exactOptional(),
          action: z
            .string()
            .meta({
              description:
                'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
            })
            .exactOptional(),
          log_type: z
            .string()
            .meta({
              description:
                'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
            })
            .exactOptional(),
        })
        .exactOptional(),
      created_at: z.iso.datetime({ offset: true }).exactOptional(),
      ip_address: z.string().exactOptional(),
    }),
  ),
})

export const getAdminUsersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(50)
      .exactOptional(),
  }),
  response: z.object({
    aud: z.string().meta({ deprecated: true }).exactOptional(),
    users: z.array(UserSchemaSchema).exactOptional(),
  }),
})

export const getAdminUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  response: UserSchemaSchema,
})

export const putAdminUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  json: UserSchemaSchema,
  response: UserSchemaSchema,
})

export const deleteAdminUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  json: z.object({
    should_soft_delete: z
      .boolean()
      .default(false)
      .meta({ description: 'Soft delete the user instead of permanently deleting their account.' })
      .exactOptional(),
  }),
  response: z.strictObject({}).meta({ examples: [{}] }),
})

export const getAdminUsersUserIdFactorsHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  response: z.array(MFAFactorSchemaSchema),
})

export const putAdminUsersUserIdFactorsFactorIdHandler = defineHandler({
  param: z.object({ userId: z.uuid(), factorId: z.uuid() }),
  json: z.object({}),
  response: MFAFactorSchemaSchema,
})

export const deleteAdminUsersUserIdFactorsFactorIdHandler = defineHandler({
  param: z.object({ userId: z.uuid(), factorId: z.uuid() }),
  response: MFAFactorSchemaSchema,
})

export const getAdminSsoProvidersHandler = defineHandler({
  response: z.object({ items: z.array(SSOProviderSchemaSchema).exactOptional() }),
})

export const postAdminSsoProvidersHandler = defineHandler({
  json: z.object({
    type: z.literal('saml'),
    metadata_url: z.url().exactOptional(),
    metadata_xml: z.string().exactOptional(),
    domains: z.array(z.hostname()).exactOptional(),
    attribute_mapping: SAMLAttributeMappingSchemaSchema.exactOptional(),
    dedicated_scope: z
      .boolean()
      .meta({
        description:
          "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
      })
      .exactOptional(),
  }),
  response: SSOProviderSchemaSchema,
})

export const getAdminSsoProvidersSsoProviderIdHandler = defineHandler({
  param: z.object({ ssoProviderId: z.uuid() }),
  response: SSOProviderSchemaSchema,
})

export const putAdminSsoProvidersSsoProviderIdHandler = defineHandler({
  param: z.object({ ssoProviderId: z.uuid() }),
  json: z.object({
    metadata_url: z.url().exactOptional(),
    metadata_xml: z.string().exactOptional(),
    domains: z.array(z.string().regex(/[a-z0-9-]+([.][a-z0-9-]+)*/)).exactOptional(),
    attribute_mapping: SAMLAttributeMappingSchemaSchema.exactOptional(),
  }),
  response: SSOProviderSchemaSchema,
})

export const deleteAdminSsoProvidersSsoProviderIdHandler = defineHandler({
  param: z.object({ ssoProviderId: z.uuid() }),
  response: SSOProviderSchemaSchema,
})

export const getAdminOauthClientsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(50)
      .exactOptional(),
  }),
  response: z.object({ clients: z.array(OAuthClientSchemaSchema).exactOptional() }),
})

export const postAdminOauthClientsHandler = defineHandler({
  json: z.object({
    client_name: z.string().meta({ description: 'Human-readable name of the client application' }),
    client_uri: z
      .url()
      .meta({ description: "URL of the client application's homepage" })
      .exactOptional(),
    logo_uri: z.url().meta({ description: "URL of the client application's logo" }).exactOptional(),
    redirect_uris: z
      .array(z.url())
      .meta({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
    client_type: z
      .enum(['public', 'confidential'])
      .meta({
        description:
          "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
      })
      .exactOptional(),
    token_endpoint_auth_method: z
      .enum(['none', 'client_secret_basic', 'client_secret_post'])
      .meta({
        description:
          "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
      })
      .exactOptional(),
    grant_types: z
      .array(z.enum(['authorization_code', 'refresh_token']))
      .meta({
        description: 'OAuth grant types the client will use (defaults to both if not specified)',
      })
      .exactOptional(),
    response_types: z
      .array(z.literal('code'))
      .meta({ description: 'OAuth response types the client can use' })
      .exactOptional(),
    scope: z.string().meta({ description: 'Space-separated list of scope values' }).exactOptional(),
  }),
  response: OAuthClientSchemaSchema,
})

export const getAdminOauthClientsClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  response: OAuthClientSchemaSchema,
})

export const putAdminOauthClientsClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  json: z.object({
    client_name: z
      .string()
      .meta({ description: 'Human-readable name of the client application' })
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
    token_endpoint_auth_method: z
      .enum(['none', 'client_secret_basic', 'client_secret_post'])
      .meta({
        description:
          "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
      })
      .exactOptional(),
  }),
  response: OAuthClientSchemaSchema,
})

export const deleteAdminOauthClientsClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
})

export const postAdminOauthClientsClientIdRegenerateSecretHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  response: OAuthClientSchemaSchema,
})

export const getAdminCustomProvidersHandler = defineHandler({
  query: z.object({ type: z.enum(['oauth2', 'oidc']).exactOptional() }),
  response: z.object({ providers: z.array(CustomOAuthProviderSchemaSchema).exactOptional() }),
})

export const postAdminCustomProvidersHandler = defineHandler({
  json: z.object({
    provider_type: z.enum(['oauth2', 'oidc']).meta({ description: 'Type of OAuth provider' }),
    identifier: z
      .string()
      .regex(/^[a-zA-Z0-9_-]+$/)
      .meta({
        description:
          "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
        examples: ['mycompany'],
      }),
    name: z
      .string()
      .meta({ description: 'Human-readable display name', examples: ['My Company SSO'] }),
    client_id: z.string().meta({ description: 'OAuth client ID from the provider' }),
    client_secret: z
      .string()
      .meta({
        description:
          "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
      })
      .exactOptional(),
    client_auth_method: z
      .enum(['client_secret', 'private_key_jwt'])
      .default('client_secret')
      .meta({
        description:
          "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
      })
      .exactOptional(),
    client_assertion_audience: z
      .string()
      .max(2048)
      .meta({
        description:
          "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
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
        examples: [['email', 'profile']],
      })
      .exactOptional(),
    pkce_enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Enable PKCE (Proof Key for Code Exchange)' })
      .exactOptional(),
    attribute_mapping: z
      .any()
      .meta({
        description:
          'Map provider claims to user attributes (cannot map to protected system fields)',
        examples: [{ email: 'user_email', name: 'full_name' }],
      })
      .exactOptional(),
    custom_claims_allowlist: z
      .array(z.string())
      .meta({
        description:
          "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
        examples: [['groups', 'org_id']],
      })
      .exactOptional(),
    authorization_params: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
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
        description: 'OIDC issuer URL (required for provider_type: oidc)',
        examples: ['https://accounts.google.com'],
      })
      .exactOptional(),
    discovery_url: z
      .url()
      .meta({
        description:
          'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
      })
      .exactOptional(),
    skip_nonce_check: z
      .boolean()
      .default(false)
      .meta({ description: 'Skip nonce validation for OIDC (not recommended for production)' })
      .exactOptional(),
    authorization_url: z
      .url()
      .meta({
        description: 'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
        examples: ['https://provider.com/oauth/authorize'],
      })
      .exactOptional(),
    token_url: z
      .url()
      .meta({
        description: 'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
        examples: ['https://provider.com/oauth/token'],
      })
      .exactOptional(),
    userinfo_url: z
      .url()
      .meta({
        description: 'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
        examples: ['https://provider.com/oauth/userinfo'],
      })
      .exactOptional(),
    jwks_uri: z
      .url()
      .meta({ description: 'JWKS URI for token validation (optional for OAuth2)' })
      .exactOptional(),
  }),
  response: CustomOAuthProviderSchemaSchema,
})

export const getAdminCustomProvidersIdentifierHandler = defineHandler({
  param: z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) }),
  response: CustomOAuthProviderSchemaSchema,
})

export const putAdminCustomProvidersIdentifierHandler = defineHandler({
  param: z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) }),
  json: z.object({
    name: z.string().meta({ description: 'Human-readable display name' }).exactOptional(),
    client_id: z.string().meta({ description: 'OAuth client ID' }).exactOptional(),
    client_secret: z
      .string()
      .meta({
        description:
          "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
      })
      .exactOptional(),
    client_auth_method: z
      .enum(['client_secret', 'private_key_jwt'])
      .meta({
        description:
          "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
      })
      .exactOptional(),
    client_assertion_audience: z
      .string()
      .max(2048)
      .meta({
        description:
          "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
      })
      .exactOptional(),
    acceptable_client_ids: z
      .array(z.string())
      .meta({ description: 'Additional acceptable client IDs' })
      .exactOptional(),
    scopes: z.array(z.string()).meta({ description: 'OAuth scopes to request' }).exactOptional(),
    pkce_enabled: z.boolean().meta({ description: 'Enable PKCE' }).exactOptional(),
    attribute_mapping: z
      .any()
      .meta({ description: 'Map provider claims to user attributes' })
      .exactOptional(),
    custom_claims_allowlist: z
      .array(z.string())
      .meta({
        description:
          "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
      })
      .exactOptional(),
    authorization_params: z
      .record(z.string(), z.string())
      .meta({
        description: 'Additional authorization request parameters as string key-value pairs',
      })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Whether the provider is enabled' }).exactOptional(),
    email_optional: z.boolean().meta({ description: 'Whether email is optional' }).exactOptional(),
    issuer: z.url().meta({ description: 'OIDC issuer URL (for OIDC providers)' }).exactOptional(),
    discovery_url: z
      .url()
      .meta({ description: 'OIDC discovery URL (for OIDC providers)' })
      .exactOptional(),
    skip_nonce_check: z
      .boolean()
      .meta({ description: 'Skip nonce validation for OIDC' })
      .exactOptional(),
    authorization_url: z
      .url()
      .meta({ description: 'OAuth 2.0 authorization endpoint (for OAuth2 providers)' })
      .exactOptional(),
    token_url: z
      .url()
      .meta({ description: 'OAuth 2.0 token endpoint (for OAuth2 providers)' })
      .exactOptional(),
    userinfo_url: z
      .url()
      .meta({ description: 'OAuth 2.0 userinfo endpoint (for OAuth2 providers)' })
      .exactOptional(),
    jwks_uri: z
      .url()
      .meta({ description: 'JWKS URI for token validation (for OAuth2 providers)' })
      .exactOptional(),
  }),
  response: CustomOAuthProviderSchemaSchema,
})

export const deleteAdminCustomProvidersIdentifierHandler = defineHandler({
  param: z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) }),
})

export const postOauthClientsRegisterHandler = defineHandler({
  json: z.object({
    client_name: z.string().meta({ description: 'Human-readable name of the client application' }),
    client_uri: z
      .url()
      .meta({ description: "URL of the client application's homepage" })
      .exactOptional(),
    logo_uri: z.url().meta({ description: "URL of the client application's logo" }).exactOptional(),
    redirect_uris: z
      .array(z.url())
      .meta({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
    client_type: z
      .enum(['public', 'confidential'])
      .meta({
        description:
          "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
      })
      .exactOptional(),
    token_endpoint_auth_method: z
      .enum(['none', 'client_secret_basic', 'client_secret_post'])
      .meta({
        description:
          "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
      })
      .exactOptional(),
    grant_types: z
      .array(z.enum(['authorization_code', 'refresh_token']))
      .meta({
        description: 'OAuth grant types the client will use (defaults to both if not specified)',
      })
      .exactOptional(),
    response_types: z
      .array(z.literal('code'))
      .meta({ description: 'OAuth response types the client will use' })
      .exactOptional(),
    scope: z.string().meta({ description: 'Space-separated list of scope values' }).exactOptional(),
  }),
  response: OAuthClientSchemaSchema,
})

export const postOauthTokenHandler = defineHandler({
  form: z.object({
    grant_type: z
      .enum(['authorization_code', 'refresh_token'])
      .meta({ description: 'The grant type being used' }),
    code: z
      .string()
      .meta({ description: 'Authorization code (required for authorization_code grant)' })
      .exactOptional(),
    redirect_uri: z
      .url()
      .meta({ description: 'Redirect URI (required for authorization_code grant)' })
      .exactOptional(),
    code_verifier: z
      .string()
      .meta({ description: 'PKCE code verifier (required for authorization_code grant)' })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({ description: 'Refresh token (required for refresh_token grant)' })
      .exactOptional(),
    client_id: z.string().meta({ description: 'OAuth client identifier' }).exactOptional(),
    client_secret: z
      .string()
      .meta({ description: 'OAuth client secret (for confidential clients)' })
      .exactOptional(),
  }),
  response: z.object({
    access_token: z.string().meta({ description: 'The access token' }).exactOptional(),
    token_type: z
      .string()
      .meta({ description: 'Type of token issued', examples: ['Bearer'] })
      .exactOptional(),
    expires_in: z
      .int()
      .meta({ description: 'Lifetime in seconds of the access token' })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({ description: 'Refresh token (if applicable)' })
      .exactOptional(),
    scope: z.string().meta({ description: 'Authorized scopes' }).exactOptional(),
  }),
})

export const getOauthAuthorizeHandler = defineHandler({
  query: z.object({
    response_type: z.literal('code'),
    client_id: z.string(),
    redirect_uri: z.url(),
    scope: z.string().exactOptional(),
    state: z.string().exactOptional(),
    code_challenge: z.string(),
    code_challenge_method: z.literal('S256'),
  }),
})

export const getOauthAuthorizationsAuthorizationIdHandler = defineHandler({
  param: z.object({ authorization_id: z.string() }),
  response: z.object({
    authorization_id: z.string().exactOptional(),
    redirect_uri: z.url().exactOptional(),
    client: z
      .object({
        id: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        uri: z.url().exactOptional(),
        logo_uri: z.url().exactOptional(),
      })
      .exactOptional(),
    user: z
      .object({ id: z.uuid().exactOptional(), email: z.email().exactOptional() })
      .exactOptional(),
    scope: z.string().exactOptional(),
  }),
})

export const postOauthAuthorizationsAuthorizationIdConsentHandler = defineHandler({
  param: z.object({ authorization_id: z.string() }),
  json: z.object({
    action: z
      .enum(['approve', 'deny'])
      .meta({ description: 'Whether to approve or deny the authorization' }),
  }),
  response: z.object({ redirect_url: z.url().exactOptional() }),
})

export const getHealthHandler = defineHandler({
  response: z.object({
    version: z
      .string()
      .meta({ examples: ['v2.40.1'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['GoTrue'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['GoTrue is a user registration and authentication API'] })
      .exactOptional(),
  }),
})

export const getSettingsHandler = defineHandler({
  response: z.object({
    disable_signup: z
      .boolean()
      .meta({
        description: 'Whether new accounts can be created. (Valid for all providers.)',
        examples: [false],
      })
      .exactOptional(),
    mailer_autoconfirm: z
      .boolean()
      .meta({
        description: 'Whether new email addresses need to be confirmed before sign-in is possible.',
        examples: [false],
      })
      .exactOptional(),
    phone_autoconfirm: z
      .boolean()
      .meta({
        description: 'Whether new phone numbers need to be confirmed before sign-in is possible.',
        examples: [false],
      })
      .exactOptional(),
    sms_provider: z
      .string()
      .meta({
        description: 'Which SMS provider is being used to send messages to phone numbers.',
        examples: ['twilio'],
      })
      .exactOptional(),
    saml_enabled: z
      .boolean()
      .meta({
        description: 'Whether SAML is enabled on this API server. Defaults to false.',
        examples: [true],
      })
      .exactOptional(),
    external: z
      .looseObject({})
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            !new RegExp('[a-zA-Z0-9]+').test(key) || z.boolean().safeParse(value).success,
        ),
      )
      .meta({
        description: 'Which external identity providers are enabled.',
        examples: [{ github: true, apple: true, email: true, phone: true }],
      })
      .exactOptional(),
  }),
})
