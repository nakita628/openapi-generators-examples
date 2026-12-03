import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CustomOAuthProviderSchemaSchema,
  IdentitySchemaSchema,
  MFAFactorSchemaSchema,
  OAuthClientSchemaSchema,
  SAMLAttributeMappingSchemaSchema,
  SSOProviderSchemaSchema,
  UserSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminGenerateLink: t.procedure
    .input(
      type({
        type: "'magiclink' | 'signup' | 'recovery' | 'email_change_current' | 'email_change_new'",
        email: 'string.email',
        'new_email?': 'string.email',
        'password?': 'string',
        'data?': type({}),
        'redirect_to?': 'string.url',
      }),
    )
    .output(
      type({
        'action_link?': 'string.url',
        'email_otp?': 'string',
        'hashed_token?': 'string',
        'verification_type?': 'string',
        'redirect_to?': 'string.url',
        '+': 'delete',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminAudit: t.procedure
    .input(type({ 'page?': 'number.integer >= 1', 'per_page?': 'number.integer >= 1' }))
    .output(
      type(
        type({
          'id?': 'string.uuid',
          'payload?': type({
            'actor_id?': 'string',
            'actor_via_sso?': type('boolean').describe(
              'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
            ),
            'actor_username?': 'string',
            'actor_name?': 'string',
            'traits?': type({}),
            'action?': type('string').describe(
              'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
            ),
            'log_type?': type('string').describe(
              'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
            ),
          }),
          'created_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'ip_address?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure
    .input(type({ 'page?': 'number.integer >= 1', 'per_page?': 'number.integer >= 1' }))
    .output(type({ 'aud?': 'string', 'users?': type(UserSchemaSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersUserId: t.procedure
    .input(type({ userId: 'string.uuid' }))
    .output(UserSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersUserId: t.procedure
    .input(
      type({
        userId: 'string.uuid',
        'id?': 'string.uuid',
        'aud?': 'string',
        'role?': 'string',
        'email?': type('string').describe(
          "User's primary contact email. In most cases you can uniquely identify a user by their email address, but not in all cases.",
        ),
        'email_confirmed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'phone?': type('string').describe(
          "User's primary contact phone number. In most cases you can uniquely identify a user by their phone number, but not in all cases.",
        ),
        'phone_confirmed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'confirmation_sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'confirmed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'recovery_sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'new_email?': 'string.email',
        'email_change_sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'new_phone?': 'string',
        'phone_change_sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reauthentication_sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_sign_in_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'app_metadata?': type({}),
        'user_metadata?': type({}),
        'factors?': type(MFAFactorSchemaSchema).array(),
        'identities?': type(IdentitySchemaSchema).array(),
        'banned_until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'deleted_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_anonymous?': 'boolean',
      }),
    )
    .output(UserSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUserId: t.procedure
    .input(
      type({
        userId: 'string.uuid',
        'should_soft_delete?': type('boolean').describe(
          'Soft delete the user instead of permanently deleting their account.',
        ),
      }),
    )
    .output(type({ '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersUserIdFactors: t.procedure
    .input(type({ userId: 'string.uuid' }))
    .output(type(MFAFactorSchemaSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersUserIdFactorsFactorId: t.procedure
    .input(type({ userId: 'string.uuid', factorId: 'string.uuid', body: type({}) }))
    .output(MFAFactorSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUserIdFactorsFactorId: t.procedure
    .input(type({ userId: 'string.uuid', factorId: 'string.uuid' }))
    .output(MFAFactorSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSsoProviders: t.procedure
    .output(type({ 'items?': type(SSOProviderSchemaSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminSsoProviders: t.procedure
    .input(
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
    )
    .output(SSOProviderSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSsoProvidersSsoProviderId: t.procedure
    .input(type({ ssoProviderId: 'string.uuid' }))
    .output(SSOProviderSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminSsoProvidersSsoProviderId: t.procedure
    .input(
      type({
        ssoProviderId: 'string.uuid',
        'metadata_url?': 'string.url',
        'metadata_xml?': 'string',
        'domains?': type(type('string').and(/[a-z0-9-]+([.][a-z0-9-]+)*/)).array(),
        'attribute_mapping?': SAMLAttributeMappingSchemaSchema,
      }),
    )
    .output(SSOProviderSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminSsoProvidersSsoProviderId: t.procedure
    .input(type({ ssoProviderId: 'string.uuid' }))
    .output(SSOProviderSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminOauthClients: t.procedure
    .input(type({ 'page?': 'number.integer >= 1', 'per_page?': 'number.integer >= 1' }))
    .output(type({ 'clients?': type(OAuthClientSchemaSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminOauthClients: t.procedure
    .input(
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
    )
    .output(OAuthClientSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminOauthClientsClientId: t.procedure
    .input(type({ client_id: 'string' }))
    .output(OAuthClientSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauthClientsClientId: t.procedure
    .input(
      type({
        client_id: 'string',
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
    )
    .output(OAuthClientSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOauthClientsClientId: t.procedure.input(type({ client_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminOauthClientsClientIdRegenerateSecret: t.procedure
    .input(type({ client_id: 'string' }))
    .output(OAuthClientSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminCustomProviders: t.procedure
    .input(type({ 'type?': "'oauth2' | 'oidc'" }))
    .output(type({ 'providers?': type(CustomOAuthProviderSchemaSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminCustomProviders: t.procedure
    .input(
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
    )
    .output(CustomOAuthProviderSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminCustomProvidersIdentifier: t.procedure
    .input(type({ identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/) }))
    .output(CustomOAuthProviderSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminCustomProvidersIdentifier: t.procedure
    .input(
      type({
        identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/),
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
    )
    .output(CustomOAuthProviderSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminCustomProvidersIdentifier: t.procedure
    .input(type({ identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
