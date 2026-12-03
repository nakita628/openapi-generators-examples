import { t, type UnwrapSchema } from 'elysia'
import {
  CustomOAuthProviderSchemaSchema,
  MFAFactorSchemaSchema,
  OAuthClientSchemaSchema,
  SAMLAttributeMappingSchemaSchema,
  SSOProviderSchemaSchema,
  UserSchemaSchema,
} from '../../components/schemas'

export const AdminModel = {
  postAdminGenerate_linkBody: t.Object({
    type: t.UnionEnum(
      ['magiclink', 'signup', 'recovery', 'email_change_current', 'email_change_new'],
      { default: undefined },
    ),
    email: t.String({ format: 'email' }),
    new_email: t.Optional(t.String({ format: 'email' })),
    password: t.Optional(t.String()),
    data: t.Optional(t.Object({})),
    redirect_to: t.Optional(t.String({ format: 'uri' })),
  }),
  postAdminGenerate_linkResponse200: t.Object({
    action_link: t.Optional(t.String({ format: 'uri' })),
    email_otp: t.Optional(t.String()),
    hashed_token: t.Optional(t.String()),
    verification_type: t.Optional(t.String()),
    redirect_to: t.Optional(t.String({ format: 'uri' })),
  }),
  getAdminAuditQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 50 })),
  }),
  getAdminAuditResponse200: t.Array(
    t.Object({
      id: t.Optional(t.String({ format: 'uuid' })),
      payload: t.Optional(
        t.Object({
          actor_id: t.Optional(t.String()),
          actor_via_sso: t.Optional(
            t.Boolean({
              description:
                'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
            }),
          ),
          actor_username: t.Optional(t.String()),
          actor_name: t.Optional(t.String()),
          traits: t.Optional(t.Object({})),
          action: t.Optional(
            t.String({
              description:
                'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
            }),
          ),
          log_type: t.Optional(
            t.String({
              description:
                'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
            }),
          ),
        }),
      ),
      created_at: t.Optional(t.Date()),
      ip_address: t.Optional(t.String()),
    }),
  ),
  getAdminUsersQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 50 })),
  }),
  getAdminUsersResponse200: t.Object({
    aud: t.Optional(t.String({ deprecated: true })),
    users: t.Optional(t.Array(UserSchemaSchema)),
  }),
  getAdminUsersByUserIdParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  putAdminUsersByUserIdParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  deleteAdminUsersByUserIdParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  deleteAdminUsersByUserIdBody: t.Object({
    should_soft_delete: t.Optional(
      t.Boolean({
        description: 'Soft delete the user instead of permanently deleting their account.',
        default: false,
      }),
    ),
  }),
  deleteAdminUsersByUserIdResponse200: t.Object({}, { additionalProperties: false, example: {} }),
  getAdminUsersByUserIdFactorsParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  getAdminUsersByUserIdFactorsResponse200: t.Array(MFAFactorSchemaSchema),
  putAdminUsersByUserIdFactorsByFactorIdParams: t.Object({
    userId: t.String({ format: 'uuid' }),
    factorId: t.String({ format: 'uuid' }),
  }),
  putAdminUsersByUserIdFactorsByFactorIdBody: t.Object({}),
  deleteAdminUsersByUserIdFactorsByFactorIdParams: t.Object({
    userId: t.String({ format: 'uuid' }),
    factorId: t.String({ format: 'uuid' }),
  }),
  getAdminSsoProvidersResponse200: t.Object({
    items: t.Optional(t.Array(SSOProviderSchemaSchema)),
  }),
  postAdminSsoProvidersBody: t.Object({
    type: t.Literal('saml'),
    metadata_url: t.Optional(t.String({ format: 'uri' })),
    metadata_xml: t.Optional(t.String()),
    domains: t.Optional(t.Array(t.String({ format: 'hostname' }))),
    attribute_mapping: t.Optional(SAMLAttributeMappingSchemaSchema),
    dedicated_scope: t.Optional(
      t.Boolean({
        description:
          "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
      }),
    ),
  }),
  getAdminSsoProvidersBySsoProviderIdParams: t.Object({
    ssoProviderId: t.String({ format: 'uuid' }),
  }),
  putAdminSsoProvidersBySsoProviderIdParams: t.Object({
    ssoProviderId: t.String({ format: 'uuid' }),
  }),
  putAdminSsoProvidersBySsoProviderIdBody: t.Object({
    metadata_url: t.Optional(t.String({ format: 'uri' })),
    metadata_xml: t.Optional(t.String()),
    domains: t.Optional(t.Array(t.String({ pattern: '[a-z0-9-]+([.][a-z0-9-]+)*' }))),
    attribute_mapping: t.Optional(SAMLAttributeMappingSchemaSchema),
  }),
  deleteAdminSsoProvidersBySsoProviderIdParams: t.Object({
    ssoProviderId: t.String({ format: 'uuid' }),
  }),
  getAdminOauthClientsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 50 })),
  }),
  getAdminOauthClientsResponse200: t.Object({
    clients: t.Optional(t.Array(OAuthClientSchemaSchema)),
  }),
  postAdminOauthClientsBody: t.Object({
    client_name: t.String({ description: 'Human-readable name of the client application' }),
    client_uri: t.Optional(
      t.String({ format: 'uri', description: "URL of the client application's homepage" }),
    ),
    logo_uri: t.Optional(
      t.String({ format: 'uri', description: "URL of the client application's logo" }),
    ),
    redirect_uris: t.Array(t.String({ format: 'uri' }), {
      description: 'Array of redirect URIs used by the client (maximum 10)',
    }),
    client_type: t.Optional(
      t.UnionEnum(['public', 'confidential'], {
        description:
          "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
        default: undefined,
      }),
    ),
    token_endpoint_auth_method: t.Optional(
      t.UnionEnum(['none', 'client_secret_basic', 'client_secret_post'], {
        description:
          "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
        default: undefined,
      }),
    ),
    grant_types: t.Optional(
      t.Array(t.UnionEnum(['authorization_code', 'refresh_token'], { default: undefined }), {
        description: 'OAuth grant types the client will use (defaults to both if not specified)',
      }),
    ),
    response_types: t.Optional(
      t.Array(t.Literal('code'), { description: 'OAuth response types the client can use' }),
    ),
    scope: t.Optional(t.String({ description: 'Space-separated list of scope values' })),
  }),
  getAdminOauthClientsByClient_idParams: t.Object({ client_id: t.String() }),
  putAdminOauthClientsByClient_idParams: t.Object({ client_id: t.String() }),
  putAdminOauthClientsByClient_idBody: t.Object({
    client_name: t.Optional(
      t.String({ description: 'Human-readable name of the client application' }),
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
    token_endpoint_auth_method: t.Optional(
      t.UnionEnum(['none', 'client_secret_basic', 'client_secret_post'], {
        description:
          "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
        default: undefined,
      }),
    ),
  }),
  deleteAdminOauthClientsByClient_idParams: t.Object({ client_id: t.String() }),
  postAdminOauthClientsByClient_idRegenerate_secretParams: t.Object({ client_id: t.String() }),
  getAdminCustomProvidersQuery: t.Object({
    type: t.Optional(t.UnionEnum(['oauth2', 'oidc'], { default: undefined })),
  }),
  getAdminCustomProvidersResponse200: t.Object({
    providers: t.Optional(t.Array(CustomOAuthProviderSchemaSchema)),
  }),
  postAdminCustomProvidersBody: t.Object({
    provider_type: t.UnionEnum(['oauth2', 'oidc'], {
      description: 'Type of OAuth provider',
      default: undefined,
    }),
    identifier: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      example: 'mycompany',
      description:
        "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
    }),
    name: t.String({ example: 'My Company SSO', description: 'Human-readable display name' }),
    client_id: t.String({ description: 'OAuth client ID from the provider' }),
    client_secret: t.Optional(
      t.String({
        description:
          "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
      }),
    ),
    client_auth_method: t.Optional(
      t.UnionEnum(['client_secret', 'private_key_jwt'], {
        description:
          "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
        default: 'client_secret',
      }),
    ),
    client_assertion_audience: t.Optional(
      t.String({
        maxLength: 2048,
        description:
          "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
      }),
    ),
    acceptable_client_ids: t.Optional(
      t.Array(t.String(), { description: 'Additional acceptable client IDs for token validation' }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        example: ['email', 'profile'],
        description: "OAuth scopes to request (OIDC providers will automatically include 'openid')",
      }),
    ),
    pkce_enabled: t.Optional(
      t.Boolean({ description: 'Enable PKCE (Proof Key for Code Exchange)', default: true }),
    ),
    attribute_mapping: t.Optional(
      t.Object(
        {},
        {
          example: { email: 'user_email', name: 'full_name' },
          description:
            'Map provider claims to user attributes (cannot map to protected system fields)',
        },
      ),
    ),
    custom_claims_allowlist: t.Optional(
      t.Array(t.String(), {
        example: ['groups', 'org_id'],
        description:
          "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
      }),
    ),
    authorization_params: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { prompt: 'consent' },
        description:
          'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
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
        description: 'OIDC issuer URL (required for provider_type: oidc)',
      }),
    ),
    discovery_url: t.Optional(
      t.String({
        format: 'uri',
        description:
          'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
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
        example: 'https://provider.com/oauth/authorize',
        description: 'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
      }),
    ),
    token_url: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://provider.com/oauth/token',
        description: 'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
      }),
    ),
    userinfo_url: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://provider.com/oauth/userinfo',
        description: 'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
      }),
    ),
    jwks_uri: t.Optional(
      t.String({
        format: 'uri',
        description: 'JWKS URI for token validation (optional for OAuth2)',
      }),
    ),
  }),
  getAdminCustomProvidersByIdentifierParams: t.Object({
    identifier: t.String({ pattern: '^custom:[a-zA-Z0-9_-]+$' }),
  }),
  putAdminCustomProvidersByIdentifierParams: t.Object({
    identifier: t.String({ pattern: '^custom:[a-zA-Z0-9_-]+$' }),
  }),
  putAdminCustomProvidersByIdentifierBody: t.Object({
    name: t.Optional(t.String({ description: 'Human-readable display name' })),
    client_id: t.Optional(t.String({ description: 'OAuth client ID' })),
    client_secret: t.Optional(
      t.String({
        description:
          "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
      }),
    ),
    client_auth_method: t.Optional(
      t.UnionEnum(['client_secret', 'private_key_jwt'], {
        description:
          "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
        default: undefined,
      }),
    ),
    client_assertion_audience: t.Optional(
      t.String({
        maxLength: 2048,
        description:
          "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
      }),
    ),
    acceptable_client_ids: t.Optional(
      t.Array(t.String(), { description: 'Additional acceptable client IDs' }),
    ),
    scopes: t.Optional(t.Array(t.String(), { description: 'OAuth scopes to request' })),
    pkce_enabled: t.Optional(t.Boolean({ description: 'Enable PKCE' })),
    attribute_mapping: t.Optional(
      t.Object({}, { description: 'Map provider claims to user attributes' }),
    ),
    custom_claims_allowlist: t.Optional(
      t.Array(t.String(), {
        description:
          "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
      }),
    ),
    authorization_params: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Additional authorization request parameters as string key-value pairs',
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Whether the provider is enabled' })),
    email_optional: t.Optional(t.Boolean({ description: 'Whether email is optional' })),
    issuer: t.Optional(
      t.String({ format: 'uri', description: 'OIDC issuer URL (for OIDC providers)' }),
    ),
    discovery_url: t.Optional(
      t.String({ format: 'uri', description: 'OIDC discovery URL (for OIDC providers)' }),
    ),
    skip_nonce_check: t.Optional(t.Boolean({ description: 'Skip nonce validation for OIDC' })),
    authorization_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'OAuth 2.0 authorization endpoint (for OAuth2 providers)',
      }),
    ),
    token_url: t.Optional(
      t.String({ format: 'uri', description: 'OAuth 2.0 token endpoint (for OAuth2 providers)' }),
    ),
    userinfo_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'OAuth 2.0 userinfo endpoint (for OAuth2 providers)',
      }),
    ),
    jwks_uri: t.Optional(
      t.String({
        format: 'uri',
        description: 'JWKS URI for token validation (for OAuth2 providers)',
      }),
    ),
  }),
  deleteAdminCustomProvidersByIdentifierParams: t.Object({
    identifier: t.String({ pattern: '^custom:[a-zA-Z0-9_-]+$' }),
  }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
