import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UserSchemaSchema, SAMLAttributeMappingSchemaSchema } from '../components'

export const adminHandler = new Hono()
  .post(
    '/admin/generate_link',
    sValidator(
      'json',
      type({
        type: "'magiclink' | 'signup' | 'recovery' | 'email_change_current' | 'email_change_new'",
        email: 'string.email',
        'new_email?': 'string.email',
        'password?': 'string',
        'data?': type({}),
        'redirect_to?': 'string.url',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/audit',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users/:userId', sValidator('param', type({ userId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/users/:userId',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator('json', UserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:userId',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'should_soft_delete?': type('boolean').describe(
          'Soft delete the user instead of permanently deleting their account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:userId/factors',
    sValidator('param', type({ userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:userId/factors/:factorId',
    sValidator('param', type({ userId: 'string.uuid', factorId: 'string.uuid' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:userId/factors/:factorId',
    sValidator('param', type({ userId: 'string.uuid', factorId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/sso/providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/sso/providers',
    sValidator(
      'json',
      type({
        type: "'saml'",
        'metadata_url?': 'string.url',
        'metadata_xml?': 'string',
        'domains?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ).array(),
        'attribute_mapping?': SAMLAttributeMappingSchemaSchema,
        'dedicated_scope?': type('boolean').describe(
          "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sso/providers/:ssoProviderId',
    sValidator('param', type({ ssoProviderId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/sso/providers/:ssoProviderId',
    sValidator('param', type({ ssoProviderId: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'metadata_url?': 'string.url',
        'metadata_xml?': 'string',
        'domains?': type(type('string').and(/[a-z0-9-]+([.][a-z0-9-]+)*/)).array(),
        'attribute_mapping?': SAMLAttributeMappingSchemaSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/sso/providers/:ssoProviderId',
    sValidator('param', type({ ssoProviderId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth/clients',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth/clients',
    sValidator(
      'json',
      type({
        client_name: type('string').describe('Human-readable name of the client application'),
        'client_uri?': type('string.url').describe("URL of the client application's homepage"),
        'logo_uri?': type('string.url').describe("URL of the client application's logo"),
        redirect_uris: type('string.url[]').describe(
          'Array of redirect URIs used by the client (maximum 10)',
        ),
        'client_type?': type("'public' | 'confidential'").describe(
          "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
        ),
        'token_endpoint_auth_method?': type(
          "'none' | 'client_secret_basic' | 'client_secret_post'",
        ).describe(
          "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
        ),
        'grant_types?': type("'authorization_code' | 'refresh_token'")
          .array()
          .describe('OAuth grant types the client will use (defaults to both if not specified)'),
        'response_types?': type("'code'[]").describe('OAuth response types the client can use'),
        'scope?': type('string').describe('Space-separated list of scope values'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth/clients/:client_id',
    sValidator('param', type({ client_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth/clients/:client_id',
    sValidator('param', type({ client_id: 'string' })),
    sValidator(
      'json',
      type({
        'client_name?': type('string').describe('Human-readable name of the client application'),
        'client_uri?': type('string.url').describe("URL of the client application's homepage"),
        'logo_uri?': type('string.url').describe("URL of the client application's logo"),
        'redirect_uris?': type('string.url[]').describe(
          'Array of redirect URIs used by the client',
        ),
        'grant_types?': type("'authorization_code' | 'refresh_token'")
          .array()
          .describe('OAuth grant types the client is authorized to use'),
        'token_endpoint_auth_method?': type(
          "'none' | 'client_secret_basic' | 'client_secret_post'",
        ).describe(
          "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth/clients/:client_id',
    sValidator('param', type({ client_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth/clients/:client_id/regenerate_secret',
    sValidator('param', type({ client_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/custom-providers',
    sValidator('query', type({ 'type?': "'oauth2' | 'oidc'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/custom-providers',
    sValidator(
      'json',
      type({
        provider_type: type("'oauth2' | 'oidc'").describe('Type of OAuth provider'),
        identifier: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .describe(
            "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
          ),
        name: type('string').describe('Human-readable display name'),
        client_id: type('string').describe('OAuth client ID from the provider'),
        'client_secret?': type('string').describe(
          "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
        ),
        'client_auth_method?': type("'client_secret' | 'private_key_jwt'").describe(
          "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
        ),
        'client_assertion_audience?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
          ),
        'acceptable_client_ids?': type('string[]').describe(
          'Additional acceptable client IDs for token validation',
        ),
        'scopes?': type('string[]').describe(
          "OAuth scopes to request (OIDC providers will automatically include 'openid')",
        ),
        'pkce_enabled?': type('boolean').describe('Enable PKCE (Proof Key for Code Exchange)'),
        'attribute_mapping?': type('unknown').describe(
          'Map provider claims to user attributes (cannot map to protected system fields)',
        ),
        'custom_claims_allowlist?': type('string[]').describe(
          "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
        ),
        'authorization_params?': type({ '[string]': 'string' }).describe(
          'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
        ),
        'enabled?': type('boolean').describe('Whether the provider is enabled'),
        'email_optional?': type('boolean').describe(
          'Whether email is optional for users from this provider',
        ),
        'issuer?': type('string.url').describe(
          'OIDC issuer URL (required for provider_type: oidc)',
        ),
        'discovery_url?': type('string.url').describe(
          'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
        ),
        'skip_nonce_check?': type('boolean').describe(
          'Skip nonce validation for OIDC (not recommended for production)',
        ),
        'authorization_url?': type('string.url').describe(
          'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
        ),
        'token_url?': type('string.url').describe(
          'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
        ),
        'userinfo_url?': type('string.url').describe(
          'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
        ),
        'jwks_uri?': type('string.url').describe(
          'JWKS URI for token validation (optional for OAuth2)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/custom-providers/:identifier',
    sValidator('param', type({ identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/custom-providers/:identifier',
    sValidator('param', type({ identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/) })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Human-readable display name'),
        'client_id?': type('string').describe('OAuth client ID'),
        'client_secret?': type('string').describe(
          "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
        ),
        'client_auth_method?': type("'client_secret' | 'private_key_jwt'").describe(
          "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
        ),
        'client_assertion_audience?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
          ),
        'acceptable_client_ids?': type('string[]').describe('Additional acceptable client IDs'),
        'scopes?': type('string[]').describe('OAuth scopes to request'),
        'pkce_enabled?': type('boolean').describe('Enable PKCE'),
        'attribute_mapping?': type('unknown').describe('Map provider claims to user attributes'),
        'custom_claims_allowlist?': type('string[]').describe(
          "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
        ),
        'authorization_params?': type({ '[string]': 'string' }).describe(
          'Additional authorization request parameters as string key-value pairs',
        ),
        'enabled?': type('boolean').describe('Whether the provider is enabled'),
        'email_optional?': type('boolean').describe('Whether email is optional'),
        'issuer?': type('string.url').describe('OIDC issuer URL (for OIDC providers)'),
        'discovery_url?': type('string.url').describe('OIDC discovery URL (for OIDC providers)'),
        'skip_nonce_check?': type('boolean').describe('Skip nonce validation for OIDC'),
        'authorization_url?': type('string.url').describe(
          'OAuth 2.0 authorization endpoint (for OAuth2 providers)',
        ),
        'token_url?': type('string.url').describe(
          'OAuth 2.0 token endpoint (for OAuth2 providers)',
        ),
        'userinfo_url?': type('string.url').describe(
          'OAuth 2.0 userinfo endpoint (for OAuth2 providers)',
        ),
        'jwks_uri?': type('string.url').describe(
          'JWKS URI for token validation (for OAuth2 providers)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/custom-providers/:identifier',
    sValidator('param', type({ identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
