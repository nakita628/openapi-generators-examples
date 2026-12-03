import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UserSchemaSchema, SAMLAttributeMappingSchemaSchema } from '../components'

export const adminHandler = new Hono()
  .post(
    '/admin/generate_link',
    tbValidator(
      'json',
      Type.Object({
        type: Type.Union([
          Type.Literal('magiclink'),
          Type.Literal('signup'),
          Type.Literal('recovery'),
          Type.Literal('email_change_current'),
          Type.Literal('email_change_new'),
        ]),
        email: Type.String({ format: 'email' }),
        new_email: Type.Optional(Type.String({ format: 'email' })),
        password: Type.Optional(Type.String()),
        data: Type.Optional(Type.Object({})),
        redirect_to: Type.Optional(Type.String({ format: 'uri' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/audit',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        should_soft_delete: Type.Optional(
          Type.Boolean({
            description: 'Soft delete the user instead of permanently deleting their account.',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:userId/factors',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:userId/factors/:factorId',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({ format: 'uuid' }),
        factorId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:userId/factors/:factorId',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({ format: 'uuid' }),
        factorId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/sso/providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/sso/providers',
    tbValidator(
      'json',
      Type.Object({
        type: Type.Literal('saml'),
        metadata_url: Type.Optional(Type.String({ format: 'uri' })),
        metadata_xml: Type.Optional(Type.String()),
        domains: Type.Optional(Type.Array(Type.String())),
        attribute_mapping: Type.Optional(SAMLAttributeMappingSchemaSchema),
        dedicated_scope: Type.Optional(
          Type.Boolean({
            description:
              "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sso/providers/:ssoProviderId',
    tbValidator('param', Type.Object({ ssoProviderId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/sso/providers/:ssoProviderId',
    tbValidator('param', Type.Object({ ssoProviderId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        metadata_url: Type.Optional(Type.String({ format: 'uri' })),
        metadata_xml: Type.Optional(Type.String()),
        domains: Type.Optional(Type.Array(Type.String({ pattern: '[a-z0-9-]+([.][a-z0-9-]+)*' }))),
        attribute_mapping: Type.Optional(SAMLAttributeMappingSchemaSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/sso/providers/:ssoProviderId',
    tbValidator('param', Type.Object({ ssoProviderId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth/clients',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth/clients',
    tbValidator(
      'json',
      Type.Object({
        client_name: Type.String({ description: 'Human-readable name of the client application' }),
        client_uri: Type.Optional(
          Type.String({ format: 'uri', description: "URL of the client application's homepage" }),
        ),
        logo_uri: Type.Optional(
          Type.String({ format: 'uri', description: "URL of the client application's logo" }),
        ),
        redirect_uris: Type.Array(Type.String({ format: 'uri' }), {
          description: 'Array of redirect URIs used by the client (maximum 10)',
        }),
        client_type: Type.Optional(
          Type.Union([Type.Literal('public'), Type.Literal('confidential')], {
            description:
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
          }),
        ),
        token_endpoint_auth_method: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('client_secret_basic'),
              Type.Literal('client_secret_post'),
            ],
            {
              description:
                "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
            },
          ),
        ),
        grant_types: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('authorization_code'), Type.Literal('refresh_token')]),
            {
              description:
                'OAuth grant types the client will use (defaults to both if not specified)',
            },
          ),
        ),
        response_types: Type.Optional(
          Type.Array(Type.Literal('code'), {
            description: 'OAuth response types the client can use',
          }),
        ),
        scope: Type.Optional(Type.String({ description: 'Space-separated list of scope values' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth/clients/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth/clients/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        client_name: Type.Optional(
          Type.String({ description: 'Human-readable name of the client application' }),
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
          Type.Array(
            Type.Union([Type.Literal('authorization_code'), Type.Literal('refresh_token')]),
            { description: 'OAuth grant types the client is authorized to use' },
          ),
        ),
        token_endpoint_auth_method: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('client_secret_basic'),
              Type.Literal('client_secret_post'),
            ],
            {
              description:
                "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth/clients/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth/clients/:client_id/regenerate_secret',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/custom-providers',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.Union([Type.Literal('oauth2'), Type.Literal('oidc')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/custom-providers',
    tbValidator(
      'json',
      Type.Object({
        provider_type: Type.Union([Type.Literal('oauth2'), Type.Literal('oidc')], {
          description: 'Type of OAuth provider',
        }),
        identifier: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          description:
            "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
          examples: ['mycompany'],
        }),
        name: Type.String({
          description: 'Human-readable display name',
          examples: ['My Company SSO'],
        }),
        client_id: Type.String({ description: 'OAuth client ID from the provider' }),
        client_secret: Type.Optional(
          Type.String({
            description:
              "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
          }),
        ),
        client_auth_method: Type.Optional(
          Type.Union([Type.Literal('client_secret'), Type.Literal('private_key_jwt')], {
            description:
              "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
            default: 'client_secret',
          }),
        ),
        client_assertion_audience: Type.Optional(
          Type.String({
            maxLength: 2048,
            description:
              "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
          }),
        ),
        acceptable_client_ids: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Additional acceptable client IDs for token validation',
          }),
        ),
        scopes: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "OAuth scopes to request (OIDC providers will automatically include 'openid')",
            examples: [['email', 'profile']],
          }),
        ),
        pkce_enabled: Type.Optional(
          Type.Boolean({ description: 'Enable PKCE (Proof Key for Code Exchange)', default: true }),
        ),
        attribute_mapping: Type.Optional(
          Type.Any({
            description:
              'Map provider claims to user attributes (cannot map to protected system fields)',
            examples: [{ email: 'user_email', name: 'full_name' }],
          }),
        ),
        custom_claims_allowlist: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
            examples: [['groups', 'org_id']],
          }),
        ),
        authorization_params: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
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
            description: 'OIDC issuer URL (required for provider_type: oidc)',
            examples: ['https://accounts.google.com'],
          }),
        ),
        discovery_url: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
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
            description: 'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
            examples: ['https://provider.com/oauth/authorize'],
          }),
        ),
        token_url: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
            examples: ['https://provider.com/oauth/token'],
          }),
        ),
        userinfo_url: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
            examples: ['https://provider.com/oauth/userinfo'],
          }),
        ),
        jwks_uri: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'JWKS URI for token validation (optional for OAuth2)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/custom-providers/:identifier',
    tbValidator(
      'param',
      Type.Object({ identifier: Type.String({ pattern: '^custom:[a-zA-Z0-9_-]+$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/custom-providers/:identifier',
    tbValidator(
      'param',
      Type.Object({ identifier: Type.String({ pattern: '^custom:[a-zA-Z0-9_-]+$' }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Human-readable display name' })),
        client_id: Type.Optional(Type.String({ description: 'OAuth client ID' })),
        client_secret: Type.Optional(
          Type.String({
            description:
              "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
          }),
        ),
        client_auth_method: Type.Optional(
          Type.Union([Type.Literal('client_secret'), Type.Literal('private_key_jwt')], {
            description:
              "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
          }),
        ),
        client_assertion_audience: Type.Optional(
          Type.String({
            maxLength: 2048,
            description:
              "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
          }),
        ),
        acceptable_client_ids: Type.Optional(
          Type.Array(Type.String(), { description: 'Additional acceptable client IDs' }),
        ),
        scopes: Type.Optional(
          Type.Array(Type.String(), { description: 'OAuth scopes to request' }),
        ),
        pkce_enabled: Type.Optional(Type.Boolean({ description: 'Enable PKCE' })),
        attribute_mapping: Type.Optional(
          Type.Any({ description: 'Map provider claims to user attributes' }),
        ),
        custom_claims_allowlist: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
          }),
        ),
        authorization_params: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description: 'Additional authorization request parameters as string key-value pairs',
          }),
        ),
        enabled: Type.Optional(Type.Boolean({ description: 'Whether the provider is enabled' })),
        email_optional: Type.Optional(Type.Boolean({ description: 'Whether email is optional' })),
        issuer: Type.Optional(
          Type.String({ format: 'uri', description: 'OIDC issuer URL (for OIDC providers)' }),
        ),
        discovery_url: Type.Optional(
          Type.String({ format: 'uri', description: 'OIDC discovery URL (for OIDC providers)' }),
        ),
        skip_nonce_check: Type.Optional(
          Type.Boolean({ description: 'Skip nonce validation for OIDC' }),
        ),
        authorization_url: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'OAuth 2.0 authorization endpoint (for OAuth2 providers)',
          }),
        ),
        token_url: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'OAuth 2.0 token endpoint (for OAuth2 providers)',
          }),
        ),
        userinfo_url: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'OAuth 2.0 userinfo endpoint (for OAuth2 providers)',
          }),
        ),
        jwks_uri: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'JWKS URI for token validation (for OAuth2 providers)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/custom-providers/:identifier',
    tbValidator(
      'param',
      Type.Object({ identifier: Type.String({ pattern: '^custom:[a-zA-Z0-9_-]+$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
