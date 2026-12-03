import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CertsCertificateBasicsSchema = Type.Object(
  {
    dns_names: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    has_private: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    is_ca: Type.Optional(Type.Boolean()),
    issuer_cn: Type.Optional(Type.String()),
    not_after: Type.Optional(Type.String({ format: 'date-time' })),
    not_before: Type.Optional(Type.String({ format: 'date-time' })),
    subject_cn: Type.Optional(Type.String()),
  },
  { ref: 'CertsCertificateBasics' },
)

export type CertsCertificateBasics = Static<typeof CertsCertificateBasicsSchema>

export const APIAllCertificateBasicsSchema = Type.Object(
  { certs: Type.Optional(Type.Union([Type.Array(CertsCertificateBasicsSchema), Type.Null()])) },
  { ref: 'APIAllCertificateBasics' },
)

export type APIAllCertificateBasics = Static<typeof APIAllCertificateBasicsSchema>

export const APIAllCertificatesSchema = Type.Object(
  { certs: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])) },
  { ref: 'APIAllCertificates' },
)

export type APIAllCertificates = Static<typeof APIAllCertificatesSchema>

export const APICertificateStatusMessageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        examples: [
          '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
        ],
      }),
    ),
    message: Type.Optional(Type.String({ examples: ['Certificate added'] })),
    status: Type.Optional(Type.String({ examples: ['ok'] })),
  },
  { ref: 'APICertificateStatusMessage' },
)

export type APICertificateStatusMessage = Static<typeof APICertificateStatusMessageSchema>

export const CORSConfigSchema = Type.Object(
  {
    allow_credentials: Type.Optional(Type.Boolean({ examples: [false] })),
    allowed_headers: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          examples: [['Origin', 'Accept', 'Content-Type', 'Authorization']],
        }),
        Type.Null(),
      ]),
    ),
    allowed_methods: Type.Optional(
      Type.Union([Type.Array(Type.String(), { examples: [['GET', 'HEAD', 'POST']] }), Type.Null()]),
    ),
    allowed_origins: Type.Optional(
      Type.Union([Type.Array(Type.String(), { examples: [['https://*.foo.com']] }), Type.Null()]),
    ),
    debug: Type.Optional(Type.Boolean({ examples: [true] })),
    enable: Type.Optional(Type.Boolean({ examples: [false] })),
    exposed_headers: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { examples: [['Accept', 'Content-Type']] }),
        Type.Null(),
      ]),
    ),
    max_age: Type.Optional(Type.Integer({ examples: [24] })),
    options_passthrough: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: 'CORSConfig' },
)

export type CORSConfig = Static<typeof CORSConfigSchema>

export const AnalyticsPluginConfigSchema = Type.Object(
  {
    enable: Type.Optional(Type.Boolean()),
    func_name: Type.Optional(Type.String()),
    plugin_path: Type.Optional(Type.String()),
  },
  { ref: 'AnalyticsPluginConfig' },
)

export type AnalyticsPluginConfig = Static<typeof AnalyticsPluginConfigSchema>

export const SignatureConfigSchema = Type.Object(
  {
    algorithm: Type.Optional(Type.String()),
    allowed_clock_skew: Type.Optional(Type.Integer()),
    error_code: Type.Optional(Type.Integer()),
    error_message: Type.Optional(Type.String()),
    header: Type.Optional(Type.String()),
    param_name: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
    use_param: Type.Optional(Type.Boolean()),
  },
  { ref: 'SignatureConfig' },
)

export type SignatureConfig = Static<typeof SignatureConfigSchema>

export const AuthConfigSchema = Type.Object(
  {
    auth_header_name: Type.Optional(Type.String({ examples: ['Authorization'] })),
    cookie_name: Type.Optional(Type.String()),
    disable_header: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    param_name: Type.Optional(Type.String()),
    signature: Type.Optional(SignatureConfigSchema),
    use_certificate: Type.Optional(Type.Boolean()),
    use_cookie: Type.Optional(Type.Boolean()),
    use_param: Type.Optional(Type.Boolean()),
    validate_signature: Type.Optional(Type.Boolean()),
  },
  { ref: 'AuthConfig' },
)

export type AuthConfig = Static<typeof AuthConfigSchema>

export const AuthProviderMetaSchema = Type.Object(
  {
    meta: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
    name: Type.Optional(Type.String()),
    storage_engine: Type.Optional(Type.String()),
  },
  { ref: 'AuthProviderMeta' },
)

export type AuthProviderMeta = Static<typeof AuthProviderMetaSchema>

export const CacheOptionsSchema = Type.Object(
  {
    cache_all_safe_requests: Type.Optional(Type.Boolean({ examples: [false] })),
    cache_by_headers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    cache_control_ttl_header: Type.Optional(Type.String()),
    cache_response_codes: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    cache_timeout: Type.Optional(Type.Integer({ examples: [60] })),
    enable_cache: Type.Optional(Type.Boolean({ examples: [true] })),
    enable_upstream_cache_control: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: 'CacheOptions' },
)

export type CacheOptions = Static<typeof CacheOptionsSchema>

export const MiddlewareDefinitionSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String({ examples: ['PreMiddlewareFunction'] })),
    path: Type.Optional(Type.String()),
    raw_body_only: Type.Optional(Type.Boolean({ examples: [false] })),
    require_session: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: 'MiddlewareDefinition' },
)

export type MiddlewareDefinition = Static<typeof MiddlewareDefinitionSchema>

export const MiddlewareIdExtractorSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    extract_from: Type.Optional(Type.String()),
    extract_with: Type.Optional(Type.String()),
    extractor_config: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
  },
  { ref: 'MiddlewareIdExtractor' },
)

export type MiddlewareIdExtractor = Static<typeof MiddlewareIdExtractorSchema>

export const MiddlewareSectionSchema = Type.Object(
  {
    auth_check: Type.Optional(MiddlewareDefinitionSchema),
    driver: Type.Optional(Type.String()),
    id_extractor: Type.Optional(MiddlewareIdExtractorSchema),
    post: Type.Optional(Type.Union([Type.Array(MiddlewareDefinitionSchema), Type.Null()])),
    post_key_auth: Type.Optional(Type.Union([Type.Array(MiddlewareDefinitionSchema), Type.Null()])),
    pre: Type.Optional(Type.Union([Type.Array(MiddlewareDefinitionSchema), Type.Null()])),
    response: Type.Optional(Type.Union([Type.Array(MiddlewareDefinitionSchema), Type.Null()])),
  },
  { ref: 'MiddlewareSection' },
)

export type MiddlewareSection = Static<typeof MiddlewareSectionSchema>

export const VersionDefinitionSchema = Type.Object(
  {
    default: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    fallback_to_default: Type.Optional(Type.Boolean()),
    key: Type.Optional(Type.String({ examples: ['x-api-version'] })),
    location: Type.Optional(Type.String({ examples: ['header'] })),
    name: Type.Optional(Type.String()),
    strip_path: Type.Optional(Type.Boolean()),
    strip_versioning_data: Type.Optional(Type.Boolean()),
    url_versioning_pattern: Type.Optional(Type.String()),
    versions: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
  },
  { ref: 'VersionDefinition' },
)

export type VersionDefinition = Static<typeof VersionDefinitionSchema>

export const EventHandlerTriggerConfigSchema = Type.Object(
  {
    handler_meta: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
    handler_name: Type.Optional(Type.String()),
  },
  { ref: 'EventHandlerTriggerConfig' },
)

export type EventHandlerTriggerConfig = Static<typeof EventHandlerTriggerConfigSchema>

export const EventHandlerMetaConfigSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Array(EventHandlerTriggerConfigSchema)),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EventHandlerMetaConfig' },
)

export type EventHandlerMetaConfig = Static<typeof EventHandlerMetaConfigSchema>

export const IntrospectionCacheSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()), timeout: Type.Optional(Type.Integer()) },
  { ref: 'IntrospectionCache' },
)

export type IntrospectionCache = Static<typeof IntrospectionCacheSchema>

export const IntrospectionSchema = Type.Object(
  {
    cache: Type.Optional(IntrospectionCacheSchema),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    identity_base_field: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Introspection' },
)

export type Introspection = Static<typeof IntrospectionSchema>

export const JWTValidationSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    expires_at_validation_skew: Type.Optional(Type.Integer({ minimum: 0 })),
    identity_base_field: Type.Optional(Type.String()),
    issued_at_validation_skew: Type.Optional(Type.Integer({ minimum: 0 })),
    not_before_validation_skew: Type.Optional(Type.Integer({ minimum: 0 })),
    signing_method: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
  },
  { ref: 'JWTValidation' },
)

export type JWTValidation = Static<typeof JWTValidationSchema>

export const ProviderSchema = Type.Object(
  { introspection: Type.Optional(IntrospectionSchema), jwt: Type.Optional(JWTValidationSchema) },
  { ref: 'Provider' },
)

export type Provider = Static<typeof ProviderSchema>

export const ExternalOAuthSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    providers: Type.Optional(Type.Union([Type.Array(ProviderSchema), Type.Null()])),
  },
  { ref: 'ExternalOAuth' },
)

export type ExternalOAuth = Static<typeof ExternalOAuthSchema>

export const GlobalRateLimitSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    per: Type.Optional(Type.Number()),
    rate: Type.Optional(Type.Number()),
  },
  { ref: 'GlobalRateLimit' },
)

export type GlobalRateLimit = Static<typeof GlobalRateLimitSchema>

export const GraphQLTypeFieldsSchema = Type.Object(
  {
    fields: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    type: Type.Optional(Type.String()),
  },
  { ref: 'GraphQLTypeFields' },
)

export type GraphQLTypeFields = Static<typeof GraphQLTypeFieldsSchema>

export const GraphQLEngineDataSourceSchema = Type.Object(
  {
    config: Type.Optional(Type.Any()),
    internal: Type.Optional(Type.Boolean()),
    kind: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    root_fields: Type.Optional(Type.Union([Type.Array(GraphQLTypeFieldsSchema), Type.Null()])),
  },
  { ref: 'GraphQLEngineDataSource' },
)

export type GraphQLEngineDataSource = Static<typeof GraphQLEngineDataSourceSchema>

export const GraphQLFieldConfigSchema = Type.Object(
  {
    disable_default_mapping: Type.Optional(Type.Boolean()),
    field_name: Type.Optional(Type.String()),
    path: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    type_name: Type.Optional(Type.String()),
  },
  { ref: 'GraphQLFieldConfig' },
)

export type GraphQLFieldConfig = Static<typeof GraphQLFieldConfigSchema>

export const UDGGlobalHeaderSchema = Type.Object(
  { key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'UDGGlobalHeader' },
)

export type UDGGlobalHeader = Static<typeof UDGGlobalHeaderSchema>

export const GraphQLEngineConfigSchema = Type.Object(
  {
    data_sources: Type.Optional(
      Type.Union([Type.Array(GraphQLEngineDataSourceSchema), Type.Null()]),
    ),
    field_configs: Type.Optional(Type.Union([Type.Array(GraphQLFieldConfigSchema), Type.Null()])),
    global_headers: Type.Optional(Type.Union([Type.Array(UDGGlobalHeaderSchema), Type.Null()])),
  },
  { ref: 'GraphQLEngineConfig' },
)

export type GraphQLEngineConfig = Static<typeof GraphQLEngineConfigSchema>

export const GraphQLIntrospectionConfigSchema = Type.Object(
  { disabled: Type.Optional(Type.Boolean()) },
  { ref: 'GraphQLIntrospectionConfig' },
)

export type GraphQLIntrospectionConfig = Static<typeof GraphQLIntrospectionConfigSchema>

export const GraphQLPlaygroundSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()), path: Type.Optional(Type.String()) },
  { ref: 'GraphQLPlayground' },
)

export type GraphQLPlayground = Static<typeof GraphQLPlaygroundSchema>

export const GraphQLProxyFeaturesConfigSchema = Type.Object(
  { use_immutable_headers: Type.Optional(Type.Boolean()) },
  { ref: 'GraphQLProxyFeaturesConfig' },
)

export type GraphQLProxyFeaturesConfig = Static<typeof GraphQLProxyFeaturesConfigSchema>

export const RequestHeadersRewriteConfigSchema = Type.Object(
  { remove: Type.Optional(Type.Boolean()), value: Type.Optional(Type.String()) },
  { ref: 'RequestHeadersRewriteConfig' },
)

export type RequestHeadersRewriteConfig = Static<typeof RequestHeadersRewriteConfigSchema>

export const GraphQLResponseExtensionsSchema = Type.Object(
  { on_error_forwarding: Type.Optional(Type.Boolean()) },
  { ref: 'GraphQLResponseExtensions' },
)

export type GraphQLResponseExtensions = Static<typeof GraphQLResponseExtensionsSchema>

export const GraphQLProxyConfigSchema = Type.Object(
  {
    auth_headers: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    features: Type.Optional(GraphQLProxyFeaturesConfigSchema),
    request_headers: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    request_headers_rewrite: Type.Optional(
      Type.Union([Type.Record(Type.String(), RequestHeadersRewriteConfigSchema), Type.Null()]),
    ),
    subscription_type: Type.Optional(Type.String()),
    use_response_extensions: Type.Optional(GraphQLResponseExtensionsSchema),
  },
  { ref: 'GraphQLProxyConfig' },
)

export type GraphQLProxyConfig = Static<typeof GraphQLProxyConfigSchema>

export const GraphQLSubgraphConfigSchema = Type.Object(
  { sdl: Type.Optional(Type.String()) },
  { ref: 'GraphQLSubgraphConfig' },
)

export type GraphQLSubgraphConfig = Static<typeof GraphQLSubgraphConfigSchema>

export const GraphQLSubgraphEntitySchema = Type.Object(
  {
    api_id: Type.Optional(Type.String()),
    headers: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    name: Type.Optional(Type.String()),
    sdl: Type.Optional(Type.String()),
    subscription_type: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'GraphQLSubgraphEntity' },
)

export type GraphQLSubgraphEntity = Static<typeof GraphQLSubgraphEntitySchema>

export const GraphQLSupergraphConfigSchema = Type.Object(
  {
    disable_query_batching: Type.Optional(Type.Boolean()),
    global_headers: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    merged_sdl: Type.Optional(Type.String()),
    subgraphs: Type.Optional(Type.Union([Type.Array(GraphQLSubgraphEntitySchema), Type.Null()])),
    updated_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'GraphQLSupergraphConfig' },
)

export type GraphQLSupergraphConfig = Static<typeof GraphQLSupergraphConfigSchema>

export const DatasourceSourceConfigSchema = Type.Object(
  { data_source_config: Type.Optional(Type.Any()), kind: Type.Optional(Type.String()) },
  { ref: 'DatasourceSourceConfig' },
)

export type DatasourceSourceConfig = Static<typeof DatasourceSourceConfigSchema>

export const DatasourceMappingConfigurationSchema = Type.Object(
  { disabled: Type.Optional(Type.Boolean()), path: Type.Optional(Type.String()) },
  { ref: 'DatasourceMappingConfiguration' },
)

export type DatasourceMappingConfiguration = Static<typeof DatasourceMappingConfigurationSchema>

export const DatasourceTypeFieldConfigurationSchema = Type.Object(
  {
    data_source: Type.Optional(DatasourceSourceConfigSchema),
    field_name: Type.Optional(Type.String()),
    mapping: Type.Optional(DatasourceMappingConfigurationSchema),
    type_name: Type.Optional(Type.String()),
  },
  { ref: 'DatasourceTypeFieldConfiguration' },
)

export type DatasourceTypeFieldConfiguration = Static<typeof DatasourceTypeFieldConfigurationSchema>

export const GraphQLConfigSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    engine: Type.Optional(GraphQLEngineConfigSchema),
    execution_mode: Type.Optional(
      Type.Union([
        Type.Literal('proxyOnly'),
        Type.Literal('executionEngine'),
        Type.Literal('subgraph'),
        Type.Literal('supergraph'),
        Type.Literal(''),
      ]),
    ),
    introspection: Type.Optional(GraphQLIntrospectionConfigSchema),
    last_schema_update: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    playground: Type.Optional(GraphQLPlaygroundSchema),
    proxy: Type.Optional(GraphQLProxyConfigSchema),
    schema: Type.Optional(Type.String()),
    subgraph: Type.Optional(GraphQLSubgraphConfigSchema),
    supergraph: Type.Optional(GraphQLSupergraphConfigSchema),
    type_field_configurations: Type.Optional(
      Type.Union([Type.Array(DatasourceTypeFieldConfigurationSchema), Type.Null()]),
    ),
    version: Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2'), Type.Literal('')])),
  },
  { ref: 'GraphQLConfig' },
)

export type GraphQLConfig = Static<typeof GraphQLConfigSchema>

export const NotificationsManagerSchema = Type.Object(
  {
    oauth_on_keychange_url: Type.Optional(Type.String()),
    shared_secret: Type.Optional(Type.String()),
  },
  { ref: 'NotificationsManager' },
)

export type NotificationsManager = Static<typeof NotificationsManagerSchema>

export const OIDProviderConfigSchema = Type.Object(
  {
    client_ids: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    issuer: Type.Optional(Type.String()),
  },
  { ref: 'OIDProviderConfig' },
)

export type OIDProviderConfig = Static<typeof OIDProviderConfigSchema>

export const OpenIDOptionsSchema = Type.Object(
  {
    providers: Type.Optional(Type.Union([Type.Array(OIDProviderConfigSchema), Type.Null()])),
    segregate_by_client: Type.Optional(Type.Boolean()),
  },
  { ref: 'OpenIDOptions' },
)

export type OpenIDOptions = Static<typeof OpenIDOptionsSchema>

export const ServiceDiscoveryConfigurationSchema = Type.Object(
  {
    cache_disabled: Type.Optional(Type.Boolean()),
    cache_timeout: Type.Optional(Type.Integer()),
    data_path: Type.Optional(Type.String()),
    endpoint_returns_list: Type.Optional(Type.Boolean()),
    parent_data_path: Type.Optional(Type.String()),
    port_data_path: Type.Optional(Type.String()),
    query_endpoint: Type.Optional(Type.String()),
    target_path: Type.Optional(Type.String()),
    use_discovery_service: Type.Optional(Type.Boolean()),
    use_nested_query: Type.Optional(Type.Boolean()),
    use_target_list: Type.Optional(Type.Boolean()),
  },
  { ref: 'ServiceDiscoveryConfiguration' },
)

export type ServiceDiscoveryConfiguration = Static<typeof ServiceDiscoveryConfigurationSchema>

export const ProxyConfigSchema = Type.Object(
  {
    check_host_against_uptime_tests: Type.Optional(Type.Boolean()),
    disable_strip_slash: Type.Optional(Type.Boolean()),
    enable_load_balancing: Type.Optional(Type.Boolean()),
    listen_path: Type.Optional(Type.String({ examples: ['/relative-path-examples/'] })),
    preserve_host_header: Type.Optional(Type.Boolean()),
    service_discovery: Type.Optional(ServiceDiscoveryConfigurationSchema),
    strip_listen_path: Type.Optional(Type.Boolean({ examples: [true] })),
    target_list: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    target_url: Type.Optional(Type.String({ examples: ['https://httpbin.org/'] })),
    transport: Type.Optional(
      Type.Object({
        proxy_url: Type.Optional(Type.String()),
        ssl_ciphers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        ssl_force_common_name_check: Type.Optional(Type.Boolean()),
        ssl_insecure_skip_verify: Type.Optional(Type.Boolean()),
        ssl_max_version: Type.Optional(Type.Integer({ minimum: 0 })),
        ssl_min_version: Type.Optional(Type.Integer({ minimum: 0 })),
      }),
    ),
  },
  { ref: 'ProxyConfig' },
)

export type ProxyConfig = Static<typeof ProxyConfigSchema>

export const RequestSigningMetaSchema = Type.Object(
  {
    algorithm: Type.Optional(Type.String()),
    certificate_id: Type.Optional(Type.String()),
    header_list: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    is_enabled: Type.Optional(Type.Boolean()),
    key_id: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
    signature_header: Type.Optional(Type.String()),
  },
  { ref: 'RequestSigningMeta' },
)

export type RequestSigningMeta = Static<typeof RequestSigningMetaSchema>

export const ResponseProcessorSchema = Type.Object(
  { name: Type.Optional(Type.String()), options: Type.Optional(Type.Any()) },
  { ref: 'ResponseProcessor' },
)

export type ResponseProcessor = Static<typeof ResponseProcessorSchema>

export const ScopeClaimSchema = Type.Object(
  {
    scope_claim_name: Type.Optional(Type.String()),
    scope_to_policy: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'ScopeClaim' },
)

export type ScopeClaim = Static<typeof ScopeClaimSchema>

export const ScopesSchema = Type.Object(
  { jwt: Type.Optional(ScopeClaimSchema), oidc: Type.Optional(ScopeClaimSchema) },
  { ref: 'Scopes' },
)

export type Scopes = Static<typeof ScopesSchema>

export const SessionProviderMetaSchema = Type.Object(
  {
    meta: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
    name: Type.Optional(Type.String()),
    storage_engine: Type.Optional(Type.String()),
  },
  { ref: 'SessionProviderMeta' },
)

export type SessionProviderMeta = Static<typeof SessionProviderMetaSchema>

export const CheckCommandSchema = Type.Object(
  { message: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'CheckCommand' },
)

export type CheckCommand = Static<typeof CheckCommandSchema>

export const HostCheckObjectSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    commands: Type.Optional(Type.Union([Type.Array(CheckCommandSchema), Type.Null()])),
    enable_proxy_protocol: Type.Optional(Type.Boolean()),
    headers: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    method: Type.Optional(Type.String()),
    protocol: Type.Optional(Type.String()),
    timeout: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'HostCheckObject' },
)

export type HostCheckObject = Static<typeof HostCheckObjectSchema>

export const UptimeTestsConfigSchema = Type.Object(
  {
    expire_utime_after: Type.Optional(Type.Integer()),
    recheck_wait: Type.Optional(Type.Integer()),
    service_discovery: Type.Optional(ServiceDiscoveryConfigurationSchema),
  },
  { ref: 'UptimeTestsConfig' },
)

export type UptimeTestsConfig = Static<typeof UptimeTestsConfigSchema>

export const UptimeTestsSchema = Type.Object(
  {
    check_list: Type.Optional(Type.Union([Type.Array(HostCheckObjectSchema), Type.Null()])),
    config: Type.Optional(UptimeTestsConfigSchema),
  },
  { ref: 'UptimeTests' },
)

export type UptimeTests = Static<typeof UptimeTestsSchema>

export const CacheMetaSchema = Type.Object(
  {
    cache_key_regex: Type.Optional(Type.String()),
    cache_response_codes: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    disabled: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    timeout: Type.Optional(Type.Integer()),
  },
  { ref: 'CacheMeta' },
)

export type CacheMeta = Static<typeof CacheMetaSchema>

export const EndpointMethodMetaSchema = Type.Object(
  {
    action: Type.Optional(Type.Union([Type.Literal('no_action'), Type.Literal('reply')])),
    code: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.String()),
    headers: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
  },
  { ref: 'EndpointMethodMeta' },
)

export type EndpointMethodMeta = Static<typeof EndpointMethodMetaSchema>

export const EndPointMetaSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    ignore_case: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    method_actions: Type.Optional(Type.Record(Type.String(), EndpointMethodMetaSchema)),
    path: Type.Optional(Type.String()),
  },
  { ref: 'EndPointMeta' },
)

export type EndPointMeta = Static<typeof EndPointMetaSchema>

export const CircuitBreakerMetaSchema = Type.Object(
  {
    disable_half_open_state: Type.Optional(Type.Boolean()),
    disabled: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    return_to_service_after: Type.Optional(Type.Integer()),
    samples: Type.Optional(Type.Integer()),
    threshold_percent: Type.Optional(Type.Number()),
  },
  { ref: 'CircuitBreakerMeta' },
)

export type CircuitBreakerMeta = Static<typeof CircuitBreakerMetaSchema>

export const TrackEndpointMetaSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
  },
  { ref: 'TrackEndpointMeta' },
)

export type TrackEndpointMeta = Static<typeof TrackEndpointMetaSchema>

export const GoPluginMetaSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    func_name: Type.Optional(Type.String()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    plugin_path: Type.Optional(Type.String()),
  },
  { ref: 'GoPluginMeta' },
)

export type GoPluginMeta = Static<typeof GoPluginMetaSchema>

export const HardTimeoutMetaSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    timeout: Type.Optional(Type.Integer()),
  },
  { ref: 'HardTimeoutMeta' },
)

export type HardTimeoutMeta = Static<typeof HardTimeoutMetaSchema>

export const InternalMetaSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
  },
  { ref: 'InternalMeta' },
)

export type InternalMeta = Static<typeof InternalMetaSchema>

export const MethodTransformMetaSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    to_method: Type.Optional(Type.String()),
  },
  { ref: 'MethodTransformMeta' },
)

export type MethodTransformMeta = Static<typeof MethodTransformMetaSchema>

export const MockResponseMetaSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    code: Type.Optional(Type.Integer()),
    disabled: Type.Optional(Type.Boolean()),
    headers: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    ignore_case: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
  },
  { ref: 'MockResponseMeta' },
)

export type MockResponseMeta = Static<typeof MockResponseMetaSchema>

export const PersistGraphQLMetaSchema = Type.Object(
  {
    method: Type.Optional(Type.String()),
    operation: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    variables: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
  },
  { ref: 'PersistGraphQLMeta' },
)

export type PersistGraphQLMeta = Static<typeof PersistGraphQLMetaSchema>

export const RateLimitMetaSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    per: Type.Optional(Type.Number()),
    rate: Type.Optional(Type.Number()),
  },
  { ref: 'RateLimitMeta' },
)

export type RateLimitMeta = Static<typeof RateLimitMetaSchema>

export const RequestSizeMetaSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    size_limit: Type.Optional(Type.Integer()),
  },
  { ref: 'RequestSizeMeta' },
)

export type RequestSizeMeta = Static<typeof RequestSizeMetaSchema>

export const TemplateDataSchema = Type.Object(
  {
    enable_session: Type.Optional(Type.Boolean()),
    input_type: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
    template_mode: Type.Optional(Type.Union([Type.Literal('blob'), Type.Literal('file')])),
    template_source: Type.Optional(Type.String()),
  },
  { ref: 'TemplateData' },
)

export type TemplateData = Static<typeof TemplateDataSchema>

export const TemplateMetaSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    template_data: Type.Optional(TemplateDataSchema),
  },
  { ref: 'TemplateMeta' },
)

export type TemplateMeta = Static<typeof TemplateMetaSchema>

export const HeaderInjectionMetaSchema = Type.Object(
  {
    act_on: Type.Optional(Type.Boolean()),
    add_headers: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    delete_headers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    disabled: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
  },
  { ref: 'HeaderInjectionMeta' },
)

export type HeaderInjectionMeta = Static<typeof HeaderInjectionMetaSchema>

export const TransformJQMetaSchema = Type.Object(
  {
    filter: Type.Optional(Type.String()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
  },
  { ref: 'TransformJQMeta' },
)

export type TransformJQMeta = Static<typeof TransformJQMetaSchema>

export const StringRegexMapSchema = Type.Object(
  { match_rx: Type.Optional(Type.String()), reverse: Type.Optional(Type.Boolean()) },
  { ref: 'StringRegexMap' },
)

export type StringRegexMap = Static<typeof StringRegexMapSchema>

export const RoutingTriggerOptionsSchema = Type.Object(
  {
    header_matches: Type.Optional(
      Type.Union([Type.Record(Type.String(), StringRegexMapSchema), Type.Null()]),
    ),
    path_part_matches: Type.Optional(
      Type.Union([Type.Record(Type.String(), StringRegexMapSchema), Type.Null()]),
    ),
    payload_matches: Type.Optional(StringRegexMapSchema),
    query_val_matches: Type.Optional(
      Type.Union([Type.Record(Type.String(), StringRegexMapSchema), Type.Null()]),
    ),
    request_context_matches: Type.Optional(
      Type.Union([Type.Record(Type.String(), StringRegexMapSchema), Type.Null()]),
    ),
    session_meta_matches: Type.Optional(
      Type.Union([Type.Record(Type.String(), StringRegexMapSchema), Type.Null()]),
    ),
  },
  { ref: 'RoutingTriggerOptions' },
)

export type RoutingTriggerOptions = Static<typeof RoutingTriggerOptionsSchema>

export const RoutingTriggerSchema = Type.Object(
  {
    on: Type.Optional(Type.Union([Type.Literal('all'), Type.Literal('any')])),
    options: Type.Optional(RoutingTriggerOptionsSchema),
    rewrite_to: Type.Optional(Type.String()),
  },
  { ref: 'RoutingTrigger' },
)

export type RoutingTrigger = Static<typeof RoutingTriggerSchema>

export const URLRewriteMetaSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    match_pattern: Type.Optional(Type.String()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    rewrite_to: Type.Optional(Type.String()),
    triggers: Type.Optional(Type.Union([Type.Array(RoutingTriggerSchema), Type.Null()])),
  },
  { ref: 'URLRewriteMeta' },
)

export type URLRewriteMeta = Static<typeof URLRewriteMetaSchema>

export const ValidatePathMetaSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    error_response_code: Type.Optional(Type.Integer()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    schema: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
    schema_b64: Type.Optional(Type.String()),
  },
  { ref: 'ValidatePathMeta' },
)

export type ValidatePathMeta = Static<typeof ValidatePathMetaSchema>

export const ValidateRequestMetaSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    error_response_code: Type.Optional(Type.Integer()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
  },
  { ref: 'ValidateRequestMeta' },
)

export type ValidateRequestMeta = Static<typeof ValidateRequestMetaSchema>

export const VirtualMetaSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    function_source_type: Type.Optional(Type.Union([Type.Literal('blob'), Type.Literal('file')])),
    function_source_uri: Type.Optional(Type.String()),
    method: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    proxy_on_error: Type.Optional(Type.Boolean()),
    response_function_name: Type.Optional(Type.String()),
    use_session: Type.Optional(Type.Boolean()),
  },
  { ref: 'VirtualMeta' },
)

export type VirtualMeta = Static<typeof VirtualMetaSchema>

export const ExtendedPathsSetSchema = Type.Object(
  {
    advance_cache_config: Type.Optional(Type.Array(CacheMetaSchema)),
    black_list: Type.Optional(Type.Array(EndPointMetaSchema)),
    cache: Type.Optional(Type.Array(Type.String())),
    circuit_breakers: Type.Optional(Type.Array(CircuitBreakerMetaSchema)),
    do_not_track_endpoints: Type.Optional(Type.Array(TrackEndpointMetaSchema)),
    go_plugin: Type.Optional(Type.Array(GoPluginMetaSchema)),
    hard_timeouts: Type.Optional(Type.Array(HardTimeoutMetaSchema)),
    ignored: Type.Optional(Type.Array(EndPointMetaSchema)),
    internal: Type.Optional(Type.Array(InternalMetaSchema)),
    method_transforms: Type.Optional(Type.Array(MethodTransformMetaSchema)),
    mock_response: Type.Optional(Type.Array(MockResponseMetaSchema)),
    persist_graphql: Type.Optional(Type.Union([Type.Array(PersistGraphQLMetaSchema), Type.Null()])),
    rate_limit: Type.Optional(Type.Union([Type.Array(RateLimitMetaSchema), Type.Null()])),
    size_limits: Type.Optional(Type.Array(RequestSizeMetaSchema)),
    track_endpoints: Type.Optional(Type.Array(TrackEndpointMetaSchema)),
    transform: Type.Optional(Type.Array(TemplateMetaSchema)),
    transform_headers: Type.Optional(Type.Array(HeaderInjectionMetaSchema)),
    transform_jq: Type.Optional(Type.Array(TransformJQMetaSchema)),
    transform_jq_response: Type.Optional(Type.Array(TransformJQMetaSchema)),
    transform_response: Type.Optional(Type.Array(TemplateMetaSchema)),
    transform_response_headers: Type.Optional(Type.Array(HeaderInjectionMetaSchema)),
    url_rewrites: Type.Optional(Type.Array(URLRewriteMetaSchema)),
    validate_json: Type.Optional(Type.Array(ValidatePathMetaSchema)),
    validate_request: Type.Optional(Type.Array(ValidateRequestMetaSchema)),
    virtual: Type.Optional(Type.Array(VirtualMetaSchema)),
    white_list: Type.Optional(Type.Array(EndPointMetaSchema)),
  },
  { ref: 'ExtendedPathsSet' },
)

export type ExtendedPathsSet = Static<typeof ExtendedPathsSetSchema>

export const VersionInfoSchema = Type.Object(
  {
    expires: Type.Optional(Type.String()),
    extended_paths: Type.Optional(ExtendedPathsSetSchema),
    global_headers: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    global_headers_disabled: Type.Optional(Type.Boolean()),
    global_headers_remove: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    global_response_headers: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    global_response_headers_disabled: Type.Optional(Type.Boolean()),
    global_response_headers_remove: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    global_size_limit: Type.Optional(Type.Integer()),
    ignore_endpoint_case: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    override_target: Type.Optional(Type.String()),
    paths: Type.Optional(
      Type.Object({
        black_list: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        ignored: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        white_list: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
      }),
    ),
    use_extended_paths: Type.Optional(Type.Boolean({ examples: [true] })),
  },
  { ref: 'VersionInfo' },
)

export type VersionInfo = Static<typeof VersionInfoSchema>

export const VersionDataSchema = Type.Object(
  {
    default_version: Type.Optional(Type.String()),
    not_versioned: Type.Optional(Type.Boolean()),
    versions: Type.Optional(
      Type.Union([Type.Record(Type.String(), VersionInfoSchema), Type.Null()]),
    ),
  },
  { ref: 'VersionData' },
)

export type VersionData = Static<typeof VersionDataSchema>

export const ErrorMatcherSchema = Type.Object(
  {
    body_field: Type.Optional(Type.String()),
    body_value: Type.Optional(Type.String()),
    flag: Type.Optional(Type.String()),
    message_pattern: Type.Optional(Type.String()),
  },
  { ref: 'ErrorMatcher' },
)

export type ErrorMatcher = Static<typeof ErrorMatcherSchema>

export const ErrorResponseSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    headers: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    message: Type.Optional(Type.String()),
    status_code: Type.Optional(Type.Integer()),
    template: Type.Optional(Type.String()),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ErrorOverrideSchema = Type.Object(
  { match: Type.Optional(ErrorMatcherSchema), response: Type.Optional(ErrorResponseSchema) },
  { ref: 'ErrorOverride' },
)

export type ErrorOverride = Static<typeof ErrorOverrideSchema>

export const APIDefinitionSchema = Type.Object(
  {
    CORS: Type.Optional(CORSConfigSchema),
    active: Type.Optional(Type.Boolean()),
    allowed_ips: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    analytics_plugin: Type.Optional(AnalyticsPluginConfigSchema),
    api_id: Type.Optional(Type.String()),
    auth: Type.Optional(AuthConfigSchema),
    auth_configs: Type.Optional(
      Type.Union([Type.Record(Type.String(), AuthConfigSchema), Type.Null()]),
    ),
    auth_provider: Type.Optional(AuthProviderMetaSchema),
    base_identity_provided_by: Type.Optional(Type.String()),
    basic_auth: Type.Optional(
      Type.Object({
        body_password_regexp: Type.Optional(Type.String()),
        body_user_regexp: Type.Optional(Type.String()),
        cache_ttl: Type.Optional(Type.Integer()),
        disable_caching: Type.Optional(Type.Boolean()),
        extract_from_body: Type.Optional(Type.Boolean()),
      }),
    ),
    blacklisted_ips: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    cache_options: Type.Optional(CacheOptionsSchema),
    certificate_pinning_disabled: Type.Optional(Type.Boolean()),
    certificates: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    client_certificates: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    config_data: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
    config_data_disabled: Type.Optional(Type.Boolean()),
    custom_middleware: Type.Optional(MiddlewareSectionSchema),
    custom_middleware_bundle: Type.Optional(Type.String()),
    custom_middleware_bundle_disabled: Type.Optional(Type.Boolean()),
    custom_plugin_auth_enabled: Type.Optional(Type.Boolean()),
    definition: Type.Optional(VersionDefinitionSchema),
    detailed_tracing: Type.Optional(Type.Boolean()),
    disable_quota: Type.Optional(Type.Boolean()),
    disable_rate_limit: Type.Optional(Type.Boolean()),
    do_not_track: Type.Optional(Type.Boolean()),
    domain: Type.Optional(Type.String()),
    domain_disabled: Type.Optional(Type.Boolean()),
    dont_set_quota_on_create: Type.Optional(Type.Boolean()),
    enable_batch_request_support: Type.Optional(Type.Boolean()),
    enable_context_vars: Type.Optional(Type.Boolean()),
    enable_coprocess_auth: Type.Optional(Type.Boolean()),
    enable_detailed_recording: Type.Optional(Type.Boolean()),
    enable_ip_blacklisting: Type.Optional(Type.Boolean()),
    enable_ip_whitelisting: Type.Optional(Type.Boolean()),
    enable_jwt: Type.Optional(Type.Boolean()),
    enable_proxy_protocol: Type.Optional(Type.Boolean()),
    enable_signature_checking: Type.Optional(Type.Boolean()),
    event_handlers: Type.Optional(EventHandlerMetaConfigSchema),
    expiration: Type.Optional(Type.String()),
    expire_analytics_after: Type.Optional(Type.Integer()),
    external_oauth: Type.Optional(ExternalOAuthSchema),
    global_rate_limit: Type.Optional(GlobalRateLimitSchema),
    graphql: Type.Optional(GraphQLConfigSchema),
    hmac_allowed_algorithms: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    hmac_allowed_clock_skew: Type.Optional(Type.Number()),
    id: Type.Optional(Type.String()),
    idp_client_id_mapping_disabled: Type.Optional(Type.Boolean()),
    internal: Type.Optional(Type.Boolean()),
    is_oas: Type.Optional(Type.Boolean()),
    jwt_client_base_field: Type.Optional(Type.String()),
    jwt_default_policies: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    jwt_expires_at_validation_skew: Type.Optional(Type.Integer({ minimum: 0 })),
    jwt_identity_base_field: Type.Optional(Type.String()),
    jwt_issued_at_validation_skew: Type.Optional(Type.Integer({ minimum: 0 })),
    jwt_not_before_validation_skew: Type.Optional(Type.Integer({ minimum: 0 })),
    jwt_policy_field_name: Type.Optional(Type.String()),
    jwt_scope_claim_name: Type.Optional(Type.String()),
    jwt_scope_to_policy_mapping: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    jwt_signing_method: Type.Optional(Type.String()),
    jwt_skip_kid: Type.Optional(Type.Boolean()),
    jwt_source: Type.Optional(Type.String()),
    listen_port: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    notifications: Type.Optional(NotificationsManagerSchema),
    oauth_meta: Type.Optional(
      Type.Object({
        allowed_access_types: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        allowed_authorize_types: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()]),
        ),
        auth_login_redirect: Type.Optional(Type.String()),
      }),
    ),
    openid_options: Type.Optional(OpenIDOptionsSchema),
    org_id: Type.Optional(Type.String()),
    pinned_public_keys: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    protocol: Type.Optional(Type.String()),
    proxy: Type.Optional(ProxyConfigSchema),
    request_signing: Type.Optional(RequestSigningMetaSchema),
    response_processors: Type.Optional(
      Type.Union([Type.Array(ResponseProcessorSchema), Type.Null()]),
    ),
    scopes: Type.Optional(ScopesSchema),
    session_lifetime: Type.Optional(Type.Integer()),
    session_lifetime_respects_key_expiration: Type.Optional(Type.Boolean()),
    session_provider: Type.Optional(SessionProviderMetaSchema),
    slug: Type.Optional(Type.String()),
    strip_auth_data: Type.Optional(Type.Boolean()),
    tag_headers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.String(), { examples: [['Default', 'v1']] }), Type.Null()]),
    ),
    tags_disabled: Type.Optional(Type.Boolean()),
    upstream_certificates: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    upstream_certificates_disabled: Type.Optional(Type.Boolean()),
    uptime_tests: Type.Optional(UptimeTestsSchema),
    use_basic_auth: Type.Optional(Type.Boolean()),
    use_go_plugin_auth: Type.Optional(Type.Boolean()),
    use_keyless: Type.Optional(Type.Boolean()),
    use_mutual_tls_auth: Type.Optional(Type.Boolean()),
    use_oauth2: Type.Optional(Type.Boolean()),
    use_openid: Type.Optional(Type.Boolean()),
    use_standard_auth: Type.Optional(Type.Boolean()),
    version_data: Type.Optional(VersionDataSchema),
    error_overrides: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Array(ErrorOverrideSchema)), Type.Null()]),
    ),
    error_overrides_disabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'APIDefinition' },
)

export type APIDefinition = Static<typeof APIDefinitionSchema>

export const RateLimitSmoothingSchema = Type.Union([
  Type.Object(
    {
      delay: Type.Optional(Type.Integer()),
      enabled: Type.Optional(Type.Boolean()),
      step: Type.Optional(Type.Integer()),
      threshold: Type.Optional(Type.Integer()),
      trigger: Type.Optional(Type.Number()),
    },
    { ref: 'RateLimitSmoothing' },
  ),
  Type.Null(),
])

export type RateLimitSmoothing = Static<typeof RateLimitSmoothingSchema>

export const APILimitSchema = Type.Object(
  {
    max_query_depth: Type.Optional(Type.Integer()),
    per: Type.Optional(Type.Number()),
    quota_max: Type.Optional(Type.Integer()),
    quota_remaining: Type.Optional(Type.Integer()),
    quota_renewal_rate: Type.Optional(Type.Integer()),
    quota_renews: Type.Optional(Type.Integer()),
    rate: Type.Optional(Type.Number()),
    smoothing: Type.Optional(RateLimitSmoothingSchema),
    throttle_interval: Type.Optional(Type.Number()),
    throttle_retry_limit: Type.Optional(Type.Integer()),
  },
  { ref: 'APILimit' },
)

export type APILimit = Static<typeof APILimitSchema>

export const GraphqlTypeSchema = Type.Object(
  {
    fields: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    name: Type.Optional(Type.String()),
  },
  { ref: 'GraphqlType' },
)

export type GraphqlType = Static<typeof GraphqlTypeSchema>

export const BodyFieldMatchSchema = Type.Object(
  {
    match_rx: Type.Optional(
      Type.String({
        description:
          "The regular expression the field's values are matched against. Empty places no constraint on the value.",
      }),
    ),
    path: Type.Optional(
      Type.String({ description: 'The field\'s path in gjson syntax, e.g. "customer.id".' }),
    ),
    reverse: Type.Optional(
      Type.Boolean({
        description: 'Inverts the rule. With an empty match_rx, the field must be absent.',
      }),
    ),
  },
  { ref: 'BodyFieldMatch', description: 'A rule applied to one field of a JSON request body.' },
)

export type BodyFieldMatch = Static<typeof BodyFieldMatchSchema>

export const AccessConditionOptionsSchema = Type.Object(
  {
    body_field_matches: Type.Optional(
      Type.Union([
        Type.Array(BodyFieldMatchSchema, {
          description:
            'Matches on fields of a JSON request body. Each names its field by path in gjson syntax, e.g. "customer.id", and one path can carry several rules. Paths are case sensitive. A body that is not valid JSON, or that repeats a key within an object (in any case), fails the match. Every element of an array field has to match; a path through an array such as "items.#.sku" skips elements that do not have the field.',
          examples: [[{ match_rx: '^[0-9]+$', path: 'customer.id' }]],
        }),
        Type.Null(),
      ]),
    ),
    header_matches: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), StringRegexMapSchema, {
          description: 'Matches on request headers, keyed by header name.',
        }),
        Type.Null(),
      ]),
    ),
    path_part_matches: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), StringRegexMapSchema, {
          description: 'Matches on segments of the request path, keyed by rule name.',
        }),
        Type.Null(),
      ]),
    ),
    payload_matches: Type.Optional(StringRegexMapSchema),
    query_val_matches: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), StringRegexMapSchema, {
          description: 'Matches on query string parameters, keyed by parameter name.',
          examples: [{ persnbr: { match_rx: '', reverse: true } }],
        }),
        Type.Null(),
      ]),
    ),
    request_context_matches: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), StringRegexMapSchema, {
          description: 'Matches on values set on the request by earlier middleware, keyed by name.',
        }),
        Type.Null(),
      ]),
    ),
    session_meta_matches: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), StringRegexMapSchema, {
          description: "Matches on the session's metadata, keyed by metadata key.",
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'AccessConditionOptions',
    description:
      'The matches an access condition evaluates. A match with an empty match_rx and reverse set to true requires the name to be absent.',
  },
)

export type AccessConditionOptions = Static<typeof AccessConditionOptionsSchema>

export const AccessConditionSchema = Type.Object(
  {
    on: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('any'), Type.Literal('')], {
        description:
          'How the options combine. "all" requires every configured option to match, "any" requires just one. Empty means "all".',
      }),
    ),
    options: Type.Optional(AccessConditionOptionsSchema),
  },
  {
    ref: 'AccessCondition',
    description:
      'An additional constraint that a request has to satisfy before the enclosing access spec grants access.',
  },
)

export type AccessCondition = Static<typeof AccessConditionSchema>

export const AccessSpecSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Union([
        Type.Array(AccessConditionSchema, {
          description:
            'Further restrict the matched URL. Every condition has to be satisfied for access to be granted.',
        }),
        Type.Null(),
      ]),
    ),
    methods: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { examples: [['GET', 'POST', 'DELETE', 'PUT']] }),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(Type.String({ examples: ['anything/rate-limit-1-per-5'] })),
  },
  { ref: 'AccessSpec' },
)

export type AccessSpec = Static<typeof AccessSpecSchema>

export const RateLimitType2Schema = Type.Object(
  {
    per: Type.Optional(Type.Number()),
    rate: Type.Optional(Type.Number()),
    smoothing: Type.Optional(RateLimitSmoothingSchema),
  },
  { ref: 'RateLimitType2' },
)

export type RateLimitType2 = Static<typeof RateLimitType2Schema>

export const EndpointMethodSchema = Type.Object(
  { limit: Type.Optional(RateLimitType2Schema), name: Type.Optional(Type.String()) },
  { ref: 'EndpointMethod' },
)

export type EndpointMethod = Static<typeof EndpointMethodSchema>

export const EndpointMethodsSchema = Type.Array(EndpointMethodSchema, { ref: 'EndpointMethods' })

export type EndpointMethods = Static<typeof EndpointMethodsSchema>

export const EndpointSchema = Type.Object(
  { methods: Type.Optional(EndpointMethodsSchema), path: Type.Optional(Type.String()) },
  { ref: 'Endpoint' },
)

export type Endpoint = Static<typeof EndpointSchema>

export const EndpointsSchema = Type.Array(EndpointSchema, { ref: 'Endpoints' })

export type Endpoints = Static<typeof EndpointsSchema>

export const FieldLimitsSchema = Type.Object(
  { max_query_depth: Type.Optional(Type.Integer()) },
  { ref: 'FieldLimits' },
)

export type FieldLimits = Static<typeof FieldLimitsSchema>

export const FieldAccessDefinitionSchema = Type.Object(
  {
    field_name: Type.Optional(Type.String()),
    limits: Type.Optional(FieldLimitsSchema),
    type_name: Type.Optional(Type.String()),
  },
  { ref: 'FieldAccessDefinition' },
)

export type FieldAccessDefinition = Static<typeof FieldAccessDefinitionSchema>

export const AccessDefinitionSchema = Type.Object(
  {
    allowance_scope: Type.Optional(Type.String({ examples: ['d371b83b249845a2497ab9a947fd6210'] })),
    allowed_types: Type.Optional(Type.Union([Type.Array(GraphqlTypeSchema), Type.Null()])),
    allowed_urls: Type.Optional(Type.Union([Type.Array(AccessSpecSchema), Type.Null()])),
    api_id: Type.Optional(Type.String({ examples: ['d1dfc6a927a046c54c0ed470f19757cc'] })),
    api_name: Type.Optional(Type.String({ examples: ['Rate Limit Proxy API'] })),
    disable_introspection: Type.Optional(Type.Boolean({ examples: [false] })),
    endpoints: Type.Optional(EndpointsSchema),
    field_access_rights: Type.Optional(
      Type.Union([Type.Array(FieldAccessDefinitionSchema), Type.Null()]),
    ),
    limit: Type.Optional(APILimitSchema),
    restricted_types: Type.Optional(Type.Union([Type.Array(GraphqlTypeSchema), Type.Null()])),
    versions: Type.Optional(
      Type.Union([Type.Array(Type.String(), { examples: [['Default', 'v2']] }), Type.Null()]),
    ),
  },
  { ref: 'AccessDefinition' },
)

export type AccessDefinition = Static<typeof AccessDefinitionSchema>

export const AllowanceSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()), ignoreCase: Type.Optional(Type.Boolean()) },
  { ref: 'Allowance' },
)

export type Allowance = Static<typeof AllowanceSchema>

export const ApiAllKeysSchema = Type.Object(
  { keys: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])) },
  { ref: 'ApiAllKeys' },
)

export type ApiAllKeys = Static<typeof ApiAllKeysSchema>

export const ApiModifyKeySuccessSchema = Type.Object(
  {
    action: Type.Optional(Type.String({ examples: ['modified'] })),
    key: Type.Optional(Type.String({ examples: ['b13d928b9972bd18'] })),
    key_hash: Type.Optional(Type.String()),
    status: Type.Optional(Type.String({ examples: ['ok'] })),
  },
  { ref: 'ApiModifyKeySuccess' },
)

export type ApiModifyKeySuccess = Static<typeof ApiModifyKeySuccessSchema>

export const ApiStatusMessageSchema = Type.Object(
  { message: Type.Optional(Type.String()), status: Type.Optional(Type.String()) },
  { ref: 'ApiStatusMessage' },
)

export type ApiStatusMessage = Static<typeof ApiStatusMessageSchema>

export const AuthSourceSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()), name: Type.Optional(Type.String()) },
  { ref: 'AuthSource' },
)

export type AuthSource = Static<typeof AuthSourceSchema>

export const AuthSourcesSchema = Type.Object(
  {
    cookie: Type.Optional(AuthSourceSchema),
    header: Type.Optional(AuthSourceSchema),
    query: Type.Optional(AuthSourceSchema),
  },
  { ref: 'AuthSources' },
)

export type AuthSources = Static<typeof AuthSourcesSchema>

export const IDExtractorConfigSchema = Type.Object(
  {
    formParamName: Type.Optional(Type.String()),
    headerName: Type.Optional(Type.String()),
    regexp: Type.Optional(Type.String()),
    regexpMatchIndex: Type.Optional(Type.Integer()),
    xPathExp: Type.Optional(Type.String()),
  },
  { ref: 'IDExtractorConfig' },
)

export type IDExtractorConfig = Static<typeof IDExtractorConfigSchema>

export const IDExtractorSchema = Type.Object(
  {
    config: Type.Optional(IDExtractorConfigSchema),
    enabled: Type.Optional(Type.Boolean()),
    source: Type.Optional(Type.String()),
    with: Type.Optional(Type.String()),
  },
  { ref: 'IDExtractor' },
)

export type IDExtractor = Static<typeof IDExtractorSchema>

export const AuthenticationPluginSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    functionName: Type.Optional(Type.String()),
    idExtractor: Type.Optional(IDExtractorSchema),
    path: Type.Optional(Type.String()),
    rawBodyOnly: Type.Optional(Type.Boolean()),
  },
  { ref: 'AuthenticationPlugin' },
)

export type AuthenticationPlugin = Static<typeof AuthenticationPluginSchema>

export const CustomPluginAuthenticationSchema = Type.Object(
  {
    AuthSources: Type.Optional(AuthSourcesSchema),
    config: Type.Optional(AuthenticationPluginSchema),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'CustomPluginAuthentication' },
)

export type CustomPluginAuthentication = Static<typeof CustomPluginAuthenticationSchema>

export const HMACSchema = Type.Object(
  {
    AuthSources: Type.Optional(AuthSourcesSchema),
    allowedAlgorithms: Type.Optional(Type.Array(Type.String())),
    allowedClockSkew: Type.Optional(Type.Number()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'HMAC' },
)

export type HMAC = Static<typeof HMACSchema>

export const ClientToPolicySchema = Type.Object(
  { clientId: Type.Optional(Type.String()), policyId: Type.Optional(Type.String()) },
  { ref: 'ClientToPolicy' },
)

export type ClientToPolicy = Static<typeof ClientToPolicySchema>

export const ProviderType2Schema = Type.Object(
  {
    clientToPolicyMapping: Type.Optional(Type.Array(ClientToPolicySchema)),
    issuer: Type.Optional(Type.String()),
  },
  { ref: 'ProviderType2' },
)

export type ProviderType2 = Static<typeof ProviderType2Schema>

export const ScopeToPolicySchema = Type.Object(
  { policyId: Type.Optional(Type.String()), scope: Type.Optional(Type.String()) },
  { ref: 'ScopeToPolicy' },
)

export type ScopeToPolicy = Static<typeof ScopeToPolicySchema>

export const ScopesType2Schema = Type.Object(
  {
    claimName: Type.Optional(Type.String()),
    scopeToPolicyMapping: Type.Optional(Type.Array(ScopeToPolicySchema)),
  },
  { ref: 'ScopesType2' },
)

export type ScopesType2 = Static<typeof ScopesType2Schema>

export const OIDCSchema = Type.Object(
  {
    AuthSources: Type.Optional(AuthSourcesSchema),
    enabled: Type.Optional(Type.Boolean()),
    providers: Type.Optional(Type.Array(ProviderType2Schema)),
    scopes: Type.Optional(ScopesType2Schema),
    segregateByClientId: Type.Optional(Type.Boolean()),
  },
  { ref: 'OIDC' },
)

export type OIDC = Static<typeof OIDCSchema>

export const SecuritySchemesSchema = Type.Record(Type.String(), Type.Any(), {
  ref: 'SecuritySchemes',
})

export type SecuritySchemes = Static<typeof SecuritySchemesSchema>

export const AuthenticationSchema = Type.Object(
  {
    baseIdentityProvider: Type.Optional(Type.String()),
    custom: Type.Optional(CustomPluginAuthenticationSchema),
    enabled: Type.Optional(Type.Boolean()),
    hmac: Type.Optional(HMACSchema),
    oidc: Type.Optional(OIDCSchema),
    securitySchemes: Type.Optional(SecuritySchemesSchema),
    stripAuthorizationData: Type.Optional(Type.Boolean()),
  },
  { ref: 'Authentication' },
)

export type Authentication = Static<typeof AuthenticationSchema>

export const BasicAuthDataSchema = Type.Object(
  { hash_type: Type.Optional(Type.String()), password: Type.Optional(Type.String()) },
  { ref: 'BasicAuthData' },
)

export type BasicAuthData = Static<typeof BasicAuthDataSchema>

export const HttpHeaderSchema = Type.Record(Type.String(), Type.Array(Type.String()), {
  ref: 'HttpHeader',
})

export type HttpHeader = Static<typeof HttpHeaderSchema>

export const BatchReplyUnitSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    code: Type.Optional(Type.Integer()),
    headers: Type.Optional(HttpHeaderSchema),
    relative_url: Type.Optional(Type.String()),
  },
  { ref: 'BatchReplyUnit' },
)

export type BatchReplyUnit = Static<typeof BatchReplyUnitSchema>

export const RequestDefinitionSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    headers: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    method: Type.Optional(Type.String()),
    relative_url: Type.Optional(Type.String()),
  },
  { ref: 'RequestDefinition' },
)

export type RequestDefinition = Static<typeof RequestDefinitionSchema>

export const BatchRequestStructureSchema = Type.Object(
  {
    requests: Type.Optional(Type.Union([Type.Array(RequestDefinitionSchema), Type.Null()])),
    suppress_parallel_execution: Type.Optional(Type.Boolean()),
  },
  { ref: 'BatchRequestStructure' },
)

export type BatchRequestStructure = Static<typeof BatchRequestStructureSchema>

export const BooleanQueryParamSchema = Type.Boolean({ ref: 'BooleanQueryParam', examples: [true] })

export type BooleanQueryParam = Static<typeof BooleanQueryParamSchema>

export const CORSSchema = Type.Object(
  {
    allowCredentials: Type.Optional(Type.Boolean()),
    allowedHeaders: Type.Optional(Type.Array(Type.String())),
    allowedMethods: Type.Optional(Type.Array(Type.String())),
    allowedOrigins: Type.Optional(Type.Array(Type.String())),
    debug: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean()),
    exposedHeaders: Type.Optional(Type.Array(Type.String())),
    maxAge: Type.Optional(Type.Integer()),
    optionsPassthrough: Type.Optional(Type.Boolean()),
  },
  { ref: 'CORS' },
)

export type CORS = Static<typeof CORSSchema>

export const CacheSchema = Type.Object(
  {
    cacheAllSafeRequests: Type.Optional(Type.Boolean()),
    cacheByHeaders: Type.Optional(Type.Array(Type.String())),
    cacheResponseCodes: Type.Optional(Type.Array(Type.Integer())),
    controlTTLHeaderName: Type.Optional(Type.String()),
    enableUpstreamCacheControl: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean()),
    timeout: Type.Optional(Type.Integer()),
  },
  { ref: 'Cache' },
)

export type Cache = Static<typeof CacheSchema>

export const CachePluginSchema = Type.Object(
  {
    cacheByRegex: Type.Optional(Type.String()),
    cacheResponseCodes: Type.Optional(Type.Array(Type.Integer())),
    enabled: Type.Optional(Type.Boolean()),
    timeout: Type.Optional(Type.Integer()),
  },
  { ref: 'CachePlugin' },
)

export type CachePlugin = Static<typeof CachePluginSchema>

export const PinnedPublicKeySchema = Type.Object(
  {
    domain: Type.Optional(Type.String()),
    publicKeys: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'PinnedPublicKey' },
)

export type PinnedPublicKey = Static<typeof PinnedPublicKeySchema>

export const PinnedPublicKeysSchema = Type.Union([
  Type.Array(PinnedPublicKeySchema, { ref: 'PinnedPublicKeys' }),
  Type.Null(),
])

export type PinnedPublicKeys = Static<typeof PinnedPublicKeysSchema>

export const CertificatePinningSchema = Type.Object(
  {
    domainToPublicKeysMapping: Type.Optional(PinnedPublicKeysSchema),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'CertificatePinning' },
)

export type CertificatePinning = Static<typeof CertificatePinningSchema>

export const PkixNameSchema = Type.Object({}, { ref: 'PkixName' })

export type PkixName = Static<typeof PkixNameSchema>

export const CertsCertificateMetaSchema = Type.Object(
  {
    dns_names: Type.Optional(Type.Array(Type.String(), { examples: [['.*tyk.io']] })),
    fingerprint: Type.Optional(
      Type.String({
        examples: ['7c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90'],
      }),
    ),
    has_private: Type.Optional(Type.Boolean({ examples: [false] })),
    id: Type.Optional(
      Type.String({
        examples: [
          '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
        ],
      }),
    ),
    is_ca: Type.Optional(Type.Boolean()),
    issuer: Type.Optional(PkixNameSchema),
    not_after: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2034-03-26T08:46:37Z'] }),
    ),
    not_before: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2024-03-25T08:46:37Z'] }),
    ),
    subject: Type.Optional(PkixNameSchema),
  },
  { ref: 'CertsCertificateMeta' },
)

export type CertsCertificateMeta = Static<typeof CertsCertificateMetaSchema>

export const CircuitBreakerSchema = Type.Object(
  {
    coolDownPeriod: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
    halfOpenStateEnabled: Type.Optional(Type.Boolean()),
    sampleSize: Type.Optional(Type.Integer()),
    threshold: Type.Optional(Type.Number()),
  },
  { ref: 'CircuitBreaker' },
)

export type CircuitBreaker = Static<typeof CircuitBreakerSchema>

export const ClientCertificatesSchema = Type.Object(
  {
    allowlist: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'ClientCertificates' },
)

export type ClientCertificates = Static<typeof ClientCertificatesSchema>

export const ContextVariablesSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'ContextVariables' },
)

export type ContextVariables = Static<typeof ContextVariablesSchema>

export const CustomPluginSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    functionName: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    rawBodyOnly: Type.Optional(Type.Boolean()),
    requireSession: Type.Optional(Type.Boolean()),
  },
  { ref: 'CustomPlugin' },
)

export type CustomPlugin = Static<typeof CustomPluginSchema>

export const CustomPluginsSchema = Type.Array(CustomPluginSchema, { ref: 'CustomPlugins' })

export type CustomPlugins = Static<typeof CustomPluginsSchema>

export const DetailedActivityLogsSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'DetailedActivityLogs' },
)

export type DetailedActivityLogs = Static<typeof DetailedActivityLogsSchema>

export const DetailedTracingSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'DetailedTracing' },
)

export type DetailedTracing = Static<typeof DetailedTracingSchema>

export const DomainSchema = Type.Object(
  {
    certificates: Type.Optional(Type.Array(Type.String())),
    enabled: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Domain' },
)

export type Domain = Static<typeof DomainSchema>

export const DomainToCertificateSchema = Type.Object(
  { certificate: Type.Optional(Type.String()), domain: Type.Optional(Type.String()) },
  { ref: 'DomainToCertificate' },
)

export type DomainToCertificate = Static<typeof DomainToCertificateSchema>

export const EndpointPostPluginSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    functionName: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
  },
  { ref: 'EndpointPostPlugin' },
)

export type EndpointPostPlugin = Static<typeof EndpointPostPluginSchema>

export const EndpointPostPluginsSchema = Type.Array(EndpointPostPluginSchema, {
  ref: 'EndpointPostPlugins',
})

export type EndpointPostPlugins = Static<typeof EndpointPostPluginsSchema>

export const EnforceTimeoutSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()), value: Type.Optional(Type.Integer()) },
  { ref: 'EnforceTimeout' },
)

export type EnforceTimeout = Static<typeof EnforceTimeoutSchema>

export const EventHandlerSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    trigger: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'EventHandler' },
)

export type EventHandler = Static<typeof EventHandlerSchema>

export const EventHandlersSchema = Type.Array(EventHandlerSchema, { ref: 'EventHandlers' })

export type EventHandlers = Static<typeof EventHandlersSchema>

export const FromOASExamplesSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    contentType: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    exampleName: Type.Optional(Type.String()),
  },
  { ref: 'FromOASExamples' },
)

export type FromOASExamples = Static<typeof FromOASExamplesSchema>

export const GatewayTagsSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    tags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'GatewayTags' },
)

export type GatewayTags = Static<typeof GatewayTagsSchema>

export const PluginBundleSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()), path: Type.Optional(Type.String()) },
  { ref: 'PluginBundle' },
)

export type PluginBundle = Static<typeof PluginBundleSchema>

export const PluginConfigDataSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    value: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
  },
  { ref: 'PluginConfigData' },
)

export type PluginConfigData = Static<typeof PluginConfigDataSchema>

export const PluginConfigSchema = Type.Object(
  {
    bundle: Type.Optional(PluginBundleSchema),
    data: Type.Optional(PluginConfigDataSchema),
    driver: Type.Optional(Type.String()),
  },
  { ref: 'PluginConfig' },
)

export type PluginConfig = Static<typeof PluginConfigSchema>

export const PostAuthenticationPluginSchema = Type.Object(
  { plugins: Type.Optional(CustomPluginsSchema) },
  { ref: 'PostAuthenticationPlugin' },
)

export type PostAuthenticationPlugin = Static<typeof PostAuthenticationPluginSchema>

export const PostPluginSchema = Type.Object(
  { plugins: Type.Optional(CustomPluginsSchema) },
  { ref: 'PostPlugin' },
)

export type PostPlugin = Static<typeof PostPluginSchema>

export const PrePluginSchema = Type.Object(
  { plugins: Type.Optional(CustomPluginsSchema) },
  { ref: 'PrePlugin' },
)

export type PrePlugin = Static<typeof PrePluginSchema>

export const ResponsePluginSchema = Type.Object(
  { plugins: Type.Optional(CustomPluginsSchema) },
  { ref: 'ResponsePlugin' },
)

export type ResponsePlugin = Static<typeof ResponsePluginSchema>

export const TrafficLogsSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'TrafficLogs' },
)

export type TrafficLogs = Static<typeof TrafficLogsSchema>

export const HeaderSchema = Type.Object(
  { name: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'Header' },
)

export type Header = Static<typeof HeaderSchema>

export const HeadersSchema = Type.Array(HeaderSchema, { ref: 'Headers' })

export type Headers = Static<typeof HeadersSchema>

export const TransformHeadersSchema = Type.Object(
  {
    add: Type.Optional(HeadersSchema),
    enabled: Type.Optional(Type.Boolean()),
    remove: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'TransformHeaders' },
)

export type TransformHeaders = Static<typeof TransformHeadersSchema>

export const GlobalSchema = Type.Object(
  {
    cache: Type.Optional(CacheSchema),
    contextVariables: Type.Optional(ContextVariablesSchema),
    cors: Type.Optional(CORSSchema),
    pluginConfig: Type.Optional(PluginConfigSchema),
    postAuthenticationPlugin: Type.Optional(PostAuthenticationPluginSchema),
    postAuthenticationPlugins: Type.Optional(CustomPluginsSchema),
    postPlugin: Type.Optional(PostPluginSchema),
    postPlugins: Type.Optional(CustomPluginsSchema),
    prePlugin: Type.Optional(PrePluginSchema),
    prePlugins: Type.Optional(CustomPluginsSchema),
    responsePlugin: Type.Optional(ResponsePluginSchema),
    responsePlugins: Type.Optional(CustomPluginsSchema),
    trafficLogs: Type.Optional(TrafficLogsSchema),
    transformRequestHeaders: Type.Optional(TransformHeadersSchema),
    transformResponseHeaders: Type.Optional(TransformHeadersSchema),
  },
  { ref: 'Global' },
)

export type Global = Static<typeof GlobalSchema>

export const GraphAccessDefinitionSchema = Type.Object({}, { ref: 'GraphAccessDefinition' })

export type GraphAccessDefinition = Static<typeof GraphAccessDefinitionSchema>

export const HealthCheckItemSchema = Type.Object(
  {
    componentId: Type.Optional(Type.String()),
    componentType: Type.Optional(Type.String()),
    output: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('pass'), Type.Literal('fail'), Type.Literal('warn')]),
    ),
    time: Type.Optional(Type.String()),
  },
  { ref: 'HealthCheckItem' },
)

export type HealthCheckItem = Static<typeof HealthCheckItemSchema>

export const HealthCheckResponseSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    details: Type.Optional(Type.Record(Type.String(), HealthCheckItemSchema)),
    output: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('pass'), Type.Literal('fail'), Type.Literal('warn')]),
    ),
    version: Type.Optional(Type.String()),
  },
  { ref: 'HealthCheckResponse' },
)

export type HealthCheckResponse = Static<typeof HealthCheckResponseSchema>

export const StateSchema = Type.Object(
  { active: Type.Optional(Type.Boolean()), internal: Type.Optional(Type.Boolean()) },
  { ref: 'State' },
)

export type State = Static<typeof StateSchema>

export const VersionToIDSchema = Type.Object(
  { id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'VersionToID' },
)

export type VersionToID = Static<typeof VersionToIDSchema>

export const VersioningSchema = Type.Object(
  {
    default: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    fallbackToDefault: Type.Optional(Type.Boolean()),
    key: Type.Optional(Type.String()),
    location: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    stripVersioningData: Type.Optional(Type.Boolean()),
    urlVersioningPattern: Type.Optional(Type.String()),
    versions: Type.Optional(Type.Union([Type.Array(VersionToIDSchema), Type.Null()])),
  },
  { ref: 'Versioning' },
)

export type Versioning = Static<typeof VersioningSchema>

export const InfoSchema = Type.Object(
  {
    dbId: Type.Optional(Type.String()),
    expiration: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    orgId: Type.Optional(Type.String()),
    state: Type.Optional(StateSchema),
    versioning: Type.Optional(VersioningSchema),
  },
  { ref: 'Info' },
)

export type Info = Static<typeof InfoSchema>

export const InternalSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'Internal' },
)

export type Internal = Static<typeof InternalSchema>

export const JWTDataSchema = Type.Object(
  { secret: Type.Optional(Type.String()) },
  { ref: 'JWTData' },
)

export type JWTData = Static<typeof JWTDataSchema>

export const ListenPathSchema = Type.Object(
  { strip: Type.Optional(Type.Boolean()), value: Type.Optional(Type.String()) },
  { ref: 'ListenPath' },
)

export type ListenPath = Static<typeof ListenPathSchema>

export const TrackEndpointSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'TrackEndpoint' },
)

export type TrackEndpoint = Static<typeof TrackEndpointSchema>

export const MockResponseSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    code: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
    fromOASExamples: Type.Optional(FromOASExamplesSchema),
    headers: Type.Optional(HeadersSchema),
  },
  { ref: 'MockResponse' },
)

export type MockResponse = Static<typeof MockResponseSchema>

export const RateLimitEndpointSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    per: Type.Optional(Type.Integer()),
    rate: Type.Optional(Type.Integer()),
  },
  { ref: 'RateLimitEndpoint' },
)

export type RateLimitEndpoint = Static<typeof RateLimitEndpointSchema>

export const RequestSizeLimitSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()), value: Type.Optional(Type.Integer()) },
  { ref: 'RequestSizeLimit' },
)

export type RequestSizeLimit = Static<typeof RequestSizeLimitSchema>

export const TransformBodySchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    format: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
  },
  { ref: 'TransformBody' },
)

export type TransformBody = Static<typeof TransformBodySchema>

export const TransformRequestMethodSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()), toMethod: Type.Optional(Type.String()) },
  { ref: 'TransformRequestMethod' },
)

export type TransformRequestMethod = Static<typeof TransformRequestMethodSchema>

export const URLRewriteRuleSchema = Type.Object(
  {
    in: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    negate: Type.Optional(Type.Boolean()),
    pattern: Type.Optional(Type.String()),
  },
  { ref: 'URLRewriteRule' },
)

export type URLRewriteRule = Static<typeof URLRewriteRuleSchema>

export const URLRewriteTriggerSchema = Type.Object(
  {
    condition: Type.Optional(Type.String()),
    rewriteTo: Type.Optional(Type.String()),
    rules: Type.Optional(Type.Array(URLRewriteRuleSchema)),
  },
  { ref: 'URLRewriteTrigger' },
)

export type URLRewriteTrigger = Static<typeof URLRewriteTriggerSchema>

export const URLRewriteSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    pattern: Type.Optional(Type.String()),
    rewriteTo: Type.Optional(Type.String()),
    triggers: Type.Optional(Type.Array(URLRewriteTriggerSchema)),
  },
  { ref: 'URLRewrite' },
)

export type URLRewrite = Static<typeof URLRewriteSchema>

export const ValidateRequestSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()), errorResponseCode: Type.Optional(Type.Integer()) },
  { ref: 'ValidateRequest' },
)

export type ValidateRequest = Static<typeof ValidateRequestSchema>

export const VirtualEndpointSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    functionName: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    proxyOnError: Type.Optional(Type.Boolean()),
    requireSession: Type.Optional(Type.Boolean()),
  },
  { ref: 'VirtualEndpoint' },
)

export type VirtualEndpoint = Static<typeof VirtualEndpointSchema>

export const OperationSchema = Type.Object(
  {
    allow: Type.Optional(AllowanceSchema),
    block: Type.Optional(AllowanceSchema),
    cache: Type.Optional(CachePluginSchema),
    circuitBreaker: Type.Optional(CircuitBreakerSchema),
    doNotTrackEndpoint: Type.Optional(TrackEndpointSchema),
    enforceTimeout: Type.Optional(EnforceTimeoutSchema),
    ignoreAuthentication: Type.Optional(AllowanceSchema),
    internal: Type.Optional(InternalSchema),
    mockResponse: Type.Optional(MockResponseSchema),
    postPlugins: Type.Optional(EndpointPostPluginsSchema),
    rateLimit: Type.Optional(RateLimitEndpointSchema),
    requestSizeLimit: Type.Optional(RequestSizeLimitSchema),
    trackEndpoint: Type.Optional(TrackEndpointSchema),
    transformRequestBody: Type.Optional(TransformBodySchema),
    transformRequestHeaders: Type.Optional(TransformHeadersSchema),
    transformRequestMethod: Type.Optional(TransformRequestMethodSchema),
    transformResponseBody: Type.Optional(TransformBodySchema),
    transformResponseHeaders: Type.Optional(TransformHeadersSchema),
    urlRewrite: Type.Optional(URLRewriteSchema),
    validateRequest: Type.Optional(ValidateRequestSchema),
    virtualEndpoint: Type.Optional(VirtualEndpointSchema),
  },
  { ref: 'Operation' },
)

export type Operation = Static<typeof OperationSchema>

export const OperationsSchema = Type.Record(Type.String(), OperationSchema, { ref: 'Operations' })

export type Operations = Static<typeof OperationsSchema>

export const MiddlewareSchema = Type.Object(
  { global: Type.Optional(GlobalSchema), operations: Type.Optional(OperationsSchema) },
  { ref: 'Middleware' },
)

export type Middleware = Static<typeof MiddlewareSchema>

export const MonitorSchema = Type.Object(
  {
    trigger_limits: Type.Optional(
      Type.Union([Type.Array(Type.Number(), { examples: [[80, 60, 50]] }), Type.Null()]),
    ),
  },
  { ref: 'Monitor' },
)

export type Monitor = Static<typeof MonitorSchema>

export const MutualTLSSchema = Type.Object(
  {
    domainToCertificateMapping: Type.Optional(
      Type.Union([Type.Array(DomainToCertificateSchema), Type.Null()]),
    ),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'MutualTLS' },
)

export type MutualTLS = Static<typeof MutualTLSSchema>

export const NewClientRequestSchema = Type.Object(
  {
    api_id: Type.Optional(Type.String({ examples: ['keyless'] })),
    client_id: Type.Optional(Type.String({ examples: ['2a06b398c17f46908de3dffcb71ef87b'] })),
    description: Type.Optional(Type.String({ examples: ['google client login'] })),
    meta_data: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    policy_id: Type.Optional(Type.String()),
    redirect_uri: Type.Optional(Type.String({ examples: ['https://httpbin.org/ip'] })),
    secret: Type.Optional(
      Type.String({ examples: ['MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0'] }),
    ),
  },
  { ref: 'NewClientRequest' },
)

export type NewClientRequest = Static<typeof NewClientRequestSchema>

export const OASSchemaResponseSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    schema: Type.Optional(Type.Any()),
    status: Type.Optional(Type.String()),
  },
  { ref: 'OASSchemaResponse' },
)

export type OASSchemaResponse = Static<typeof OASSchemaResponseSchema>

export const OAuthClientTokenSchema = Type.Object(
  { code: Type.Optional(Type.String()), expires: Type.Optional(Type.Integer()) },
  { ref: 'OAuthClientToken' },
)

export type OAuthClientToken = Static<typeof OAuthClientTokenSchema>

export const PaginationStatusSchema = Type.Object(
  {
    page_num: Type.Optional(Type.Integer()),
    page_size: Type.Optional(Type.Integer()),
    page_total: Type.Optional(Type.Integer()),
  },
  { ref: 'PaginationStatus' },
)

export type PaginationStatus = Static<typeof PaginationStatusSchema>

export const PaginatedOAuthClientTokensSchema = Type.Object(
  {
    Pagination: Type.Optional(PaginationStatusSchema),
    Tokens: Type.Optional(Type.Union([Type.Array(OAuthClientTokenSchema), Type.Null()])),
  },
  { ref: 'PaginatedOAuthClientTokens' },
)

export type PaginatedOAuthClientTokens = Static<typeof PaginatedOAuthClientTokensSchema>

export const PolicyPartitionsSchema = Type.Object(
  {
    acl: Type.Optional(Type.Boolean({ examples: [true] })),
    complexity: Type.Optional(Type.Boolean({ examples: [false] })),
    per_api: Type.Optional(Type.Boolean({ examples: [false] })),
    quota: Type.Optional(Type.Boolean({ examples: [true] })),
    rate_limit: Type.Optional(Type.Boolean({ examples: [true] })),
  },
  { ref: 'PolicyPartitions' },
)

export type PolicyPartitions = Static<typeof PolicyPartitionsSchema>

export const PolicySchema = Type.Object(
  {
    _id: Type.Optional(Type.String({ examples: ['5ead7120575961000181867e'] })),
    access_rights: Type.Optional(
      Type.Union([Type.Record(Type.String(), AccessDefinitionSchema), Type.Null()]),
    ),
    active: Type.Optional(Type.Boolean({ examples: [true] })),
    enable_http_signature_validation: Type.Optional(Type.Boolean({ examples: [false] })),
    graphql_access_rights: Type.Optional(
      Type.Union([Type.Record(Type.String(), GraphAccessDefinitionSchema), Type.Null()]),
    ),
    hmac_enabled: Type.Optional(Type.Boolean({ examples: [false] })),
    id: Type.Optional(Type.String({ examples: ['5ead7120575961000181867e'] })),
    is_inactive: Type.Optional(Type.Boolean({ examples: [false] })),
    key_expires_in: Type.Optional(Type.Integer({ examples: [0] })),
    last_updated: Type.Optional(Type.String({ examples: ['1655965189'] })),
    max_query_depth: Type.Optional(Type.Integer({ examples: [-1] })),
    meta_data: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
    name: Type.Optional(Type.String({ examples: ['Swagger Petstore Policy'] })),
    org_id: Type.Optional(Type.String({ examples: ['5e9d9544a1dcd60001d0ed20'] })),
    partitions: Type.Optional(PolicyPartitionsSchema),
    per: Type.Optional(Type.Number({ examples: [60] })),
    post_expiry_action: Type.Optional(
      Type.Union([Type.Literal('retain'), Type.Literal('delete')], {
        description:
          'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
        examples: ['delete'],
      }),
    ),
    post_expiry_grace_period: Type.Optional(
      Type.Integer({
        description:
          'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
        examples: [0],
      }),
    ),
    quota_max: Type.Optional(Type.Integer({ examples: [-1] })),
    quota_renewal_rate: Type.Optional(Type.Integer({ examples: [3600] })),
    rate: Type.Optional(Type.Number({ examples: [1000] })),
    smoothing: Type.Optional(RateLimitSmoothingSchema),
    tags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    throttle_interval: Type.Optional(Type.Number({ examples: [-1] })),
    throttle_retry_limit: Type.Optional(Type.Integer({ examples: [-1] })),
  },
  { ref: 'Policy' },
)

export type Policy = Static<typeof PolicySchema>

export const PolicyUpdateObjSchema = Type.Object(
  {
    apply_policies: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    policy: Type.Optional(Type.String()),
  },
  { ref: 'PolicyUpdateObj' },
)

export type PolicyUpdateObj = Static<typeof PolicyUpdateObjSchema>

export const RateLimitSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    per: Type.Optional(Type.Integer()),
    rate: Type.Optional(Type.Integer()),
  },
  { ref: 'RateLimit' },
)

export type RateLimit = Static<typeof RateLimitSchema>

export const ServerSchema = Type.Object(
  {
    authentication: Type.Optional(AuthenticationSchema),
    clientCertificates: Type.Optional(ClientCertificatesSchema),
    customDomain: Type.Optional(DomainSchema),
    detailedActivityLogs: Type.Optional(DetailedActivityLogsSchema),
    detailedTracing: Type.Optional(DetailedTracingSchema),
    eventHandlers: Type.Optional(EventHandlersSchema),
    gatewayTags: Type.Optional(GatewayTagsSchema),
    listenPath: Type.Optional(ListenPathSchema),
  },
  { ref: 'Server' },
)

export type Server = Static<typeof ServerSchema>

export const ServiceDiscoveryCacheSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()), timeout: Type.Optional(Type.Integer()) },
  { ref: 'ServiceDiscoveryCache' },
)

export type ServiceDiscoveryCache = Static<typeof ServiceDiscoveryCacheSchema>

export const ServiceDiscoverySchema = Type.Object(
  {
    cache: Type.Optional(ServiceDiscoveryCacheSchema),
    cacheTimeout: Type.Optional(Type.Integer()),
    dataPath: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    endpointReturnsList: Type.Optional(Type.Boolean()),
    parentDataPath: Type.Optional(Type.String()),
    portDataPath: Type.Optional(Type.String()),
    queryEndpoint: Type.Optional(Type.String()),
    targetPath: Type.Optional(Type.String()),
    useNestedQuery: Type.Optional(Type.Boolean()),
    useTargetList: Type.Optional(Type.Boolean()),
  },
  { ref: 'ServiceDiscovery' },
)

export type ServiceDiscovery = Static<typeof ServiceDiscoverySchema>

export const SessionStateSchema = Type.Object(
  {
    access_rights: Type.Optional(
      Type.Union([Type.Record(Type.String(), AccessDefinitionSchema), Type.Null()]),
    ),
    alias: Type.Optional(Type.String({ examples: ['portal-developer@example.org'] })),
    allowance: Type.Optional(Type.Number({ examples: [1000] })),
    apply_policies: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { examples: [['641c15dd0fffb800010197bf']] }),
        Type.Null(),
      ]),
    ),
    apply_policy_id: Type.Optional(
      Type.String({
        description:
          'deprecated use apply_policies going forward instead to send a list of policies ids',
        examples: ['641c15dd0fffb800010197bf'],
        deprecated: true,
      }),
    ),
    basic_auth_data: Type.Optional(BasicAuthDataSchema),
    certificate: Type.Optional(Type.String()),
    data_expires: Type.Optional(Type.Integer({ examples: [0] })),
    date_created: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2024-03-13T03:56:46.568042549Z'] }),
    ),
    enable_detail_recording: Type.Optional(
      Type.Boolean({
        description: 'deprecated use enable_detailed_recording going forward instead',
        examples: [false],
        deprecated: true,
      }),
    ),
    enable_detailed_recording: Type.Optional(Type.Boolean({ examples: [true] })),
    enable_http_signature_validation: Type.Optional(Type.Boolean({ examples: [false] })),
    expires: Type.Optional(Type.Integer({ examples: [1712895619] })),
    hmac_enabled: Type.Optional(Type.Boolean({ examples: [false] })),
    hmac_string: Type.Optional(Type.String()),
    id_extractor_deadline: Type.Optional(Type.Integer()),
    is_inactive: Type.Optional(Type.Boolean({ examples: [false] })),
    jwt_data: Type.Optional(JWTDataSchema),
    last_check: Type.Optional(Type.Integer({ examples: [0] })),
    last_updated: Type.Optional(Type.String({ examples: ['1710302206'] })),
    max_query_depth: Type.Optional(Type.Integer({ examples: [-1] })),
    meta_data: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), {
          examples: [{ tyk_developer_id: '62b3fb9a1d5e4f00017226f5' }],
        }),
        Type.Null(),
      ]),
    ),
    monitor: Type.Optional(MonitorSchema),
    oauth_client_id: Type.Optional(Type.String()),
    oauth_keys: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    org_id: Type.Optional(Type.String({ examples: ['5e9d9544a1dcd60001d0ed20'] })),
    per: Type.Optional(Type.Number({ examples: [5] })),
    post_expiry_action: Type.Optional(
      Type.Union([Type.Literal('retain'), Type.Literal('delete')], {
        description:
          'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
        examples: ['delete'],
      }),
    ),
    post_expiry_grace_period: Type.Optional(
      Type.Integer({
        description:
          'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
        examples: [0],
      }),
    ),
    quota_max: Type.Optional(Type.Integer({ examples: [20000] })),
    quota_remaining: Type.Optional(Type.Integer({ examples: [20000] })),
    quota_renewal_rate: Type.Optional(Type.Integer({ examples: [31556952] })),
    quota_renews: Type.Optional(Type.Integer({ examples: [1710302205] })),
    rate: Type.Optional(Type.Number({ examples: [1] })),
    rsa_certificate_id: Type.Optional(Type.String()),
    session_lifetime: Type.Optional(Type.Integer({ examples: [0] })),
    smoothing: Type.Optional(RateLimitSmoothingSchema),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.String(), { examples: [['edge', 'edge-eu']] }), Type.Null()]),
    ),
    throttle_interval: Type.Optional(Type.Number({ examples: [10] })),
    throttle_retry_limit: Type.Optional(Type.Integer({ examples: [1000] })),
  },
  { ref: 'SessionState' },
)

export type SessionState = Static<typeof SessionStateSchema>

export const TestSchema = Type.Object(
  { serviceDiscovery: Type.Optional(ServiceDiscoverySchema) },
  { ref: 'Test' },
)

export type Test = Static<typeof TestSchema>

export const TraceHttpRequestSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    headers: Type.Optional(HttpHeaderSchema),
    method: Type.Optional(Type.String({ examples: ['GET'] })),
    path: Type.Optional(Type.String({ examples: ['/keyless-test/'] })),
  },
  { ref: 'TraceHttpRequest' },
)

export type TraceHttpRequest = Static<typeof TraceHttpRequestSchema>

export const UpstreamSchema = Type.Object(
  {
    certificatePinning: Type.Optional(CertificatePinningSchema),
    mutualTLS: Type.Optional(MutualTLSSchema),
    rateLimit: Type.Optional(RateLimitSchema),
    serviceDiscovery: Type.Optional(ServiceDiscoverySchema),
    test: Type.Optional(TestSchema),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Upstream' },
)

export type Upstream = Static<typeof UpstreamSchema>

export const XTykAPIGatewaySchema = Type.Object(
  {
    info: Type.Optional(InfoSchema),
    middleware: Type.Optional(MiddlewareSchema),
    server: Type.Optional(ServerSchema),
    upstream: Type.Optional(UpstreamSchema),
  },
  { ref: 'XTykAPIGateway' },
)

export type XTykAPIGateway = Static<typeof XTykAPIGatewaySchema>

export const TykVendorExtensionSchema = Type.Object(
  { 'x-tyk-api-gateway': Type.Optional(XTykAPIGatewaySchema) },
  { ref: 'TykVendorExtension' },
)

export type TykVendorExtension = Static<typeof TykVendorExtensionSchema>

export const TraceRequestSchema = Type.Union([Type.Any(), Type.Any()], { ref: 'TraceRequest' })

export type TraceRequest = Static<typeof TraceRequestSchema>

export const TraceResponseSchema = Type.Object(
  {
    logs: Type.Optional(
      Type.String({
        examples: ['{"level":"warning","msg":"Legacy path detected! Upgrade to extended....'],
      }),
    ),
    message: Type.Optional(Type.String({ examples: ['ok'] })),
    response: Type.Optional(
      Type.String({
        examples: [
          '====== Request ======\nGET / HTTP/1.1\r\nHost: httpbin.org\r\n\r\n\n====== Response...',
        ],
      }),
    ),
  },
  { ref: 'TraceResponse' },
)

export type TraceResponse = Static<typeof TraceResponseSchema>

export const VersionMetaSchema = Type.Object(
  {
    expirationDate: Type.Optional(Type.String({ examples: ['2026-03-26 09:00'] })),
    id: Type.Optional(Type.String({ examples: ['keyless'] })),
    internal: Type.Optional(Type.Boolean({ examples: [false] })),
    isDefaultVersion: Type.Optional(Type.Boolean({ examples: [true] })),
    name: Type.Optional(Type.String({ examples: ['Tyk Test Keyless API'] })),
    versionName: Type.Optional(Type.String({ examples: ['v2'] })),
  },
  { ref: 'VersionMeta' },
)

export type VersionMeta = Static<typeof VersionMetaSchema>

export const VersionMetasSchema = Type.Object(
  {
    apis: Type.Optional(Type.Union([Type.Array(VersionMetaSchema), Type.Null()])),
    status: Type.Optional(Type.String({ examples: ['success'] })),
  },
  { ref: 'VersionMetas' },
)

export type VersionMetas = Static<typeof VersionMetasSchema>

export const AccessTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('internal'), Type.Literal('external')])),
)
export const AllowListParamsSchema = resolver(toStandardSchemaV1(BooleanQueryParamSchema))
export const AuthenticationParamsSchema = resolver(toStandardSchemaV1(BooleanQueryParamSchema))
export const CustomDomainParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListenPathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MockResponseParamsSchema = resolver(toStandardSchemaV1(BooleanQueryParamSchema))
export const SearchTextParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UpstreamURLParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ValidateRequestParamsSchema = resolver(toStandardSchemaV1(BooleanQueryParamSchema))

export const ApiKeySecurityScheme = {
  description: 'Api key',
  in: 'header',
  name: 'X-Tyk-Authorization',
  type: 'apiKey',
}

export const CertIdListExample = {
  value: {
    certs: [
      '5e9d9544a1dcd60001d0ed20a6ab77653d5da938f452bb8cc9b55b0630a6743dabd8dc92bfb025abb09ce035',
      '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
    ],
  },
}
export const CertificateBasicListExample = {
  value: {
    certs: [
      {
        dns_names: ['example.com', 'www.example.com'],
        has_private: true,
        id: '5e9d9544a1dcd60001d0ed20a6ab77653d5da938f452bb8cc9b55b0630a6743dabd8dc92bfb025abb09ce035',
        is_ca: false,
        issuer_cn: 'Issuer 1',
        not_after: '2024-01-01T00:00:00Z',
        not_before: '2023-01-01T00:00:00Z',
        subject_cn: 'Subject 1',
      },
      {
        dns_names: ['example.org', 'www.example.org'],
        has_private: false,
        id: '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
        is_ca: true,
        issuer_cn: 'Issuer 2',
        not_after: '2024-02-01T00:00:00Z',
        not_before: '2023-02-01T00:00:00Z',
        subject_cn: 'Subject 2',
      },
    ],
  },
}
export const CertificateMetaExampleExample = {
  value: {
    dns_names: ['.*tyk.io'],
    fingerprint: '7c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
    has_private: false,
    id: '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
    is_ca: false,
    issuer: {
      CommonName: 'tyk.io',
      Country: ['Peachtree'],
      ExtraNames: null,
      Locality: null,
      Names: [
        { Type: [2, 5, 4, 6], Value: 'Peachtree' },
        { Type: [2, 5, 4, 10], Value: 'tyk' },
        { Type: [2, 5, 4, 11], Value: 'tyk' },
        { Type: [2, 5, 4, 3], Value: 'tyk.io' },
        { Type: [1, 2, 840, 113549, 1, 9, 1], Value: 'support@tyk.io' },
      ],
      Organization: ['tyk'],
      OrganizationalUnit: ['tyk'],
      PostalCode: null,
      Province: null,
      SerialNumber: '',
      StreetAddress: null,
    },
    not_after: '2034-03-26T08:46:37Z',
    not_before: '2024-03-25T08:46:37Z',
    subject: {
      CommonName: 'tyk.io',
      Country: ['Peachtree'],
      ExtraNames: null,
      Locality: null,
      Names: [
        { Type: [2, 5, 4, 6], Value: 'Peachtree' },
        { Type: [2, 5, 4, 10], Value: 'tyk' },
        { Type: [2, 5, 4, 11], Value: 'tyk' },
        { Type: [2, 5, 4, 3], Value: 'tyk.io' },
        { Type: [1, 2, 840, 113549, 1, 9, 1], Value: 'support@tyk.io' },
      ],
      Organization: ['tyk'],
      OrganizationalUnit: ['tyk'],
      PostalCode: null,
      Province: null,
      SerialNumber: '',
      StreetAddress: null,
    },
  },
}
export const CertificateMetaListExampleExample = {
  value: [
    {
      dns_names: ['.*tyk.io'],
      fingerprint: '7c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
      has_private: false,
      id: '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
      is_ca: false,
      issuer: {
        CommonName: 'tyk.io',
        Country: ['Peachtree'],
        ExtraNames: null,
        Locality: null,
        Names: [
          { Type: [2, 5, 4, 6], Value: 'Peachtree' },
          { Type: [2, 5, 4, 10], Value: 'tyk' },
          { Type: [2, 5, 4, 11], Value: 'tyk' },
          { Type: [2, 5, 4, 3], Value: 'tyk.io' },
          { Type: [1, 2, 840, 113549, 1, 9, 1], Value: 'support@tyk.io' },
        ],
        Organization: ['tyk'],
        OrganizationalUnit: ['tyk'],
        PostalCode: null,
        Province: null,
        SerialNumber: '',
        StreetAddress: null,
      },
      not_after: '2034-03-26T08:46:37Z',
      not_before: '2024-03-25T08:46:37Z',
      subject: {
        CommonName: 'tyk.io',
        Country: ['Peachtree'],
        ExtraNames: null,
        Locality: null,
        Names: [
          { Type: [2, 5, 4, 6], Value: 'Peachtree' },
          { Type: [2, 5, 4, 10], Value: 'tyk' },
          { Type: [2, 5, 4, 11], Value: 'tyk' },
          { Type: [2, 5, 4, 3], Value: 'tyk.io' },
          { Type: [1, 2, 840, 113549, 1, 9, 1], Value: 'support@tyk.io' },
        ],
        Organization: ['tyk'],
        OrganizationalUnit: ['tyk'],
        PostalCode: null,
        Province: null,
        SerialNumber: '',
        StreetAddress: null,
      },
    },
  ],
}
export const OasExampleExample = {
  value: {
    components: {
      securitySchemes: {
        bearerAuth: { description: 'The API Access Credentials', scheme: 'bearer', type: 'http' },
      },
    },
    info: { description: 'This is a sample OAS.', title: 'OAS Sample', version: '1.0.0' },
    openapi: '3.0.3',
    paths: {
      '/api/sample/users': {
        get: {
          operationId: 'getUsers',
          responses: {
            '200': {
              content: {
                'application/json': {
                  schema: {
                    items: { properties: { name: { type: 'string' } }, type: 'object' },
                    type: 'array',
                  },
                },
              },
              description: 'fetched users',
            },
          },
          summary: 'Get users',
          tags: ['users'],
        },
      },
    },
    security: [{ bearerAuth: [] }],
    servers: [{ url: 'https://localhost:8080' }],
    'x-tyk-api-gateway': {
      info: { name: 'user', state: { active: true } },
      server: { listenPath: { strip: true, value: '/user-test/' } },
      upstream: { url: 'https://localhost:8080' },
    },
  },
}
export const OasExampleListExample = {
  value: [
    {
      components: {
        securitySchemes: {
          bearerAuth: { description: 'The API Access Credentials', scheme: 'bearer', type: 'http' },
        },
      },
      info: { description: 'This is a sample OAS.', title: 'OAS Sample', version: '1.0.0' },
      openapi: '3.0.3',
      paths: {
        '/api/sample/users': {
          get: {
            operationId: 'getUsers',
            responses: {
              '200': {
                content: {
                  'application/json': {
                    schema: {
                      items: { properties: { name: { type: 'string' } }, type: 'object' },
                      type: 'array',
                    },
                  },
                },
                description: 'fetched users',
              },
            },
            summary: 'Get users',
            tags: ['users'],
          },
        },
      },
      security: [{ bearerAuth: [] }],
      servers: [{ url: 'https://localhost:8080' }],
      'x-tyk-api-gateway': {
        info: { name: 'user', state: { active: true } },
        server: { listenPath: { strip: true, value: '/user-test/' } },
        upstream: { url: 'https://localhost:8080' },
      },
    },
  ],
}
export const PaginatedTokenExampleExample = {
  value: {
    Pagination: { page_num: 1, page_size: 100, page_total: 0 },
    Tokens: [
      { code: '5a7d110be6355b0c071cc339327563cb45174ae387f52f87a80d2496', expires: 1518158407 },
      { code: '5a7d110be6355b0c071cc33988884222b0cf436eba7979c6c51d6dbd', expires: 1518158594 },
      { code: '5a7d110be6355b0c071cc33990bac8b5261041c5a7d585bff291fec4', expires: 1518158638 },
      { code: '5a7d110be6355b0c071cc339a66afe75521f49388065a106ef45af54', expires: 1518159792 },
    ],
  },
}
export const PoliciesExampleExample = {
  value: [
    {
      _id: '',
      access_rights: {
        '8ddd91f3cda9453442c477b06c4e2da4': {
          allowance_scope: '',
          allowed_types: [],
          allowed_urls: [{ methods: ['GET'], url: '/users' }],
          api_id: '8ddd91f3cda9453442c477b06c4e2da4',
          api_name: 'Itachi api',
          disable_introspection: false,
          field_access_rights: [],
          limit: {
            max_query_depth: 0,
            per: 0,
            quota_max: 0,
            quota_remaining: 0,
            quota_renewal_rate: 0,
            quota_renews: 0,
            rate: 0,
            smoothing: { delay: 30, enabled: false, step: 100, threshold: 500, trigger: 0.8 },
            throttle_interval: 0,
            throttle_retry_limit: 0,
          },
          restricted_types: [],
          versions: ['Default'],
        },
      },
      active: true,
      enable_http_signature_validation: false,
      graphql_access_rights: null,
      hmac_enabled: false,
      id: '5ead7120575961000181867e',
      is_inactive: false,
      key_expires_in: 2592000,
      last_updated: '1716980105',
      max_query_depth: -1,
      meta_data: { user_type: 'mobile_user' },
      name: 'Sample policy',
      org_id: '664a14650619d40001f1f00f',
      partitions: { acl: true, complexity: false, per_api: false, quota: true, rate_limit: true },
      per: 60,
      quota_max: 10000,
      quota_renewal_rate: 3600,
      rate: 1000,
      smoothing: { delay: 30, enabled: false, step: 100, threshold: 500, trigger: 0.8 },
      tags: ['security'],
      throttle_interval: 10,
      throttle_retry_limit: 10,
    },
  ],
}
export const TokenListExampleExample = {
  value: [
    { code: '5a7d110be6355b0c071cc339327563cb45174ae387f52f87a80d2496', expires: 1518158407 },
    { code: '5a7d110be6355b0c071cc33988884222b0cf436eba7979c6c51d6dbd', expires: 1518158594 },
    { code: '5a7d110be6355b0c071cc33990bac8b5261041c5a7d585bff291fec4', expires: 1518158638 },
    { code: '5a7d110be6355b0c071cc339a66afe75521f49388065a106ef45af54', expires: 1518159792 },
  ],
}
