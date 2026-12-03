import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  APIAllCertificateBasicsSchema,
  APIAllCertificatesSchema,
  APICertificateStatusMessageSchema,
  APIDefinitionSchema,
  AccessDefinitionSchema,
  AnalyticsPluginConfigSchema,
  ApiAllKeysSchema,
  ApiModifyKeySuccessSchema,
  ApiStatusMessageSchema,
  AuthConfigSchema,
  AuthProviderMetaSchema,
  BasicAuthDataSchema,
  BooleanQueryParamSchema,
  CORSConfigSchema,
  CacheOptionsSchema,
  CertsCertificateMetaSchema,
  ErrorOverrideSchema,
  EventHandlerMetaConfigSchema,
  ExternalOAuthSchema,
  GlobalRateLimitSchema,
  GraphAccessDefinitionSchema,
  GraphQLConfigSchema,
  JWTDataSchema,
  MiddlewareSectionSchema,
  MonitorSchema,
  NewClientRequestSchema,
  NotificationsManagerSchema,
  OASSchemaResponseSchema,
  OAuthClientTokenSchema,
  OpenIDOptionsSchema,
  PaginatedOAuthClientTokensSchema,
  PolicyPartitionsSchema,
  PolicySchema,
  ProxyConfigSchema,
  RateLimitSmoothingSchema,
  RequestSigningMetaSchema,
  ResponseProcessorSchema,
  ScopesSchema,
  SessionProviderMetaSchema,
  SessionStateSchema,
  TraceRequestSchema,
  TraceResponseSchema,
  TykVendorExtensionSchema,
  UptimeTestsSchema,
  VersionDataSchema,
  VersionDefinitionSchema,
  VersionMetasSchema,
} from '../components'

const t = initTRPC.create()

export const tykRouter = t.router({
  getTykApis: t.procedure.output(type(APIDefinitionSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTykApis: t.procedure
    .input(
      type({
        'base_api_id?': 'string',
        'base_api_version_name?': 'string',
        'new_version_name?': 'string',
        'set_default?': 'boolean',
        'CORS?': CORSConfigSchema,
        'active?': 'boolean',
        'allowed_ips?': 'string[] | null',
        'analytics_plugin?': AnalyticsPluginConfigSchema,
        'api_id?': 'string',
        'auth?': AuthConfigSchema,
        'auth_configs?': type(type({ '[string]': AuthConfigSchema })).or('null'),
        'auth_provider?': AuthProviderMetaSchema,
        'base_identity_provided_by?': 'string',
        'basic_auth?': type({
          'body_password_regexp?': 'string',
          'body_user_regexp?': 'string',
          'cache_ttl?': 'number.integer',
          'disable_caching?': 'boolean',
          'extract_from_body?': 'boolean',
        }),
        'blacklisted_ips?': 'string[] | null',
        'cache_options?': CacheOptionsSchema,
        'certificate_pinning_disabled?': 'boolean',
        'certificates?': 'string[] | null',
        'client_certificates?': 'string[] | null',
        'config_data?': type(type({ '[string]': 'unknown' })).or('null'),
        'config_data_disabled?': 'boolean',
        'custom_middleware?': MiddlewareSectionSchema,
        'custom_middleware_bundle?': 'string',
        'custom_middleware_bundle_disabled?': 'boolean',
        'custom_plugin_auth_enabled?': 'boolean',
        'definition?': VersionDefinitionSchema,
        'detailed_tracing?': 'boolean',
        'disable_quota?': 'boolean',
        'disable_rate_limit?': 'boolean',
        'do_not_track?': 'boolean',
        'domain?': 'string',
        'domain_disabled?': 'boolean',
        'dont_set_quota_on_create?': 'boolean',
        'enable_batch_request_support?': 'boolean',
        'enable_context_vars?': 'boolean',
        'enable_coprocess_auth?': 'boolean',
        'enable_detailed_recording?': 'boolean',
        'enable_ip_blacklisting?': 'boolean',
        'enable_ip_whitelisting?': 'boolean',
        'enable_jwt?': 'boolean',
        'enable_proxy_protocol?': 'boolean',
        'enable_signature_checking?': 'boolean',
        'event_handlers?': EventHandlerMetaConfigSchema,
        'expiration?': 'string',
        'expire_analytics_after?': 'number.integer',
        'external_oauth?': ExternalOAuthSchema,
        'global_rate_limit?': GlobalRateLimitSchema,
        'graphql?': GraphQLConfigSchema,
        'hmac_allowed_algorithms?': 'string[] | null',
        'hmac_allowed_clock_skew?': 'number',
        'id?': 'string',
        'idp_client_id_mapping_disabled?': 'boolean',
        'internal?': 'boolean',
        'is_oas?': 'boolean',
        'jwt_client_base_field?': 'string',
        'jwt_default_policies?': 'string[] | null',
        'jwt_expires_at_validation_skew?': 'number.integer >= 0',
        'jwt_identity_base_field?': 'string',
        'jwt_issued_at_validation_skew?': 'number.integer >= 0',
        'jwt_not_before_validation_skew?': 'number.integer >= 0',
        'jwt_policy_field_name?': 'string',
        'jwt_scope_claim_name?': 'string',
        'jwt_scope_to_policy_mapping?': type(type({ '[string]': 'string' })).or('null'),
        'jwt_signing_method?': 'string',
        'jwt_skip_kid?': 'boolean',
        'jwt_source?': 'string',
        'listen_port?': 'number.integer',
        'name?': 'string',
        'notifications?': NotificationsManagerSchema,
        'oauth_meta?': type({
          'allowed_access_types?': 'string[] | null',
          'allowed_authorize_types?': 'string[] | null',
          'auth_login_redirect?': 'string',
        }),
        'openid_options?': OpenIDOptionsSchema,
        'org_id?': 'string',
        'pinned_public_keys?': type(type({ '[string]': 'string' })).or('null'),
        'protocol?': 'string',
        'proxy?': ProxyConfigSchema,
        'request_signing?': RequestSigningMetaSchema,
        'response_processors?': type(type(ResponseProcessorSchema).array()).or('null'),
        'scopes?': ScopesSchema,
        'session_lifetime?': 'number.integer',
        'session_lifetime_respects_key_expiration?': 'boolean',
        'session_provider?': SessionProviderMetaSchema,
        'slug?': 'string',
        'strip_auth_data?': 'boolean',
        'tag_headers?': 'string[] | null',
        'tags?': 'string[] | null',
        'tags_disabled?': 'boolean',
        'upstream_certificates?': type(type({ '[string]': 'string' })).or('null'),
        'upstream_certificates_disabled?': 'boolean',
        'uptime_tests?': UptimeTestsSchema,
        'use_basic_auth?': 'boolean',
        'use_go_plugin_auth?': 'boolean',
        'use_keyless?': 'boolean',
        'use_mutual_tls_auth?': 'boolean',
        'use_oauth2?': 'boolean',
        'use_openid?': 'boolean',
        'use_standard_auth?': 'boolean',
        'version_data?': VersionDataSchema,
        'error_overrides?': type(type({ '[string]': type(ErrorOverrideSchema).array() })).or(
          'null',
        ),
        'error_overrides_disabled?': 'boolean',
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisApiID: t.procedure
    .input(type({ apiID: 'string' }))
    .output(APIDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykApisApiID: t.procedure
    .input(
      type({
        apiID: 'string',
        'CORS?': CORSConfigSchema,
        'active?': 'boolean',
        'allowed_ips?': 'string[] | null',
        'analytics_plugin?': AnalyticsPluginConfigSchema,
        'api_id?': 'string',
        'auth?': AuthConfigSchema,
        'auth_configs?': type(type({ '[string]': AuthConfigSchema })).or('null'),
        'auth_provider?': AuthProviderMetaSchema,
        'base_identity_provided_by?': 'string',
        'basic_auth?': type({
          'body_password_regexp?': 'string',
          'body_user_regexp?': 'string',
          'cache_ttl?': 'number.integer',
          'disable_caching?': 'boolean',
          'extract_from_body?': 'boolean',
        }),
        'blacklisted_ips?': 'string[] | null',
        'cache_options?': CacheOptionsSchema,
        'certificate_pinning_disabled?': 'boolean',
        'certificates?': 'string[] | null',
        'client_certificates?': 'string[] | null',
        'config_data?': type(type({ '[string]': 'unknown' })).or('null'),
        'config_data_disabled?': 'boolean',
        'custom_middleware?': MiddlewareSectionSchema,
        'custom_middleware_bundle?': 'string',
        'custom_middleware_bundle_disabled?': 'boolean',
        'custom_plugin_auth_enabled?': 'boolean',
        'definition?': VersionDefinitionSchema,
        'detailed_tracing?': 'boolean',
        'disable_quota?': 'boolean',
        'disable_rate_limit?': 'boolean',
        'do_not_track?': 'boolean',
        'domain?': 'string',
        'domain_disabled?': 'boolean',
        'dont_set_quota_on_create?': 'boolean',
        'enable_batch_request_support?': 'boolean',
        'enable_context_vars?': 'boolean',
        'enable_coprocess_auth?': 'boolean',
        'enable_detailed_recording?': 'boolean',
        'enable_ip_blacklisting?': 'boolean',
        'enable_ip_whitelisting?': 'boolean',
        'enable_jwt?': 'boolean',
        'enable_proxy_protocol?': 'boolean',
        'enable_signature_checking?': 'boolean',
        'event_handlers?': EventHandlerMetaConfigSchema,
        'expiration?': 'string',
        'expire_analytics_after?': 'number.integer',
        'external_oauth?': ExternalOAuthSchema,
        'global_rate_limit?': GlobalRateLimitSchema,
        'graphql?': GraphQLConfigSchema,
        'hmac_allowed_algorithms?': 'string[] | null',
        'hmac_allowed_clock_skew?': 'number',
        'id?': 'string',
        'idp_client_id_mapping_disabled?': 'boolean',
        'internal?': 'boolean',
        'is_oas?': 'boolean',
        'jwt_client_base_field?': 'string',
        'jwt_default_policies?': 'string[] | null',
        'jwt_expires_at_validation_skew?': 'number.integer >= 0',
        'jwt_identity_base_field?': 'string',
        'jwt_issued_at_validation_skew?': 'number.integer >= 0',
        'jwt_not_before_validation_skew?': 'number.integer >= 0',
        'jwt_policy_field_name?': 'string',
        'jwt_scope_claim_name?': 'string',
        'jwt_scope_to_policy_mapping?': type(type({ '[string]': 'string' })).or('null'),
        'jwt_signing_method?': 'string',
        'jwt_skip_kid?': 'boolean',
        'jwt_source?': 'string',
        'listen_port?': 'number.integer',
        'name?': 'string',
        'notifications?': NotificationsManagerSchema,
        'oauth_meta?': type({
          'allowed_access_types?': 'string[] | null',
          'allowed_authorize_types?': 'string[] | null',
          'auth_login_redirect?': 'string',
        }),
        'openid_options?': OpenIDOptionsSchema,
        'org_id?': 'string',
        'pinned_public_keys?': type(type({ '[string]': 'string' })).or('null'),
        'protocol?': 'string',
        'proxy?': ProxyConfigSchema,
        'request_signing?': RequestSigningMetaSchema,
        'response_processors?': type(type(ResponseProcessorSchema).array()).or('null'),
        'scopes?': ScopesSchema,
        'session_lifetime?': 'number.integer',
        'session_lifetime_respects_key_expiration?': 'boolean',
        'session_provider?': SessionProviderMetaSchema,
        'slug?': 'string',
        'strip_auth_data?': 'boolean',
        'tag_headers?': 'string[] | null',
        'tags?': 'string[] | null',
        'tags_disabled?': 'boolean',
        'upstream_certificates?': type(type({ '[string]': 'string' })).or('null'),
        'upstream_certificates_disabled?': 'boolean',
        'uptime_tests?': UptimeTestsSchema,
        'use_basic_auth?': 'boolean',
        'use_go_plugin_auth?': 'boolean',
        'use_keyless?': 'boolean',
        'use_mutual_tls_auth?': 'boolean',
        'use_oauth2?': 'boolean',
        'use_openid?': 'boolean',
        'use_standard_auth?': 'boolean',
        'version_data?': VersionDataSchema,
        'error_overrides?': type(type({ '[string]': type(ErrorOverrideSchema).array() })).or(
          'null',
        ),
        'error_overrides_disabled?': 'boolean',
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykApisApiID: t.procedure
    .input(type({ apiID: 'string' }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisApiIDVersions: t.procedure
    .input(
      type({ apiID: 'string', 'searchText?': 'string', 'accessType?': "'internal' | 'external'" }),
    )
    .output(VersionMetasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOas: t.procedure
    .input(type({ 'mode?': "'public'" }))
    .output(
      type(
        type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
          TykVendorExtensionSchema,
        ),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykApisOas: t.procedure
    .input(
      type({
        'base_api_id?': 'string',
        'base_api_version_name?': 'string',
        'new_version_name?': 'string',
        'set_default?': 'boolean',
        body: type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
          TykVendorExtensionSchema,
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasApiID: t.procedure
    .input(type({ 'mode?': "'public'", apiID: 'string' }))
    .output(
      type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
        TykVendorExtensionSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykApisOasApiID: t.procedure
    .input(
      type({
        apiID: 'string',
        body: type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
          TykVendorExtensionSchema,
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykApisOasApiID: t.procedure
    .input(type({ apiID: 'string' }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTykApisOasApiID: t.procedure
    .input(
      type({
        apiID: 'string',
        'upstreamURL?': 'string',
        'listenPath?': 'string',
        'customDomain?': 'string',
        'allowList?': BooleanQueryParamSchema,
        'validateRequest?': BooleanQueryParamSchema,
        'mockResponse?': BooleanQueryParamSchema,
        'authentication?': BooleanQueryParamSchema,
        body: Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasApiIDExport: t.procedure
    .input(type({ apiID: 'string', 'mode?': "'public'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasApiIDVersions: t.procedure
    .input(
      type({ apiID: 'string', 'searchText?': 'string', 'accessType?': "'internal' | 'external'" }),
    )
    .output(VersionMetasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykApisOasExport: t.procedure.input(type({ 'mode?': "'public'" })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTykApisOasImport: t.procedure
    .input(
      type({
        'upstreamURL?': 'string',
        'listenPath?': 'string',
        'customDomain?': 'string',
        'allowList?': BooleanQueryParamSchema,
        'validateRequest?': BooleanQueryParamSchema,
        'mockResponse?': BooleanQueryParamSchema,
        'authentication?': BooleanQueryParamSchema,
        'base_api_id?': 'string',
        'base_api_version_name?': 'string',
        'new_version_name?': 'string',
        'set_default?': 'boolean',
        openapi: type('string').and(/^3\.0\.\d(-.+)?$/),
        info: Info,
        'externalDocs?': ExternalDocumentation,
        'servers?': type(Server).array(),
        'security?': type(SecurityRequirement).array(),
        'tags?': type(Tag)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        paths: Paths,
        'components?': Components,
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykMcps: t.procedure
    .output(
      type(
        type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
          TykVendorExtensionSchema,
        ),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykMcps: t.procedure
    .input(
      type({
        'dryRun?': 'boolean',
        'expand?': 'boolean',
        body: type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
          TykVendorExtensionSchema,
        ),
      }),
    )
    .output(
      type(ApiModifyKeySuccessSchema).or(
        type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
          TykVendorExtensionSchema,
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykMcpsApiID: t.procedure
    .input(type({ apiID: 'string', 'expand?': 'boolean' }))
    .output(
      type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
        TykVendorExtensionSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykMcpsApiID: t.procedure
    .input(
      type({
        apiID: 'string',
        body: type(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema).and(
          TykVendorExtensionSchema,
        ),
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykMcpsApiID: t.procedure
    .input(type({ apiID: 'string' }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCacheApiID: t.procedure
    .input(type({ apiID: 'string' }))
    .output(ApiStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCacheJwksApiID: t.procedure
    .input(type({ apiID: 'string' }))
    .output(ApiStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCacheJwks: t.procedure.output(ApiStatusMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTykCerts: t.procedure
    .input(type({ 'org_id?': 'string', 'mode?': "'detailed'" }))
    .output(type(APIAllCertificateBasicsSchema).or(APIAllCertificatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykCerts: t.procedure
    .input(type({ 'org_id?': 'string' }))
    .output(APICertificateStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykCertsCertID: t.procedure
    .input(type({ certID: 'string' }))
    .output(
      type(CertsCertificateMetaSchema).or(
        type(type(CertsCertificateMetaSchema).array()).or('null'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykCertsCertID: t.procedure
    .input(type({ certID: 'string', 'org_id?': 'string' }))
    .output(ApiStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykDebug: t.procedure
    .input(TraceRequestSchema)
    .output(TraceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykKeys: t.procedure.output(ApiAllKeysSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTykKeys: t.procedure
    .input(
      type({
        'hashed?': 'boolean',
        'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
        'alias?': 'string',
        'allowance?': 'number',
        'apply_policies?': 'string[] | null',
        'apply_policy_id?': type('string').describe(
          'deprecated use apply_policies going forward instead to send a list of policies ids',
        ),
        'basic_auth_data?': BasicAuthDataSchema,
        'certificate?': 'string',
        'data_expires?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'date_created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'enable_detail_recording?': type('boolean').describe(
          'deprecated use enable_detailed_recording going forward instead',
        ),
        'enable_detailed_recording?': 'boolean',
        'enable_http_signature_validation?': 'boolean',
        'expires?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'hmac_enabled?': 'boolean',
        'hmac_string?': 'string',
        'id_extractor_deadline?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'is_inactive?': 'boolean',
        'jwt_data?': JWTDataSchema,
        'last_check?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_updated?': 'string',
        'max_query_depth?': 'number.integer',
        'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
        'monitor?': MonitorSchema,
        'oauth_client_id?': 'string',
        'oauth_keys?': type(type({ '[string]': 'string' })).or('null'),
        'org_id?': 'string',
        'per?': 'number',
        'post_expiry_action?': type("'retain' | 'delete'").describe(
          'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
        ),
        'post_expiry_grace_period?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
          ),
        'quota_max?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_remaining?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_renewal_rate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_renews?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'rate?': 'number',
        'rsa_certificate_id?': 'string',
        'session_lifetime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'smoothing?': RateLimitSmoothingSchema,
        'tags?': 'string[] | null',
        'throttle_interval?': 'number',
        'throttle_retry_limit?': 'number.integer',
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykKeysKeyID: t.procedure
    .input(type({ 'hashed?': 'boolean', keyID: 'string' }))
    .output(SessionStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykKeysKeyID: t.procedure
    .input(
      type({
        'suppress_reset?': "'1'",
        'hashed?': 'boolean',
        keyID: 'string',
        'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
        'alias?': 'string',
        'allowance?': 'number',
        'apply_policies?': 'string[] | null',
        'apply_policy_id?': type('string').describe(
          'deprecated use apply_policies going forward instead to send a list of policies ids',
        ),
        'basic_auth_data?': BasicAuthDataSchema,
        'certificate?': 'string',
        'data_expires?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'date_created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'enable_detail_recording?': type('boolean').describe(
          'deprecated use enable_detailed_recording going forward instead',
        ),
        'enable_detailed_recording?': 'boolean',
        'enable_http_signature_validation?': 'boolean',
        'expires?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'hmac_enabled?': 'boolean',
        'hmac_string?': 'string',
        'id_extractor_deadline?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'is_inactive?': 'boolean',
        'jwt_data?': JWTDataSchema,
        'last_check?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_updated?': 'string',
        'max_query_depth?': 'number.integer',
        'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
        'monitor?': MonitorSchema,
        'oauth_client_id?': 'string',
        'oauth_keys?': type(type({ '[string]': 'string' })).or('null'),
        'org_id?': 'string',
        'per?': 'number',
        'post_expiry_action?': type("'retain' | 'delete'").describe(
          'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
        ),
        'post_expiry_grace_period?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
          ),
        'quota_max?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_remaining?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_renewal_rate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_renews?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'rate?': 'number',
        'rsa_certificate_id?': 'string',
        'session_lifetime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'smoothing?': RateLimitSmoothingSchema,
        'tags?': 'string[] | null',
        'throttle_interval?': 'number',
        'throttle_retry_limit?': 'number.integer',
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysKeyID: t.procedure
    .input(
      type({
        'suppress_reset?': "'1'",
        'hashed?': 'boolean',
        keyID: 'string',
        'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
        'alias?': 'string',
        'allowance?': 'number',
        'apply_policies?': 'string[] | null',
        'apply_policy_id?': type('string').describe(
          'deprecated use apply_policies going forward instead to send a list of policies ids',
        ),
        'basic_auth_data?': BasicAuthDataSchema,
        'certificate?': 'string',
        'data_expires?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'date_created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'enable_detail_recording?': type('boolean').describe(
          'deprecated use enable_detailed_recording going forward instead',
        ),
        'enable_detailed_recording?': 'boolean',
        'enable_http_signature_validation?': 'boolean',
        'expires?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'hmac_enabled?': 'boolean',
        'hmac_string?': 'string',
        'id_extractor_deadline?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'is_inactive?': 'boolean',
        'jwt_data?': JWTDataSchema,
        'last_check?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_updated?': 'string',
        'max_query_depth?': 'number.integer',
        'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
        'monitor?': MonitorSchema,
        'oauth_client_id?': 'string',
        'oauth_keys?': type(type({ '[string]': 'string' })).or('null'),
        'org_id?': 'string',
        'per?': 'number',
        'post_expiry_action?': type("'retain' | 'delete'").describe(
          'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
        ),
        'post_expiry_grace_period?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
          ),
        'quota_max?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_remaining?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_renewal_rate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_renews?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'rate?': 'number',
        'rsa_certificate_id?': 'string',
        'session_lifetime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'smoothing?': RateLimitSmoothingSchema,
        'tags?': 'string[] | null',
        'throttle_interval?': 'number',
        'throttle_retry_limit?': 'number.integer',
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykKeysKeyID: t.procedure
    .input(type({ 'hashed?': 'boolean', keyID: 'string' }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysCreate: t.procedure
    .input(SessionStateSchema)
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysPolicyKeyID: t.procedure
    .input(type({ keyID: 'string', 'apply_policies?': 'string[] | null', 'policy?': 'string' }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykKeysPreview: t.procedure
    .input(SessionStateSchema)
    .output(SessionStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApiID: t.procedure
    .input(type({ apiID: 'string' }))
    .output(type(NewClientRequestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApiIDKeyName: t.procedure
    .input(type({ apiID: 'string', keyName: 'string' }))
    .output(NewClientRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykOauthClientsApiIDKeyName: t.procedure
    .input(
      type({
        apiID: 'string',
        keyName: 'string',
        'api_id?': 'string',
        'client_id?': 'string',
        'description?': 'string',
        'meta_data?': type(type({ '[string]': 'string' })).or('null'),
        'policy_id?': 'string',
        'redirect_uri?': 'string',
        'secret?': 'string',
      }),
    )
    .output(NewClientRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykOauthClientsApiIDKeyName: t.procedure
    .input(type({ apiID: 'string', keyName: 'string' }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykOauthClientsApiIDKeyNameRotate: t.procedure
    .input(type({ apiID: 'string', keyName: 'string' }))
    .output(NewClientRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApiIDKeyNameTokens: t.procedure
    .input(type({ apiID: 'string', keyName: 'string', 'page?': 'number.integer' }))
    .output(
      type(PaginatedOAuthClientTokensSchema).or(
        type(type(OAuthClientTokenSchema).array()).or('null'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOauthClientsApisAppID: t.procedure
    .input(type({ appID: 'string', 'orgID?': 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykOauthClientsCreate: t.procedure
    .input(NewClientRequestSchema)
    .output(NewClientRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykOauthRefreshKeyName: t.procedure
    .input(type({ keyName: 'string', api_id: 'string' }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykOauthRevoke: t.procedure.output(ApiStatusMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTykOauthRevokeAll: t.procedure.output(ApiStatusMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteTykOauthTokens: t.procedure
    .input(type({ scope: "'lapsed'" }))
    .output(ApiStatusMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOrgKeys: t.procedure
    .input(type({ 'filter?': 'string' }))
    .output(ApiAllKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykOrgKeysKeyID: t.procedure
    .input(type({ 'orgID?': 'string', keyID: 'string' }))
    .output(
      type({
        'access_rights?': type(
          type({
            '[string]': type({
              'allowed_urls?': type(
                type(type({ 'methods?': 'string[] | null', 'url?': 'string' })).array(),
              ).or('null'),
              'api_id?': 'string',
              'api_name?': 'string',
              'limit?': type({
                'per?': 'number.integer',
                'quota_max?': 'number.integer',
                'quota_remaining?': 'number.integer',
                'quota_renewal_rate?': 'number.integer',
                'rate?': 'number.integer',
                'throttle_interval?': 'number.integer',
                'throttle_retry_limit?': 'number.integer',
              }),
              'versions?': 'string[] | null',
            }),
          }),
        ).or('null'),
        'alias?': 'string',
        'allowance?': 'number.integer',
        'apply_policies?': 'string[] | null',
        'date_created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'enable_detailed_recording?': 'boolean',
        'last_updated?': 'string',
        'meta_data?': type(type({ '[string]': 'string' })).or('null'),
        'org_id?': 'string',
        'per?': 'number.integer',
        'quota_max?': 'number.integer',
        'quota_renewal_rate?': 'number.integer',
        'quota_renews?': 'number.integer',
        'rate?': 'number.integer',
        'tags?': 'string[] | null',
        'throttle_interval?': 'number.integer',
        'throttle_retry_limit?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykOrgKeysKeyID: t.procedure
    .input(
      type({
        'reset_quota?': "'1'",
        keyID: 'string',
        'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
        'alias?': 'string',
        'allowance?': 'number',
        'apply_policies?': 'string[] | null',
        'apply_policy_id?': type('string').describe(
          'deprecated use apply_policies going forward instead to send a list of policies ids',
        ),
        'basic_auth_data?': BasicAuthDataSchema,
        'certificate?': 'string',
        'data_expires?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'date_created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'enable_detail_recording?': type('boolean').describe(
          'deprecated use enable_detailed_recording going forward instead',
        ),
        'enable_detailed_recording?': 'boolean',
        'enable_http_signature_validation?': 'boolean',
        'expires?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'hmac_enabled?': 'boolean',
        'hmac_string?': 'string',
        'id_extractor_deadline?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'is_inactive?': 'boolean',
        'jwt_data?': JWTDataSchema,
        'last_check?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_updated?': 'string',
        'max_query_depth?': 'number.integer',
        'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
        'monitor?': MonitorSchema,
        'oauth_client_id?': 'string',
        'oauth_keys?': type(type({ '[string]': 'string' })).or('null'),
        'org_id?': 'string',
        'per?': 'number',
        'post_expiry_action?': type("'retain' | 'delete'").describe(
          'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
        ),
        'post_expiry_grace_period?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
          ),
        'quota_max?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_remaining?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_renewal_rate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_renews?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'rate?': 'number',
        'rsa_certificate_id?': 'string',
        'session_lifetime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'smoothing?': RateLimitSmoothingSchema,
        'tags?': 'string[] | null',
        'throttle_interval?': 'number',
        'throttle_retry_limit?': 'number.integer',
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTykOrgKeysKeyID: t.procedure
    .input(
      type({
        keyID: 'string',
        'reset_quota?': "'1'",
        'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
        'alias?': 'string',
        'allowance?': 'number',
        'apply_policies?': 'string[] | null',
        'apply_policy_id?': type('string').describe(
          'deprecated use apply_policies going forward instead to send a list of policies ids',
        ),
        'basic_auth_data?': BasicAuthDataSchema,
        'certificate?': 'string',
        'data_expires?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'date_created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'enable_detail_recording?': type('boolean').describe(
          'deprecated use enable_detailed_recording going forward instead',
        ),
        'enable_detailed_recording?': 'boolean',
        'enable_http_signature_validation?': 'boolean',
        'expires?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'hmac_enabled?': 'boolean',
        'hmac_string?': 'string',
        'id_extractor_deadline?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'is_inactive?': 'boolean',
        'jwt_data?': JWTDataSchema,
        'last_check?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_updated?': 'string',
        'max_query_depth?': 'number.integer',
        'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
        'monitor?': MonitorSchema,
        'oauth_client_id?': 'string',
        'oauth_keys?': type(type({ '[string]': 'string' })).or('null'),
        'org_id?': 'string',
        'per?': 'number',
        'post_expiry_action?': type("'retain' | 'delete'").describe(
          'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
        ),
        'post_expiry_grace_period?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
          ),
        'quota_max?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_remaining?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_renewal_rate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_renews?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'rate?': 'number',
        'rsa_certificate_id?': 'string',
        'session_lifetime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'smoothing?': RateLimitSmoothingSchema,
        'tags?': 'string[] | null',
        'throttle_interval?': 'number',
        'throttle_retry_limit?': 'number.integer',
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykOrgKeysKeyID: t.procedure
    .input(type({ keyID: 'string' }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykPolicies: t.procedure.output(type(PolicySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTykPolicies: t.procedure
    .input(PolicySchema)
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykPoliciesPolID: t.procedure
    .input(type({ polID: 'string' }))
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTykPoliciesPolID: t.procedure
    .input(
      type({
        polID: 'string',
        '_id?': 'string',
        'access_rights?': type(type({ '[string]': AccessDefinitionSchema })).or('null'),
        'active?': 'boolean',
        'enable_http_signature_validation?': 'boolean',
        'graphql_access_rights?': type(type({ '[string]': GraphAccessDefinitionSchema })).or(
          'null',
        ),
        'hmac_enabled?': 'boolean',
        'id?': 'string',
        'is_inactive?': 'boolean',
        'key_expires_in?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_updated?': 'string',
        'max_query_depth?': 'number.integer',
        'meta_data?': type(type({ '[string]': 'unknown' })).or('null'),
        'name?': 'string',
        'org_id?': 'string',
        'partitions?': PolicyPartitionsSchema,
        'per?': 'number',
        'post_expiry_action?': type("'retain' | 'delete'").describe(
          'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
        ),
        'post_expiry_grace_period?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
          ),
        'quota_max?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'quota_renewal_rate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'rate?': 'number',
        'smoothing?': RateLimitSmoothingSchema,
        'tags?': 'string[] | null',
        'throttle_interval?': 'number',
        'throttle_retry_limit?': 'number.integer',
      }),
    )
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTykPoliciesPolID: t.procedure
    .input(type({ polID: 'string' }))
    .output(ApiModifyKeySuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykReload: t.procedure
    .input(type({ 'block?': 'boolean' }))
    .output(ApiStatusMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTykReloadGroup: t.procedure.output(ApiStatusMessageSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTykSchema: t.procedure
    .input(type({ 'oasVersion?': 'string' }))
    .output(OASSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
