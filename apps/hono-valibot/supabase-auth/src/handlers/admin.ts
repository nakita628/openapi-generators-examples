import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserSchemaSchema, SAMLAttributeMappingSchemaSchema } from '../components'

export const adminHandler = new Hono()
  .post(
    '/admin/generate_link',
    sValidator(
      'json',
      v.object({
        type: v.picklist([
          'magiclink',
          'signup',
          'recovery',
          'email_change_current',
          'email_change_new',
        ]),
        email: v.pipe(v.string(), v.email()),
        new_email: v.optional(v.pipe(v.string(), v.email())),
        password: v.optional(v.string()),
        data: v.optional(v.object({})),
        redirect_to: v.optional(v.pipe(v.string(), v.url())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/audit',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:userId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:userId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', UserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:userId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        should_soft_delete: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Soft delete the user instead of permanently deleting their account.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:userId/factors',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:userId/factors/:factorId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        factorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:userId/factors/:factorId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        factorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/sso/providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/sso/providers',
    sValidator(
      'json',
      v.object({
        type: v.literal('saml'),
        metadata_url: v.optional(v.pipe(v.string(), v.url())),
        metadata_xml: v.optional(v.string()),
        domains: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
            ),
          ),
        ),
        attribute_mapping: v.optional(SAMLAttributeMappingSchemaSchema),
        dedicated_scope: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sso/providers/:ssoProviderId',
    sValidator(
      'param',
      v.object({
        ssoProviderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/sso/providers/:ssoProviderId',
    sValidator(
      'param',
      v.object({
        ssoProviderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          metadata_url: v.pipe(v.string(), v.url()),
          metadata_xml: v.string(),
          domains: v.array(v.pipe(v.string(), v.regex(/[a-z0-9-]+([.][a-z0-9-]+)*/))),
          attribute_mapping: SAMLAttributeMappingSchemaSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/sso/providers/:ssoProviderId',
    sValidator(
      'param',
      v.object({
        ssoProviderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth/clients',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth/clients',
    sValidator(
      'json',
      v.object({
        client_name: v.pipe(
          v.string(),
          v.description('Human-readable name of the client application'),
        ),
        client_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's homepage"),
          ),
        ),
        logo_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's logo"),
          ),
        ),
        redirect_uris: v.pipe(
          v.array(v.pipe(v.string(), v.url())),
          v.description('Array of redirect URIs used by the client (maximum 10)'),
        ),
        client_type: v.optional(
          v.pipe(
            v.picklist(['public', 'confidential']),
            v.description(
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
            ),
          ),
        ),
        token_endpoint_auth_method: v.optional(
          v.pipe(
            v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
            v.description(
              "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
            ),
          ),
        ),
        grant_types: v.optional(
          v.pipe(
            v.array(v.picklist(['authorization_code', 'refresh_token'])),
            v.description(
              'OAuth grant types the client will use (defaults to both if not specified)',
            ),
          ),
        ),
        response_types: v.optional(
          v.pipe(
            v.array(v.literal('code')),
            v.description('OAuth response types the client can use'),
          ),
        ),
        scope: v.optional(
          v.pipe(v.string(), v.description('Space-separated list of scope values')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth/clients/:client_id',
    sValidator('param', v.object({ client_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth/clients/:client_id',
    sValidator('param', v.object({ client_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          client_name: v.pipe(
            v.string(),
            v.description('Human-readable name of the client application'),
          ),
          client_uri: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's homepage"),
          ),
          logo_uri: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's logo"),
          ),
          redirect_uris: v.pipe(
            v.array(v.pipe(v.string(), v.url())),
            v.description('Array of redirect URIs used by the client'),
          ),
          grant_types: v.pipe(
            v.array(v.picklist(['authorization_code', 'refresh_token'])),
            v.description('OAuth grant types the client is authorized to use'),
          ),
          token_endpoint_auth_method: v.pipe(
            v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
            v.description(
              "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth/clients/:client_id',
    sValidator('param', v.object({ client_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth/clients/:client_id/regenerate_secret',
    sValidator('param', v.object({ client_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/custom-providers',
    sValidator('query', v.partial(v.object({ type: v.picklist(['oauth2', 'oidc']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/custom-providers',
    sValidator(
      'json',
      v.object({
        provider_type: v.pipe(
          v.picklist(['oauth2', 'oidc']),
          v.description('Type of OAuth provider'),
        ),
        identifier: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/)),
          v.description(
            "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
          ),
          v.metadata({ examples: ['mycompany'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Human-readable display name'),
          v.metadata({ examples: ['My Company SSO'] }),
        ),
        client_id: v.pipe(v.string(), v.description('OAuth client ID from the provider')),
        client_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
            ),
          ),
        ),
        client_auth_method: v.pipe(
          v.optional(v.picklist(['client_secret', 'private_key_jwt']), 'client_secret'),
          v.description(
            "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
          ),
        ),
        client_assertion_audience: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
            ),
          ),
        ),
        acceptable_client_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Additional acceptable client IDs for token validation'),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "OAuth scopes to request (OIDC providers will automatically include 'openid')",
            ),
            v.metadata({ examples: [['email', 'profile']] }),
          ),
        ),
        pkce_enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Enable PKCE (Proof Key for Code Exchange)'),
        ),
        attribute_mapping: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Map provider claims to user attributes (cannot map to protected system fields)',
            ),
            v.metadata({ examples: [{ email: 'user_email', name: 'full_name' }] }),
          ),
        ),
        custom_claims_allowlist: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
            ),
            v.metadata({ examples: [['groups', 'org_id']] }),
          ),
        ),
        authorization_params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
            ),
            v.metadata({ examples: [{ prompt: 'consent' }] }),
          ),
        ),
        enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether the provider is enabled'),
        ),
        email_optional: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether email is optional for users from this provider'),
        ),
        issuer: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OIDC issuer URL (required for provider_type: oidc)'),
            v.metadata({ examples: ['https://accounts.google.com'] }),
          ),
        ),
        discovery_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
            ),
          ),
        ),
        skip_nonce_check: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Skip nonce validation for OIDC (not recommended for production)'),
        ),
        authorization_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 authorization endpoint (required for provider_type: oauth2)'),
            v.metadata({ examples: ['https://provider.com/oauth/authorize'] }),
          ),
        ),
        token_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 token endpoint (required for provider_type: oauth2)'),
            v.metadata({ examples: ['https://provider.com/oauth/token'] }),
          ),
        ),
        userinfo_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)'),
            v.metadata({ examples: ['https://provider.com/oauth/userinfo'] }),
          ),
        ),
        jwks_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('JWKS URI for token validation (optional for OAuth2)'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/custom-providers/:identifier',
    sValidator(
      'param',
      v.object({ identifier: v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/custom-providers/:identifier',
    sValidator(
      'param',
      v.object({ identifier: v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Human-readable display name')),
          client_id: v.pipe(v.string(), v.description('OAuth client ID')),
          client_secret: v.pipe(
            v.string(),
            v.description(
              "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
            ),
          ),
          client_auth_method: v.pipe(
            v.picklist(['client_secret', 'private_key_jwt']),
            v.description(
              "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
            ),
          ),
          client_assertion_audience: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
            ),
          ),
          acceptable_client_ids: v.pipe(
            v.array(v.string()),
            v.description('Additional acceptable client IDs'),
          ),
          scopes: v.pipe(v.array(v.string()), v.description('OAuth scopes to request')),
          pkce_enabled: v.pipe(v.boolean(), v.description('Enable PKCE')),
          attribute_mapping: v.pipe(
            v.any(),
            v.description('Map provider claims to user attributes'),
          ),
          custom_claims_allowlist: v.pipe(
            v.array(v.string()),
            v.description(
              "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
            ),
          ),
          authorization_params: v.pipe(
            v.record(v.string(), v.string()),
            v.description('Additional authorization request parameters as string key-value pairs'),
          ),
          enabled: v.pipe(v.boolean(), v.description('Whether the provider is enabled')),
          email_optional: v.pipe(v.boolean(), v.description('Whether email is optional')),
          issuer: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OIDC issuer URL (for OIDC providers)'),
          ),
          discovery_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OIDC discovery URL (for OIDC providers)'),
          ),
          skip_nonce_check: v.pipe(v.boolean(), v.description('Skip nonce validation for OIDC')),
          authorization_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 authorization endpoint (for OAuth2 providers)'),
          ),
          token_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 token endpoint (for OAuth2 providers)'),
          ),
          userinfo_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 userinfo endpoint (for OAuth2 providers)'),
          ),
          jwks_uri: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('JWKS URI for token validation (for OAuth2 providers)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/custom-providers/:identifier',
    sValidator(
      'param',
      v.object({ identifier: v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
