import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserSchemaSchema, SAMLAttributeMappingSchemaSchema } from '../components'

export const adminHandler = new Hono()
  .post(
    '/admin/generate_link',
    sValidator(
      'json',
      z.object({
        type: z.enum([
          'magiclink',
          'signup',
          'recovery',
          'email_change_current',
          'email_change_new',
        ]),
        email: z.email(),
        new_email: z.email().exactOptional(),
        password: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        redirect_to: z.url().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/audit',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users/:userId', sValidator('param', z.object({ userId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/users/:userId',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator('json', UserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:userId',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator(
      'json',
      z.object({
        should_soft_delete: z
          .boolean()
          .default(false)
          .meta({
            description: 'Soft delete the user instead of permanently deleting their account.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:userId/factors',
    sValidator('param', z.object({ userId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:userId/factors/:factorId',
    sValidator('param', z.object({ userId: z.uuid(), factorId: z.uuid() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:userId/factors/:factorId',
    sValidator('param', z.object({ userId: z.uuid(), factorId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/sso/providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/sso/providers',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sso/providers/:ssoProviderId',
    sValidator('param', z.object({ ssoProviderId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/sso/providers/:ssoProviderId',
    sValidator('param', z.object({ ssoProviderId: z.uuid() })),
    sValidator(
      'json',
      z.object({
        metadata_url: z.url().exactOptional(),
        metadata_xml: z.string().exactOptional(),
        domains: z.array(z.string().regex(/[a-z0-9-]+([.][a-z0-9-]+)*/)).exactOptional(),
        attribute_mapping: SAMLAttributeMappingSchemaSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/sso/providers/:ssoProviderId',
    sValidator('param', z.object({ ssoProviderId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth/clients',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth/clients',
    sValidator(
      'json',
      z.object({
        client_name: z
          .string()
          .meta({ description: 'Human-readable name of the client application' }),
        client_uri: z
          .url()
          .meta({ description: "URL of the client application's homepage" })
          .exactOptional(),
        logo_uri: z
          .url()
          .meta({ description: "URL of the client application's logo" })
          .exactOptional(),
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
            description:
              'OAuth grant types the client will use (defaults to both if not specified)',
          })
          .exactOptional(),
        response_types: z
          .array(z.literal('code'))
          .meta({ description: 'OAuth response types the client can use' })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Space-separated list of scope values' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth/clients/:client_id',
    sValidator('param', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth/clients/:client_id',
    sValidator('param', z.object({ client_id: z.string() })),
    sValidator(
      'json',
      z.object({
        client_name: z
          .string()
          .meta({ description: 'Human-readable name of the client application' })
          .exactOptional(),
        client_uri: z
          .url()
          .meta({ description: "URL of the client application's homepage" })
          .exactOptional(),
        logo_uri: z
          .url()
          .meta({ description: "URL of the client application's logo" })
          .exactOptional(),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth/clients/:client_id',
    sValidator('param', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth/clients/:client_id/regenerate_secret',
    sValidator('param', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/custom-providers',
    sValidator('query', z.object({ type: z.enum(['oauth2', 'oidc']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/custom-providers',
    sValidator(
      'json',
      z.object({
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
            description:
              "OAuth scopes to request (OIDC providers will automatically include 'openid')",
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/custom-providers/:identifier',
    sValidator('param', z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/custom-providers/:identifier',
    sValidator('param', z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) })),
    sValidator(
      'json',
      z.object({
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
        scopes: z
          .array(z.string())
          .meta({ description: 'OAuth scopes to request' })
          .exactOptional(),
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
        enabled: z
          .boolean()
          .meta({ description: 'Whether the provider is enabled' })
          .exactOptional(),
        email_optional: z
          .boolean()
          .meta({ description: 'Whether email is optional' })
          .exactOptional(),
        issuer: z
          .url()
          .meta({ description: 'OIDC issuer URL (for OIDC providers)' })
          .exactOptional(),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/custom-providers/:identifier',
    sValidator('param', z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
