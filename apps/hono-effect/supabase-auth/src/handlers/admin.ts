import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { UserSchemaSchema, SAMLAttributeMappingSchemaSchema } from '../components'

export const adminHandler = new Hono()
  .post(
    '/admin/generate_link',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals([
            'magiclink',
            'signup',
            'recovery',
            'email_change_current',
            'email_change_new',
          ]),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          new_email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          password: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.Struct({})),
          redirect_to: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/audit',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          should_soft_delete: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Soft delete the user instead of permanently deleting their account.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:userId/factors',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:userId/factors/:factorId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()),
          factorId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:userId/factors/:factorId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()),
          factorId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/sso/providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/sso/providers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literal('saml'),
          metadata_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          metadata_xml: Schema.optionalKey(Schema.String),
          domains: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
          ),
          attribute_mapping: Schema.optionalKey(SAMLAttributeMappingSchemaSchema),
          dedicated_scope: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sso/providers/:ssoProviderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ssoProviderId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/sso/providers/:ssoProviderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ssoProviderId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metadata_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          metadata_xml: Schema.optionalKey(Schema.String),
          domains: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/[a-z0-9-]+([.][a-z0-9-]+)*/))),
          ),
          attribute_mapping: Schema.optionalKey(SAMLAttributeMappingSchemaSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/sso/providers/:ssoProviderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ssoProviderId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth/clients',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth/clients',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_name: Schema.String.annotate({
            description: 'Human-readable name of the client application',
          }),
          client_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "URL of the client application's homepage",
            }),
          ),
          logo_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "URL of the client application's logo",
            }),
          ),
          redirect_uris: Schema.Array(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
          client_type: Schema.optionalKey(
            Schema.Literals(['public', 'confidential']).annotate({
              description:
                "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
            }),
          ),
          token_endpoint_auth_method: Schema.optionalKey(
            Schema.Literals(['none', 'client_secret_basic', 'client_secret_post']).annotate({
              description:
                "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
            }),
          ),
          grant_types: Schema.optionalKey(
            Schema.Array(Schema.Literals(['authorization_code', 'refresh_token'])).annotate({
              description:
                'OAuth grant types the client will use (defaults to both if not specified)',
            }),
          ),
          response_types: Schema.optionalKey(
            Schema.Array(Schema.Literal('code')).annotate({
              description: 'OAuth response types the client can use',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({ description: 'Space-separated list of scope values' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth/clients/:client_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth/clients/:client_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable name of the client application',
            }),
          ),
          client_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "URL of the client application's homepage",
            }),
          ),
          logo_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "URL of the client application's logo",
            }),
          ),
          redirect_uris: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ description: 'Array of redirect URIs used by the client' }),
          ),
          grant_types: Schema.optionalKey(
            Schema.Array(Schema.Literals(['authorization_code', 'refresh_token'])).annotate({
              description: 'OAuth grant types the client is authorized to use',
            }),
          ),
          token_endpoint_auth_method: Schema.optionalKey(
            Schema.Literals(['none', 'client_secret_basic', 'client_secret_post']).annotate({
              description:
                "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth/clients/:client_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth/clients/:client_id/regenerate_secret',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/custom-providers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['oauth2', 'oidc'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/custom-providers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_type: Schema.Literals(['oauth2', 'oidc']).annotate({
            description: 'Type of OAuth provider',
          }),
          identifier: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]+$/)).annotate({
            description:
              "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
            jsonSchemaExamples: ['mycompany'],
          }),
          name: Schema.String.annotate({
            description: 'Human-readable display name',
            jsonSchemaExamples: ['My Company SSO'],
          }),
          client_id: Schema.String.annotate({ description: 'OAuth client ID from the provider' }),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
            }),
          ),
          client_auth_method: Schema.Literals(['client_secret', 'private_key_jwt'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('client_secret')))
            .annotate({
              description:
                "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
            }),
          client_assertion_audience: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
            }),
          ),
          acceptable_client_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Additional acceptable client IDs for token validation',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "OAuth scopes to request (OIDC providers will automatically include 'openid')",
              jsonSchemaExamples: [['email', 'profile']],
            }),
          ),
          pkce_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Enable PKCE (Proof Key for Code Exchange)' }),
          attribute_mapping: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Map provider claims to user attributes (cannot map to protected system fields)',
              jsonSchemaExamples: [{ email: 'user_email', name: 'full_name' }],
            }),
          ),
          custom_claims_allowlist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
              jsonSchemaExamples: [['groups', 'org_id']],
            }),
          ),
          authorization_params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
              jsonSchemaExamples: [{ prompt: 'consent' }],
            }),
          ),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether the provider is enabled',
          }),
          email_optional: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether email is optional for users from this provider' }),
          issuer: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OIDC issuer URL (required for provider_type: oidc)',
              jsonSchemaExamples: ['https://accounts.google.com'],
            }),
          ),
          discovery_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
            }),
          ),
          skip_nonce_check: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Skip nonce validation for OIDC (not recommended for production)',
          }),
          authorization_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
              jsonSchemaExamples: ['https://provider.com/oauth/authorize'],
            }),
          ),
          token_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
              jsonSchemaExamples: ['https://provider.com/oauth/token'],
            }),
          ),
          userinfo_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
              jsonSchemaExamples: ['https://provider.com/oauth/userinfo'],
            }),
          ),
          jwks_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'JWKS URI for token validation (optional for OAuth2)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/custom-providers/:identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String.check(Schema.isPattern(/^custom:[a-zA-Z0-9_-]+$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/custom-providers/:identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String.check(Schema.isPattern(/^custom:[a-zA-Z0-9_-]+$/)),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-readable display name' }),
          ),
          client_id: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth client ID' })),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
            }),
          ),
          client_auth_method: Schema.optionalKey(
            Schema.Literals(['client_secret', 'private_key_jwt']).annotate({
              description:
                "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
            }),
          ),
          client_assertion_audience: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
            }),
          ),
          acceptable_client_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Additional acceptable client IDs',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'OAuth scopes to request' }),
          ),
          pkce_enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enable PKCE' })),
          attribute_mapping: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Map provider claims to user attributes' }),
          ),
          custom_claims_allowlist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
            }),
          ),
          authorization_params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Additional authorization request parameters as string key-value pairs',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the provider is enabled' }),
          ),
          email_optional: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether email is optional' }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OIDC issuer URL (for OIDC providers)',
            }),
          ),
          discovery_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OIDC discovery URL (for OIDC providers)',
            }),
          ),
          skip_nonce_check: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Skip nonce validation for OIDC' }),
          ),
          authorization_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OAuth 2.0 authorization endpoint (for OAuth2 providers)',
            }),
          ),
          token_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OAuth 2.0 token endpoint (for OAuth2 providers)',
            }),
          ),
          userinfo_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'OAuth 2.0 userinfo endpoint (for OAuth2 providers)',
            }),
          ),
          jwks_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'JWKS URI for token validation (for OAuth2 providers)',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String.check(Schema.isPattern(/^custom:[a-zA-Z0-9_-]+$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
