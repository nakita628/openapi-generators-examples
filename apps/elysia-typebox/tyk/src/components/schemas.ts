import { t } from 'elysia'

export const CertsCertificateBasicsSchema = t.Object({
  dns_names: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  has_private: t.Optional(t.Boolean()),
  id: t.Optional(t.String()),
  is_ca: t.Optional(t.Boolean()),
  issuer_cn: t.Optional(t.String()),
  not_after: t.Optional(t.Date()),
  not_before: t.Optional(t.Date()),
  subject_cn: t.Optional(t.String()),
})

export const APIAllCertificateBasicsSchema = t.Object({
  certs: t.Optional(t.Union([t.Array(CertsCertificateBasicsSchema), t.Null()])),
})

export const APIAllCertificatesSchema = t.Object({
  certs: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
})

export const APICertificateStatusMessageSchema = t.Object({
  id: t.Optional(
    t.String({
      example:
        '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
    }),
  ),
  message: t.Optional(t.String({ example: 'Certificate added' })),
  status: t.Optional(t.String({ example: 'ok' })),
})

export const CORSConfigSchema = t.Object({
  allow_credentials: t.Optional(t.Boolean({ example: false })),
  allowed_headers: t.Optional(
    t.Union([
      t.Array(t.String(), { example: ['Origin', 'Accept', 'Content-Type', 'Authorization'] }),
      t.Null(),
    ]),
  ),
  allowed_methods: t.Optional(
    t.Union([t.Array(t.String(), { example: ['GET', 'HEAD', 'POST'] }), t.Null()]),
  ),
  allowed_origins: t.Optional(
    t.Union([t.Array(t.String(), { example: ['https://*.foo.com'] }), t.Null()]),
  ),
  debug: t.Optional(t.Boolean({ example: true })),
  enable: t.Optional(t.Boolean({ example: false })),
  exposed_headers: t.Optional(
    t.Union([t.Array(t.String(), { example: ['Accept', 'Content-Type'] }), t.Null()]),
  ),
  max_age: t.Optional(t.Integer({ maximum: 9007199254740991, example: 24 })),
  options_passthrough: t.Optional(t.Boolean({ example: false })),
})

export const AnalyticsPluginConfigSchema = t.Object({
  enable: t.Optional(t.Boolean()),
  func_name: t.Optional(t.String()),
  plugin_path: t.Optional(t.String()),
})

export const SignatureConfigSchema = t.Object({
  algorithm: t.Optional(t.String()),
  allowed_clock_skew: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  error_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  error_message: t.Optional(t.String()),
  header: t.Optional(t.String()),
  param_name: t.Optional(t.String()),
  secret: t.Optional(t.String()),
  use_param: t.Optional(t.Boolean()),
})

export const AuthConfigSchema = t.Object({
  auth_header_name: t.Optional(t.String({ example: 'Authorization' })),
  cookie_name: t.Optional(t.String()),
  disable_header: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  param_name: t.Optional(t.String()),
  signature: t.Optional(SignatureConfigSchema),
  use_certificate: t.Optional(t.Boolean()),
  use_cookie: t.Optional(t.Boolean()),
  use_param: t.Optional(t.Boolean()),
  validate_signature: t.Optional(t.Boolean()),
})

export const AuthProviderMetaSchema = t.Object({
  meta: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  name: t.Optional(t.String()),
  storage_engine: t.Optional(t.String()),
})

export const CacheOptionsSchema = t.Object({
  cache_all_safe_requests: t.Optional(t.Boolean({ example: false })),
  cache_by_headers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  cache_control_ttl_header: t.Optional(t.String()),
  cache_response_codes: t.Optional(
    t.Union([t.Array(t.Integer({ maximum: 9007199254740991 })), t.Null()]),
  ),
  cache_timeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 60 })),
  enable_cache: t.Optional(t.Boolean({ example: true })),
  enable_upstream_cache_control: t.Optional(t.Boolean({ example: false })),
})

export const MiddlewareDefinitionSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'PreMiddlewareFunction' })),
  path: t.Optional(t.String()),
  raw_body_only: t.Optional(t.Boolean({ example: false })),
  require_session: t.Optional(t.Boolean({ example: false })),
})

export const MiddlewareIdExtractorSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  extract_from: t.Optional(t.String()),
  extract_with: t.Optional(t.String()),
  extractor_config: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
})

export const MiddlewareSectionSchema = t.Object({
  auth_check: t.Optional(MiddlewareDefinitionSchema),
  driver: t.Optional(t.String()),
  id_extractor: t.Optional(MiddlewareIdExtractorSchema),
  post: t.Optional(t.Union([t.Array(MiddlewareDefinitionSchema), t.Null()])),
  post_key_auth: t.Optional(t.Union([t.Array(MiddlewareDefinitionSchema), t.Null()])),
  pre: t.Optional(t.Union([t.Array(MiddlewareDefinitionSchema), t.Null()])),
  response: t.Optional(t.Union([t.Array(MiddlewareDefinitionSchema), t.Null()])),
})

export const VersionDefinitionSchema = t.Object({
  default: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  fallback_to_default: t.Optional(t.Boolean()),
  key: t.Optional(t.String({ example: 'x-api-version' })),
  location: t.Optional(t.String({ example: 'header' })),
  name: t.Optional(t.String()),
  strip_path: t.Optional(t.Boolean()),
  strip_versioning_data: t.Optional(t.Boolean()),
  url_versioning_pattern: t.Optional(t.String()),
  versions: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
})

export const EventHandlerTriggerConfigSchema = t.Object({
  handler_meta: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  handler_name: t.Optional(t.String()),
})

export const EventHandlerMetaConfigSchema = t.Object({
  events: t.Optional(
    t.Union([t.Record(t.String(), t.Array(EventHandlerTriggerConfigSchema)), t.Null()]),
  ),
})

export const IntrospectionCacheSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  timeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const IntrospectionSchema = t.Object({
  cache: t.Optional(IntrospectionCacheSchema),
  client_id: t.Optional(t.String()),
  client_secret: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  identity_base_field: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const JWTValidationSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  expires_at_validation_skew: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  identity_base_field: t.Optional(t.String()),
  issued_at_validation_skew: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  not_before_validation_skew: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  signing_method: t.Optional(t.String()),
  source: t.Optional(t.String()),
})

export const ProviderSchema = t.Object({
  introspection: t.Optional(IntrospectionSchema),
  jwt: t.Optional(JWTValidationSchema),
})

export const ExternalOAuthSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  providers: t.Optional(t.Union([t.Array(ProviderSchema), t.Null()])),
})

export const GlobalRateLimitSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  per: t.Optional(t.Number()),
  rate: t.Optional(t.Number()),
})

export const GraphQLTypeFieldsSchema = t.Object({
  fields: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  type: t.Optional(t.String()),
})

export const GraphQLEngineDataSourceSchema = t.Object({
  config: t.Optional(t.Unknown()),
  internal: t.Optional(t.Boolean()),
  kind: t.Optional(t.String()),
  name: t.Optional(t.String()),
  root_fields: t.Optional(t.Union([t.Array(GraphQLTypeFieldsSchema), t.Null()])),
})

export const GraphQLFieldConfigSchema = t.Object({
  disable_default_mapping: t.Optional(t.Boolean()),
  field_name: t.Optional(t.String()),
  path: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  type_name: t.Optional(t.String()),
})

export const UDGGlobalHeaderSchema = t.Object({
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const GraphQLEngineConfigSchema = t.Object({
  data_sources: t.Optional(t.Union([t.Array(GraphQLEngineDataSourceSchema), t.Null()])),
  field_configs: t.Optional(t.Union([t.Array(GraphQLFieldConfigSchema), t.Null()])),
  global_headers: t.Optional(t.Union([t.Array(UDGGlobalHeaderSchema), t.Null()])),
})

export const GraphQLIntrospectionConfigSchema = t.Object({ disabled: t.Optional(t.Boolean()) })

export const GraphQLPlaygroundSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  path: t.Optional(t.String()),
})

export const GraphQLProxyFeaturesConfigSchema = t.Object({
  use_immutable_headers: t.Optional(t.Boolean()),
})

export const RequestHeadersRewriteConfigSchema = t.Object({
  remove: t.Optional(t.Boolean()),
  value: t.Optional(t.String()),
})

export const GraphQLResponseExtensionsSchema = t.Object({
  on_error_forwarding: t.Optional(t.Boolean()),
})

export const GraphQLProxyConfigSchema = t.Object({
  auth_headers: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  features: t.Optional(GraphQLProxyFeaturesConfigSchema),
  request_headers: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  request_headers_rewrite: t.Optional(
    t.Union([t.Record(t.String(), RequestHeadersRewriteConfigSchema), t.Null()]),
  ),
  subscription_type: t.Optional(t.String()),
  use_response_extensions: t.Optional(GraphQLResponseExtensionsSchema),
})

export const GraphQLSubgraphConfigSchema = t.Object({ sdl: t.Optional(t.String()) })

export const GraphQLSubgraphEntitySchema = t.Object({
  api_id: t.Optional(t.String()),
  headers: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  name: t.Optional(t.String()),
  sdl: t.Optional(t.String()),
  subscription_type: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const GraphQLSupergraphConfigSchema = t.Object({
  disable_query_batching: t.Optional(t.Boolean()),
  global_headers: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  merged_sdl: t.Optional(t.String()),
  subgraphs: t.Optional(t.Union([t.Array(GraphQLSubgraphEntitySchema), t.Null()])),
  updated_at: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const DatasourceSourceConfigSchema = t.Object({
  data_source_config: t.Optional(t.Unknown()),
  kind: t.Optional(t.String()),
})

export const DatasourceMappingConfigurationSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  path: t.Optional(t.String()),
})

export const DatasourceTypeFieldConfigurationSchema = t.Object({
  data_source: t.Optional(DatasourceSourceConfigSchema),
  field_name: t.Optional(t.String()),
  mapping: t.Optional(DatasourceMappingConfigurationSchema),
  type_name: t.Optional(t.String()),
})

export const GraphQLConfigSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  engine: t.Optional(GraphQLEngineConfigSchema),
  execution_mode: t.Optional(
    t.UnionEnum(['proxyOnly', 'executionEngine', 'subgraph', 'supergraph', ''], {
      default: undefined,
    }),
  ),
  introspection: t.Optional(GraphQLIntrospectionConfigSchema),
  last_schema_update: t.Optional(t.Union([t.Date(), t.Null()])),
  playground: t.Optional(GraphQLPlaygroundSchema),
  proxy: t.Optional(GraphQLProxyConfigSchema),
  schema: t.Optional(t.String()),
  subgraph: t.Optional(GraphQLSubgraphConfigSchema),
  supergraph: t.Optional(GraphQLSupergraphConfigSchema),
  type_field_configurations: t.Optional(
    t.Union([t.Array(DatasourceTypeFieldConfigurationSchema), t.Null()]),
  ),
  version: t.Optional(t.UnionEnum(['1', '2', ''], { default: undefined })),
})

export const NotificationsManagerSchema = t.Object({
  oauth_on_keychange_url: t.Optional(t.String()),
  shared_secret: t.Optional(t.String()),
})

export const OIDProviderConfigSchema = t.Object({
  client_ids: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  issuer: t.Optional(t.String()),
})

export const OpenIDOptionsSchema = t.Object({
  providers: t.Optional(t.Union([t.Array(OIDProviderConfigSchema), t.Null()])),
  segregate_by_client: t.Optional(t.Boolean()),
})

export const ServiceDiscoveryConfigurationSchema = t.Object({
  cache_disabled: t.Optional(t.Boolean()),
  cache_timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  data_path: t.Optional(t.String()),
  endpoint_returns_list: t.Optional(t.Boolean()),
  parent_data_path: t.Optional(t.String()),
  port_data_path: t.Optional(t.String()),
  query_endpoint: t.Optional(t.String()),
  target_path: t.Optional(t.String()),
  use_discovery_service: t.Optional(t.Boolean()),
  use_nested_query: t.Optional(t.Boolean()),
  use_target_list: t.Optional(t.Boolean()),
})

export const ProxyConfigSchema = t.Object({
  check_host_against_uptime_tests: t.Optional(t.Boolean()),
  disable_strip_slash: t.Optional(t.Boolean()),
  enable_load_balancing: t.Optional(t.Boolean()),
  listen_path: t.Optional(t.String({ example: '/relative-path-examples/' })),
  preserve_host_header: t.Optional(t.Boolean()),
  service_discovery: t.Optional(ServiceDiscoveryConfigurationSchema),
  strip_listen_path: t.Optional(t.Boolean({ example: true })),
  target_list: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  target_url: t.Optional(t.String({ example: 'https://httpbin.org/' })),
  transport: t.Optional(
    t.Object({
      proxy_url: t.Optional(t.String()),
      ssl_ciphers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      ssl_force_common_name_check: t.Optional(t.Boolean()),
      ssl_insecure_skip_verify: t.Optional(t.Boolean()),
      ssl_max_version: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
      ssl_min_version: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    }),
  ),
})

export const RequestSigningMetaSchema = t.Object({
  algorithm: t.Optional(t.String()),
  certificate_id: t.Optional(t.String()),
  header_list: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  is_enabled: t.Optional(t.Boolean()),
  key_id: t.Optional(t.String()),
  secret: t.Optional(t.String()),
  signature_header: t.Optional(t.String()),
})

export const ResponseProcessorSchema = t.Object({
  name: t.Optional(t.String()),
  options: t.Optional(t.Unknown()),
})

export const ScopeClaimSchema = t.Object({
  scope_claim_name: t.Optional(t.String()),
  scope_to_policy: t.Optional(t.Record(t.String(), t.String())),
})

export const ScopesSchema = t.Object({
  jwt: t.Optional(ScopeClaimSchema),
  oidc: t.Optional(ScopeClaimSchema),
})

export const SessionProviderMetaSchema = t.Object({
  meta: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  name: t.Optional(t.String()),
  storage_engine: t.Optional(t.String()),
})

export const CheckCommandSchema = t.Object({
  message: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const HostCheckObjectSchema = t.Object({
  body: t.Optional(t.String()),
  commands: t.Optional(t.Union([t.Array(CheckCommandSchema), t.Null()])),
  enable_proxy_protocol: t.Optional(t.Boolean()),
  headers: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  method: t.Optional(t.String()),
  protocol: t.Optional(t.String()),
  timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  url: t.Optional(t.String()),
})

export const UptimeTestsConfigSchema = t.Object({
  expire_utime_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  recheck_wait: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  service_discovery: t.Optional(ServiceDiscoveryConfigurationSchema),
})

export const UptimeTestsSchema = t.Object({
  check_list: t.Optional(t.Union([t.Array(HostCheckObjectSchema), t.Null()])),
  config: t.Optional(UptimeTestsConfigSchema),
})

export const CacheMetaSchema = t.Object({
  cache_key_regex: t.Optional(t.String()),
  cache_response_codes: t.Optional(
    t.Union([t.Array(t.Integer({ maximum: 9007199254740991 })), t.Null()]),
  ),
  disabled: t.Optional(t.Boolean()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
  timeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const EndpointMethodMetaSchema = t.Object({
  action: t.Optional(t.UnionEnum(['no_action', 'reply'], { default: undefined })),
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  data: t.Optional(t.String()),
  headers: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
})

export const EndPointMetaSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  ignore_case: t.Optional(t.Boolean()),
  method: t.Optional(t.String()),
  method_actions: t.Optional(t.Record(t.String(), EndpointMethodMetaSchema)),
  path: t.Optional(t.String()),
})

export const CircuitBreakerMetaSchema = t.Object({
  disable_half_open_state: t.Optional(t.Boolean()),
  disabled: t.Optional(t.Boolean()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
  return_to_service_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  samples: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  threshold_percent: t.Optional(t.Number()),
})

export const TrackEndpointMetaSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
})

export const GoPluginMetaSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  func_name: t.Optional(t.String()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
  plugin_path: t.Optional(t.String()),
})

export const HardTimeoutMetaSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
  timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const InternalMetaSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
})

export const MethodTransformMetaSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
  to_method: t.Optional(t.String()),
})

export const MockResponseMetaSchema = t.Object({
  body: t.Optional(t.String()),
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  disabled: t.Optional(t.Boolean()),
  headers: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  ignore_case: t.Optional(t.Boolean()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
})

export const PersistGraphQLMetaSchema = t.Object({
  method: t.Optional(t.String()),
  operation: t.Optional(t.String()),
  path: t.Optional(t.String()),
  variables: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
})

export const RateLimitMetaSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
  per: t.Optional(t.Number()),
  rate: t.Optional(t.Number()),
})

export const RequestSizeMetaSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
  size_limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const TemplateDataSchema = t.Object({
  enable_session: t.Optional(t.Boolean()),
  input_type: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  template_mode: t.Optional(t.UnionEnum(['blob', 'file'], { default: undefined })),
  template_source: t.Optional(t.String()),
})

export const TemplateMetaSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
  template_data: t.Optional(TemplateDataSchema),
})

export const HeaderInjectionMetaSchema = t.Object({
  act_on: t.Optional(t.Boolean()),
  add_headers: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  delete_headers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  disabled: t.Optional(t.Boolean()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
})

export const TransformJQMetaSchema = t.Object({
  filter: t.Optional(t.String()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
})

export const StringRegexMapSchema = t.Object({
  match_rx: t.Optional(t.String()),
  reverse: t.Optional(t.Boolean()),
})

export const RoutingTriggerOptionsSchema = t.Object({
  header_matches: t.Optional(t.Union([t.Record(t.String(), StringRegexMapSchema), t.Null()])),
  path_part_matches: t.Optional(t.Union([t.Record(t.String(), StringRegexMapSchema), t.Null()])),
  payload_matches: t.Optional(StringRegexMapSchema),
  query_val_matches: t.Optional(t.Union([t.Record(t.String(), StringRegexMapSchema), t.Null()])),
  request_context_matches: t.Optional(
    t.Union([t.Record(t.String(), StringRegexMapSchema), t.Null()]),
  ),
  session_meta_matches: t.Optional(t.Union([t.Record(t.String(), StringRegexMapSchema), t.Null()])),
})

export const RoutingTriggerSchema = t.Object({
  on: t.Optional(t.UnionEnum(['all', 'any'], { default: undefined })),
  options: t.Optional(RoutingTriggerOptionsSchema),
  rewrite_to: t.Optional(t.String()),
})

export const URLRewriteMetaSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  match_pattern: t.Optional(t.String()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
  rewrite_to: t.Optional(t.String()),
  triggers: t.Optional(t.Union([t.Array(RoutingTriggerSchema), t.Null()])),
})

export const ValidatePathMetaSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  error_response_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
  schema: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  schema_b64: t.Optional(t.String()),
})

export const ValidateRequestMetaSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  error_response_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
})

export const VirtualMetaSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  function_source_type: t.Optional(t.UnionEnum(['blob', 'file'], { default: undefined })),
  function_source_uri: t.Optional(t.String()),
  method: t.Optional(t.String()),
  path: t.Optional(t.String()),
  proxy_on_error: t.Optional(t.Boolean()),
  response_function_name: t.Optional(t.String()),
  use_session: t.Optional(t.Boolean()),
})

export const ExtendedPathsSetSchema = t.Object({
  advance_cache_config: t.Optional(t.Array(CacheMetaSchema)),
  black_list: t.Optional(t.Array(EndPointMetaSchema)),
  cache: t.Optional(t.Array(t.String())),
  circuit_breakers: t.Optional(t.Array(CircuitBreakerMetaSchema)),
  do_not_track_endpoints: t.Optional(t.Array(TrackEndpointMetaSchema)),
  go_plugin: t.Optional(t.Array(GoPluginMetaSchema)),
  hard_timeouts: t.Optional(t.Array(HardTimeoutMetaSchema)),
  ignored: t.Optional(t.Array(EndPointMetaSchema)),
  internal: t.Optional(t.Array(InternalMetaSchema)),
  method_transforms: t.Optional(t.Array(MethodTransformMetaSchema)),
  mock_response: t.Optional(t.Array(MockResponseMetaSchema)),
  persist_graphql: t.Optional(t.Union([t.Array(PersistGraphQLMetaSchema), t.Null()])),
  rate_limit: t.Optional(t.Union([t.Array(RateLimitMetaSchema), t.Null()])),
  size_limits: t.Optional(t.Array(RequestSizeMetaSchema)),
  track_endpoints: t.Optional(t.Array(TrackEndpointMetaSchema)),
  transform: t.Optional(t.Array(TemplateMetaSchema)),
  transform_headers: t.Optional(t.Array(HeaderInjectionMetaSchema)),
  transform_jq: t.Optional(t.Array(TransformJQMetaSchema)),
  transform_jq_response: t.Optional(t.Array(TransformJQMetaSchema)),
  transform_response: t.Optional(t.Array(TemplateMetaSchema)),
  transform_response_headers: t.Optional(t.Array(HeaderInjectionMetaSchema)),
  url_rewrites: t.Optional(t.Array(URLRewriteMetaSchema)),
  validate_json: t.Optional(t.Array(ValidatePathMetaSchema)),
  validate_request: t.Optional(t.Array(ValidateRequestMetaSchema)),
  virtual: t.Optional(t.Array(VirtualMetaSchema)),
  white_list: t.Optional(t.Array(EndPointMetaSchema)),
})

export const VersionInfoSchema = t.Object({
  expires: t.Optional(t.String()),
  extended_paths: t.Optional(ExtendedPathsSetSchema),
  global_headers: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  global_headers_disabled: t.Optional(t.Boolean()),
  global_headers_remove: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  global_response_headers: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  global_response_headers_disabled: t.Optional(t.Boolean()),
  global_response_headers_remove: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  global_size_limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ignore_endpoint_case: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  override_target: t.Optional(t.String()),
  paths: t.Optional(
    t.Object({
      black_list: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      ignored: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      white_list: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    }),
  ),
  use_extended_paths: t.Optional(t.Boolean({ example: true })),
})

export const VersionDataSchema = t.Object({
  default_version: t.Optional(t.String()),
  not_versioned: t.Optional(t.Boolean()),
  versions: t.Optional(t.Union([t.Record(t.String(), VersionInfoSchema), t.Null()])),
})

export const ErrorMatcherSchema = t.Object({
  body_field: t.Optional(t.String()),
  body_value: t.Optional(t.String()),
  flag: t.Optional(t.String()),
  message_pattern: t.Optional(t.String()),
})

export const ErrorResponseSchema = t.Object({
  body: t.Optional(t.String()),
  headers: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  message: t.Optional(t.String()),
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  template: t.Optional(t.String()),
})

export const ErrorOverrideSchema = t.Object({
  match: t.Optional(ErrorMatcherSchema),
  response: t.Optional(ErrorResponseSchema),
})

export const APIDefinitionSchema = t.Object({
  CORS: t.Optional(CORSConfigSchema),
  active: t.Optional(t.Boolean()),
  allowed_ips: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  analytics_plugin: t.Optional(AnalyticsPluginConfigSchema),
  api_id: t.Optional(t.String()),
  auth: t.Optional(AuthConfigSchema),
  auth_configs: t.Optional(t.Union([t.Record(t.String(), AuthConfigSchema), t.Null()])),
  auth_provider: t.Optional(AuthProviderMetaSchema),
  base_identity_provided_by: t.Optional(t.String()),
  basic_auth: t.Optional(
    t.Object({
      body_password_regexp: t.Optional(t.String()),
      body_user_regexp: t.Optional(t.String()),
      cache_ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      disable_caching: t.Optional(t.Boolean()),
      extract_from_body: t.Optional(t.Boolean()),
    }),
  ),
  blacklisted_ips: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  cache_options: t.Optional(CacheOptionsSchema),
  certificate_pinning_disabled: t.Optional(t.Boolean()),
  certificates: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  client_certificates: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  config_data: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  config_data_disabled: t.Optional(t.Boolean()),
  custom_middleware: t.Optional(MiddlewareSectionSchema),
  custom_middleware_bundle: t.Optional(t.String()),
  custom_middleware_bundle_disabled: t.Optional(t.Boolean()),
  custom_plugin_auth_enabled: t.Optional(t.Boolean()),
  definition: t.Optional(VersionDefinitionSchema),
  detailed_tracing: t.Optional(t.Boolean()),
  disable_quota: t.Optional(t.Boolean()),
  disable_rate_limit: t.Optional(t.Boolean()),
  do_not_track: t.Optional(t.Boolean()),
  domain: t.Optional(t.String()),
  domain_disabled: t.Optional(t.Boolean()),
  dont_set_quota_on_create: t.Optional(t.Boolean()),
  enable_batch_request_support: t.Optional(t.Boolean()),
  enable_context_vars: t.Optional(t.Boolean()),
  enable_coprocess_auth: t.Optional(t.Boolean()),
  enable_detailed_recording: t.Optional(t.Boolean()),
  enable_ip_blacklisting: t.Optional(t.Boolean()),
  enable_ip_whitelisting: t.Optional(t.Boolean()),
  enable_jwt: t.Optional(t.Boolean()),
  enable_proxy_protocol: t.Optional(t.Boolean()),
  enable_signature_checking: t.Optional(t.Boolean()),
  event_handlers: t.Optional(EventHandlerMetaConfigSchema),
  expiration: t.Optional(t.String()),
  expire_analytics_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  external_oauth: t.Optional(ExternalOAuthSchema),
  global_rate_limit: t.Optional(GlobalRateLimitSchema),
  graphql: t.Optional(GraphQLConfigSchema),
  hmac_allowed_algorithms: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  hmac_allowed_clock_skew: t.Optional(t.Number()),
  id: t.Optional(t.String()),
  idp_client_id_mapping_disabled: t.Optional(t.Boolean()),
  internal: t.Optional(t.Boolean()),
  is_oas: t.Optional(t.Boolean()),
  jwt_client_base_field: t.Optional(t.String()),
  jwt_default_policies: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  jwt_expires_at_validation_skew: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  jwt_identity_base_field: t.Optional(t.String()),
  jwt_issued_at_validation_skew: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  jwt_not_before_validation_skew: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  jwt_policy_field_name: t.Optional(t.String()),
  jwt_scope_claim_name: t.Optional(t.String()),
  jwt_scope_to_policy_mapping: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  jwt_signing_method: t.Optional(t.String()),
  jwt_skip_kid: t.Optional(t.Boolean()),
  jwt_source: t.Optional(t.String()),
  listen_port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  notifications: t.Optional(NotificationsManagerSchema),
  oauth_meta: t.Optional(
    t.Object({
      allowed_access_types: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      allowed_authorize_types: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      auth_login_redirect: t.Optional(t.String()),
    }),
  ),
  openid_options: t.Optional(OpenIDOptionsSchema),
  org_id: t.Optional(t.String()),
  pinned_public_keys: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  protocol: t.Optional(t.String()),
  proxy: t.Optional(ProxyConfigSchema),
  request_signing: t.Optional(RequestSigningMetaSchema),
  response_processors: t.Optional(t.Union([t.Array(ResponseProcessorSchema), t.Null()])),
  scopes: t.Optional(ScopesSchema),
  session_lifetime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  session_lifetime_respects_key_expiration: t.Optional(t.Boolean()),
  session_provider: t.Optional(SessionProviderMetaSchema),
  slug: t.Optional(t.String()),
  strip_auth_data: t.Optional(t.Boolean()),
  tag_headers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  tags: t.Optional(t.Union([t.Array(t.String(), { example: ['Default', 'v1'] }), t.Null()])),
  tags_disabled: t.Optional(t.Boolean()),
  upstream_certificates: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  upstream_certificates_disabled: t.Optional(t.Boolean()),
  uptime_tests: t.Optional(UptimeTestsSchema),
  use_basic_auth: t.Optional(t.Boolean()),
  use_go_plugin_auth: t.Optional(t.Boolean()),
  use_keyless: t.Optional(t.Boolean()),
  use_mutual_tls_auth: t.Optional(t.Boolean()),
  use_oauth2: t.Optional(t.Boolean()),
  use_openid: t.Optional(t.Boolean()),
  use_standard_auth: t.Optional(t.Boolean()),
  version_data: t.Optional(VersionDataSchema),
  error_overrides: t.Optional(
    t.Union([t.Record(t.String(), t.Array(ErrorOverrideSchema)), t.Null()]),
  ),
  error_overrides_disabled: t.Optional(t.Boolean()),
})

export const RateLimitSmoothingSchema = t.Union([
  t.Object({
    delay: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enabled: t.Optional(t.Boolean()),
    step: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    threshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    trigger: t.Optional(t.Number()),
  }),
  t.Null(),
])

export const APILimitSchema = t.Object({
  max_query_depth: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  per: t.Optional(t.Number()),
  quota_max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  quota_remaining: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  quota_renewal_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  quota_renews: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rate: t.Optional(t.Number()),
  smoothing: t.Optional(RateLimitSmoothingSchema),
  throttle_interval: t.Optional(t.Number()),
  throttle_retry_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const GraphqlTypeSchema = t.Object({
  fields: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  name: t.Optional(t.String()),
})

export const BodyFieldMatchSchema = t.Object(
  {
    match_rx: t.Optional(
      t.String({
        description:
          "The regular expression the field's values are matched against. Empty places no constraint on the value.",
      }),
    ),
    path: t.Optional(
      t.String({ description: 'The field\'s path in gjson syntax, e.g. "customer.id".' }),
    ),
    reverse: t.Optional(
      t.Boolean({
        description: 'Inverts the rule. With an empty match_rx, the field must be absent.',
      }),
    ),
  },
  { description: 'A rule applied to one field of a JSON request body.' },
)

export const AccessConditionOptionsSchema = t.Object(
  {
    body_field_matches: t.Optional(
      t.Union([
        t.Array(BodyFieldMatchSchema, {
          example: [{ match_rx: '^[0-9]+$', path: 'customer.id' }],
          description:
            'Matches on fields of a JSON request body. Each names its field by path in gjson syntax, e.g. "customer.id", and one path can carry several rules. Paths are case sensitive. A body that is not valid JSON, or that repeats a key within an object (in any case), fails the match. Every element of an array field has to match; a path through an array such as "items.#.sku" skips elements that do not have the field.',
        }),
        t.Null(),
      ]),
    ),
    header_matches: t.Optional(
      t.Union([
        t.Record(t.String(), StringRegexMapSchema, {
          description: 'Matches on request headers, keyed by header name.',
        }),
        t.Null(),
      ]),
    ),
    path_part_matches: t.Optional(
      t.Union([
        t.Record(t.String(), StringRegexMapSchema, {
          description: 'Matches on segments of the request path, keyed by rule name.',
        }),
        t.Null(),
      ]),
    ),
    payload_matches: t.Optional(StringRegexMapSchema),
    query_val_matches: t.Optional(
      t.Union([
        t.Record(t.String(), StringRegexMapSchema, {
          example: { persnbr: { match_rx: '', reverse: true } },
          description: 'Matches on query string parameters, keyed by parameter name.',
        }),
        t.Null(),
      ]),
    ),
    request_context_matches: t.Optional(
      t.Union([
        t.Record(t.String(), StringRegexMapSchema, {
          description: 'Matches on values set on the request by earlier middleware, keyed by name.',
        }),
        t.Null(),
      ]),
    ),
    session_meta_matches: t.Optional(
      t.Union([
        t.Record(t.String(), StringRegexMapSchema, {
          description: "Matches on the session's metadata, keyed by metadata key.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The matches an access condition evaluates. A match with an empty match_rx and reverse set to true requires the name to be absent.',
  },
)

export const AccessConditionSchema = t.Object(
  {
    on: t.Optional(
      t.UnionEnum(['all', 'any', ''], {
        description:
          'How the options combine. "all" requires every configured option to match, "any" requires just one. Empty means "all".',
        default: undefined,
      }),
    ),
    options: t.Optional(AccessConditionOptionsSchema),
  },
  {
    description:
      'An additional constraint that a request has to satisfy before the enclosing access spec grants access.',
  },
)

export const AccessSpecSchema = t.Object({
  conditions: t.Optional(
    t.Union([
      t.Array(AccessConditionSchema, {
        description:
          'Further restrict the matched URL. Every condition has to be satisfied for access to be granted.',
      }),
      t.Null(),
    ]),
  ),
  methods: t.Optional(
    t.Union([t.Array(t.String(), { example: ['GET', 'POST', 'DELETE', 'PUT'] }), t.Null()]),
  ),
  url: t.Optional(t.String({ example: 'anything/rate-limit-1-per-5' })),
})

export const RateLimitType2Schema = t.Object({
  per: t.Optional(t.Number()),
  rate: t.Optional(t.Number()),
  smoothing: t.Optional(RateLimitSmoothingSchema),
})

export const EndpointMethodSchema = t.Object({
  limit: t.Optional(RateLimitType2Schema),
  name: t.Optional(t.String()),
})

export const EndpointMethodsSchema = t.Array(EndpointMethodSchema)

export const EndpointSchema = t.Object({
  methods: t.Optional(EndpointMethodsSchema),
  path: t.Optional(t.String()),
})

export const EndpointsSchema = t.Array(EndpointSchema)

export const FieldLimitsSchema = t.Object({
  max_query_depth: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const FieldAccessDefinitionSchema = t.Object({
  field_name: t.Optional(t.String()),
  limits: t.Optional(FieldLimitsSchema),
  type_name: t.Optional(t.String()),
})

export const AccessDefinitionSchema = t.Object({
  allowance_scope: t.Optional(t.String({ example: 'd371b83b249845a2497ab9a947fd6210' })),
  allowed_types: t.Optional(t.Union([t.Array(GraphqlTypeSchema), t.Null()])),
  allowed_urls: t.Optional(t.Union([t.Array(AccessSpecSchema), t.Null()])),
  api_id: t.Optional(t.String({ example: 'd1dfc6a927a046c54c0ed470f19757cc' })),
  api_name: t.Optional(t.String({ example: 'Rate Limit Proxy API' })),
  disable_introspection: t.Optional(t.Boolean({ example: false })),
  endpoints: t.Optional(EndpointsSchema),
  field_access_rights: t.Optional(t.Union([t.Array(FieldAccessDefinitionSchema), t.Null()])),
  limit: t.Optional(APILimitSchema),
  restricted_types: t.Optional(t.Union([t.Array(GraphqlTypeSchema), t.Null()])),
  versions: t.Optional(t.Union([t.Array(t.String(), { example: ['Default', 'v2'] }), t.Null()])),
})

export const AllowanceSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  ignoreCase: t.Optional(t.Boolean()),
})

export const ApiAllKeysSchema = t.Object({
  keys: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
})

export const ApiModifyKeySuccessSchema = t.Object({
  action: t.Optional(t.String({ example: 'modified' })),
  key: t.Optional(t.String({ example: 'b13d928b9972bd18' })),
  key_hash: t.Optional(t.String()),
  status: t.Optional(t.String({ example: 'ok' })),
})

export const ApiStatusMessageSchema = t.Object({
  message: t.Optional(t.String()),
  status: t.Optional(t.String()),
})

export const AuthSourceSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
})

export const AuthSourcesSchema = t.Object({
  cookie: t.Optional(AuthSourceSchema),
  header: t.Optional(AuthSourceSchema),
  query: t.Optional(AuthSourceSchema),
})

export const IDExtractorConfigSchema = t.Object({
  formParamName: t.Optional(t.String()),
  headerName: t.Optional(t.String()),
  regexp: t.Optional(t.String()),
  regexpMatchIndex: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  xPathExp: t.Optional(t.String()),
})

export const IDExtractorSchema = t.Object({
  config: t.Optional(IDExtractorConfigSchema),
  enabled: t.Optional(t.Boolean()),
  source: t.Optional(t.String()),
  with: t.Optional(t.String()),
})

export const AuthenticationPluginSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  functionName: t.Optional(t.String()),
  idExtractor: t.Optional(IDExtractorSchema),
  path: t.Optional(t.String()),
  rawBodyOnly: t.Optional(t.Boolean()),
})

export const CustomPluginAuthenticationSchema = t.Object({
  AuthSources: t.Optional(AuthSourcesSchema),
  config: t.Optional(AuthenticationPluginSchema),
  enabled: t.Optional(t.Boolean()),
})

export const HMACSchema = t.Object({
  AuthSources: t.Optional(AuthSourcesSchema),
  allowedAlgorithms: t.Optional(t.Array(t.String())),
  allowedClockSkew: t.Optional(t.Number()),
  enabled: t.Optional(t.Boolean()),
})

export const ClientToPolicySchema = t.Object({
  clientId: t.Optional(t.String()),
  policyId: t.Optional(t.String()),
})

export const ProviderType2Schema = t.Object({
  clientToPolicyMapping: t.Optional(t.Array(ClientToPolicySchema)),
  issuer: t.Optional(t.String()),
})

export const ScopeToPolicySchema = t.Object({
  policyId: t.Optional(t.String()),
  scope: t.Optional(t.String()),
})

export const ScopesType2Schema = t.Object({
  claimName: t.Optional(t.String()),
  scopeToPolicyMapping: t.Optional(t.Array(ScopeToPolicySchema)),
})

export const OIDCSchema = t.Object({
  AuthSources: t.Optional(AuthSourcesSchema),
  enabled: t.Optional(t.Boolean()),
  providers: t.Optional(t.Array(ProviderType2Schema)),
  scopes: t.Optional(ScopesType2Schema),
  segregateByClientId: t.Optional(t.Boolean()),
})

export const SecuritySchemesSchema = t.Record(t.String(), t.Unknown())

export const AuthenticationSchema = t.Object({
  baseIdentityProvider: t.Optional(t.String()),
  custom: t.Optional(CustomPluginAuthenticationSchema),
  enabled: t.Optional(t.Boolean()),
  hmac: t.Optional(HMACSchema),
  oidc: t.Optional(OIDCSchema),
  securitySchemes: t.Optional(SecuritySchemesSchema),
  stripAuthorizationData: t.Optional(t.Boolean()),
})

export const BasicAuthDataSchema = t.Object({
  hash_type: t.Optional(t.String()),
  password: t.Optional(t.String()),
})

export const HttpHeaderSchema = t.Record(t.String(), t.Array(t.String()))

export const BatchReplyUnitSchema = t.Object({
  body: t.Optional(t.String()),
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  headers: t.Optional(HttpHeaderSchema),
  relative_url: t.Optional(t.String()),
})

export const RequestDefinitionSchema = t.Object({
  body: t.Optional(t.String()),
  headers: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  method: t.Optional(t.String()),
  relative_url: t.Optional(t.String()),
})

export const BatchRequestStructureSchema = t.Object({
  requests: t.Optional(t.Union([t.Array(RequestDefinitionSchema), t.Null()])),
  suppress_parallel_execution: t.Optional(t.Boolean()),
})

export const BooleanQueryParamSchema = t.Boolean({ example: true })

export const CORSSchema = t.Object({
  allowCredentials: t.Optional(t.Boolean()),
  allowedHeaders: t.Optional(t.Array(t.String())),
  allowedMethods: t.Optional(t.Array(t.String())),
  allowedOrigins: t.Optional(t.Array(t.String())),
  debug: t.Optional(t.Boolean()),
  enabled: t.Optional(t.Boolean()),
  exposedHeaders: t.Optional(t.Array(t.String())),
  maxAge: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  optionsPassthrough: t.Optional(t.Boolean()),
})

export const CacheSchema = t.Object({
  cacheAllSafeRequests: t.Optional(t.Boolean()),
  cacheByHeaders: t.Optional(t.Array(t.String())),
  cacheResponseCodes: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  controlTTLHeaderName: t.Optional(t.String()),
  enableUpstreamCacheControl: t.Optional(t.Boolean()),
  enabled: t.Optional(t.Boolean()),
  timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CachePluginSchema = t.Object({
  cacheByRegex: t.Optional(t.String()),
  cacheResponseCodes: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  enabled: t.Optional(t.Boolean()),
  timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PinnedPublicKeySchema = t.Object({
  domain: t.Optional(t.String()),
  publicKeys: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
})

export const PinnedPublicKeysSchema = t.Union([t.Array(PinnedPublicKeySchema), t.Null()])

export const CertificatePinningSchema = t.Object({
  domainToPublicKeysMapping: t.Optional(PinnedPublicKeysSchema),
  enabled: t.Optional(t.Boolean()),
})

export const PkixNameSchema = t.Object({})

export const CertsCertificateMetaSchema = t.Object({
  dns_names: t.Optional(t.Array(t.String(), { example: ['.*tyk.io'] })),
  fingerprint: t.Optional(
    t.String({ example: '7c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90' }),
  ),
  has_private: t.Optional(t.Boolean({ example: false })),
  id: t.Optional(
    t.String({
      example:
        '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
    }),
  ),
  is_ca: t.Optional(t.Boolean()),
  issuer: t.Optional(PkixNameSchema),
  not_after: t.Optional(t.Date({ example: '2034-03-26T08:46:37Z' })),
  not_before: t.Optional(t.Date({ example: '2024-03-25T08:46:37Z' })),
  subject: t.Optional(PkixNameSchema),
})

export const CircuitBreakerSchema = t.Object({
  coolDownPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  enabled: t.Optional(t.Boolean()),
  halfOpenStateEnabled: t.Optional(t.Boolean()),
  sampleSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  threshold: t.Optional(t.Number()),
})

export const ClientCertificatesSchema = t.Object({
  allowlist: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  enabled: t.Optional(t.Boolean()),
})

export const ContextVariablesSchema = t.Object({ enabled: t.Optional(t.Boolean()) })

export const CustomPluginSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  functionName: t.Optional(t.String()),
  path: t.Optional(t.String()),
  rawBodyOnly: t.Optional(t.Boolean()),
  requireSession: t.Optional(t.Boolean()),
})

export const CustomPluginsSchema = t.Array(CustomPluginSchema)

export const DetailedActivityLogsSchema = t.Object({ enabled: t.Optional(t.Boolean()) })

export const DetailedTracingSchema = t.Object({ enabled: t.Optional(t.Boolean()) })

export const DomainSchema = t.Object({
  certificates: t.Optional(t.Array(t.String())),
  enabled: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
})

export const DomainToCertificateSchema = t.Object({
  certificate: t.Optional(t.String()),
  domain: t.Optional(t.String()),
})

export const EndpointPostPluginSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  functionName: t.Optional(t.String()),
  name: t.Optional(t.String()),
  path: t.Optional(t.String()),
})

export const EndpointPostPluginsSchema = t.Array(EndpointPostPluginSchema)

export const EnforceTimeoutSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const EventHandlerSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  trigger: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const EventHandlersSchema = t.Array(EventHandlerSchema)

export const FromOASExamplesSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  contentType: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  exampleName: t.Optional(t.String()),
})

export const GatewayTagsSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  tags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
})

export const PluginBundleSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  path: t.Optional(t.String()),
})

export const PluginConfigDataSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  value: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
})

export const PluginConfigSchema = t.Object({
  bundle: t.Optional(PluginBundleSchema),
  data: t.Optional(PluginConfigDataSchema),
  driver: t.Optional(t.String()),
})

export const PostAuthenticationPluginSchema = t.Object({ plugins: t.Optional(CustomPluginsSchema) })

export const PostPluginSchema = t.Object({ plugins: t.Optional(CustomPluginsSchema) })

export const PrePluginSchema = t.Object({ plugins: t.Optional(CustomPluginsSchema) })

export const ResponsePluginSchema = t.Object({ plugins: t.Optional(CustomPluginsSchema) })

export const TrafficLogsSchema = t.Object({ enabled: t.Optional(t.Boolean()) })

export const HeaderSchema = t.Object({
  name: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const HeadersSchema = t.Array(HeaderSchema)

export const TransformHeadersSchema = t.Object({
  add: t.Optional(HeadersSchema),
  enabled: t.Optional(t.Boolean()),
  remove: t.Optional(t.Array(t.String())),
})

export const GlobalSchema = t.Object({
  cache: t.Optional(CacheSchema),
  contextVariables: t.Optional(ContextVariablesSchema),
  cors: t.Optional(CORSSchema),
  pluginConfig: t.Optional(PluginConfigSchema),
  postAuthenticationPlugin: t.Optional(PostAuthenticationPluginSchema),
  postAuthenticationPlugins: t.Optional(CustomPluginsSchema),
  postPlugin: t.Optional(PostPluginSchema),
  postPlugins: t.Optional(CustomPluginsSchema),
  prePlugin: t.Optional(PrePluginSchema),
  prePlugins: t.Optional(CustomPluginsSchema),
  responsePlugin: t.Optional(ResponsePluginSchema),
  responsePlugins: t.Optional(CustomPluginsSchema),
  trafficLogs: t.Optional(TrafficLogsSchema),
  transformRequestHeaders: t.Optional(TransformHeadersSchema),
  transformResponseHeaders: t.Optional(TransformHeadersSchema),
})

export const GraphAccessDefinitionSchema = t.Object({})

export const HealthCheckItemSchema = t.Object({
  componentId: t.Optional(t.String()),
  componentType: t.Optional(t.String()),
  output: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['pass', 'fail', 'warn'], { default: undefined })),
  time: t.Optional(t.String()),
})

export const HealthCheckResponseSchema = t.Object({
  description: t.Optional(t.String()),
  details: t.Optional(t.Record(t.String(), HealthCheckItemSchema)),
  output: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['pass', 'fail', 'warn'], { default: undefined })),
  version: t.Optional(t.String()),
})

export const StateSchema = t.Object({
  active: t.Optional(t.Boolean()),
  internal: t.Optional(t.Boolean()),
})

export const VersionToIDSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const VersioningSchema = t.Object({
  default: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  fallbackToDefault: t.Optional(t.Boolean()),
  key: t.Optional(t.String()),
  location: t.Optional(t.String()),
  name: t.Optional(t.String()),
  stripVersioningData: t.Optional(t.Boolean()),
  urlVersioningPattern: t.Optional(t.String()),
  versions: t.Optional(t.Union([t.Array(VersionToIDSchema), t.Null()])),
})

export const InfoSchema = t.Object({
  dbId: t.Optional(t.String()),
  expiration: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  orgId: t.Optional(t.String()),
  state: t.Optional(StateSchema),
  versioning: t.Optional(VersioningSchema),
})

export const InternalSchema = t.Object({ enabled: t.Optional(t.Boolean()) })

export const JWTDataSchema = t.Object({ secret: t.Optional(t.String()) })

export const ListenPathSchema = t.Object({
  strip: t.Optional(t.Boolean()),
  value: t.Optional(t.String()),
})

export const TrackEndpointSchema = t.Object({ enabled: t.Optional(t.Boolean()) })

export const MockResponseSchema = t.Object({
  body: t.Optional(t.String()),
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  enabled: t.Optional(t.Boolean()),
  fromOASExamples: t.Optional(FromOASExamplesSchema),
  headers: t.Optional(HeadersSchema),
})

export const RateLimitEndpointSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  per: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const RequestSizeLimitSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TransformBodySchema = t.Object({
  body: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  format: t.Optional(t.String()),
  path: t.Optional(t.String()),
})

export const TransformRequestMethodSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  toMethod: t.Optional(t.String()),
})

export const URLRewriteRuleSchema = t.Object({
  in: t.Optional(t.String()),
  name: t.Optional(t.String()),
  negate: t.Optional(t.Boolean()),
  pattern: t.Optional(t.String()),
})

export const URLRewriteTriggerSchema = t.Object({
  condition: t.Optional(t.String()),
  rewriteTo: t.Optional(t.String()),
  rules: t.Optional(t.Array(URLRewriteRuleSchema)),
})

export const URLRewriteSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  pattern: t.Optional(t.String()),
  rewriteTo: t.Optional(t.String()),
  triggers: t.Optional(t.Array(URLRewriteTriggerSchema)),
})

export const ValidateRequestSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  errorResponseCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const VirtualEndpointSchema = t.Object({
  body: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  functionName: t.Optional(t.String()),
  name: t.Optional(t.String()),
  path: t.Optional(t.String()),
  proxyOnError: t.Optional(t.Boolean()),
  requireSession: t.Optional(t.Boolean()),
})

export const OperationSchema = t.Object({
  allow: t.Optional(AllowanceSchema),
  block: t.Optional(AllowanceSchema),
  cache: t.Optional(CachePluginSchema),
  circuitBreaker: t.Optional(CircuitBreakerSchema),
  doNotTrackEndpoint: t.Optional(TrackEndpointSchema),
  enforceTimeout: t.Optional(EnforceTimeoutSchema),
  ignoreAuthentication: t.Optional(AllowanceSchema),
  internal: t.Optional(InternalSchema),
  mockResponse: t.Optional(MockResponseSchema),
  postPlugins: t.Optional(EndpointPostPluginsSchema),
  rateLimit: t.Optional(RateLimitEndpointSchema),
  requestSizeLimit: t.Optional(RequestSizeLimitSchema),
  trackEndpoint: t.Optional(TrackEndpointSchema),
  transformRequestBody: t.Optional(TransformBodySchema),
  transformRequestHeaders: t.Optional(TransformHeadersSchema),
  transformRequestMethod: t.Optional(TransformRequestMethodSchema),
  transformResponseBody: t.Optional(TransformBodySchema),
  transformResponseHeaders: t.Optional(TransformHeadersSchema),
  urlRewrite: t.Optional(URLRewriteSchema),
  validateRequest: t.Optional(ValidateRequestSchema),
  virtualEndpoint: t.Optional(VirtualEndpointSchema),
})

export const OperationsSchema = t.Record(t.String(), OperationSchema)

export const MiddlewareSchema = t.Object({
  global: t.Optional(GlobalSchema),
  operations: t.Optional(OperationsSchema),
})

export const MonitorSchema = t.Object({
  trigger_limits: t.Optional(t.Union([t.Array(t.Number(), { example: [80, 60, 50] }), t.Null()])),
})

export const MutualTLSSchema = t.Object({
  domainToCertificateMapping: t.Optional(t.Union([t.Array(DomainToCertificateSchema), t.Null()])),
  enabled: t.Optional(t.Boolean()),
})

export const NewClientRequestSchema = t.Object({
  api_id: t.Optional(t.String({ example: 'keyless' })),
  client_id: t.Optional(t.String({ example: '2a06b398c17f46908de3dffcb71ef87b' })),
  description: t.Optional(t.String({ example: 'google client login' })),
  meta_data: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  policy_id: t.Optional(t.String()),
  redirect_uri: t.Optional(t.String({ example: 'https://httpbin.org/ip' })),
  secret: t.Optional(t.String({ example: 'MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0' })),
})

export const OASSchemaResponseSchema = t.Object({
  message: t.Optional(t.String()),
  schema: t.Optional(t.Unknown()),
  status: t.Optional(t.String()),
})

export const OAuthClientTokenSchema = t.Object({
  code: t.Optional(t.String()),
  expires: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PaginationStatusSchema = t.Object({
  page_num: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  page_total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PaginatedOAuthClientTokensSchema = t.Object({
  Pagination: t.Optional(PaginationStatusSchema),
  Tokens: t.Optional(t.Union([t.Array(OAuthClientTokenSchema), t.Null()])),
})

export const PolicyPartitionsSchema = t.Object({
  acl: t.Optional(t.Boolean({ example: true })),
  complexity: t.Optional(t.Boolean({ example: false })),
  per_api: t.Optional(t.Boolean({ example: false })),
  quota: t.Optional(t.Boolean({ example: true })),
  rate_limit: t.Optional(t.Boolean({ example: true })),
})

export const PolicySchema = t.Object({
  _id: t.Optional(t.String({ example: '5ead7120575961000181867e' })),
  access_rights: t.Optional(t.Union([t.Record(t.String(), AccessDefinitionSchema), t.Null()])),
  active: t.Optional(t.Boolean({ example: true })),
  enable_http_signature_validation: t.Optional(t.Boolean({ example: false })),
  graphql_access_rights: t.Optional(
    t.Union([t.Record(t.String(), GraphAccessDefinitionSchema), t.Null()]),
  ),
  hmac_enabled: t.Optional(t.Boolean({ example: false })),
  id: t.Optional(t.String({ example: '5ead7120575961000181867e' })),
  is_inactive: t.Optional(t.Boolean({ example: false })),
  key_expires_in: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  last_updated: t.Optional(t.String({ example: '1655965189' })),
  max_query_depth: t.Optional(t.Integer({ maximum: 9007199254740991, example: -1 })),
  meta_data: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  name: t.Optional(t.String({ example: 'Swagger Petstore Policy' })),
  org_id: t.Optional(t.String({ example: '5e9d9544a1dcd60001d0ed20' })),
  partitions: t.Optional(PolicyPartitionsSchema),
  per: t.Optional(t.Number({ format: 'double', example: 60 })),
  post_expiry_action: t.Optional(
    t.UnionEnum(['retain', 'delete'], {
      example: 'delete',
      description:
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      default: undefined,
    }),
  ),
  post_expiry_grace_period: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 0,
      description:
        'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
    }),
  ),
  quota_max: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: -1 })),
  quota_renewal_rate: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 3600 }),
  ),
  rate: t.Optional(t.Number({ format: 'double', example: 1000 })),
  smoothing: t.Optional(RateLimitSmoothingSchema),
  tags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  throttle_interval: t.Optional(t.Number({ format: 'double', example: -1 })),
  throttle_retry_limit: t.Optional(t.Integer({ maximum: 9007199254740991, example: -1 })),
})

export const PolicyUpdateObjSchema = t.Object({
  apply_policies: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  policy: t.Optional(t.String()),
})

export const RateLimitSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  per: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ServerSchema = t.Object({
  authentication: t.Optional(AuthenticationSchema),
  clientCertificates: t.Optional(ClientCertificatesSchema),
  customDomain: t.Optional(DomainSchema),
  detailedActivityLogs: t.Optional(DetailedActivityLogsSchema),
  detailedTracing: t.Optional(DetailedTracingSchema),
  eventHandlers: t.Optional(EventHandlersSchema),
  gatewayTags: t.Optional(GatewayTagsSchema),
  listenPath: t.Optional(ListenPathSchema),
})

export const ServiceDiscoveryCacheSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ServiceDiscoverySchema = t.Object({
  cache: t.Optional(ServiceDiscoveryCacheSchema),
  cacheTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  dataPath: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  endpointReturnsList: t.Optional(t.Boolean()),
  parentDataPath: t.Optional(t.String()),
  portDataPath: t.Optional(t.String()),
  queryEndpoint: t.Optional(t.String()),
  targetPath: t.Optional(t.String()),
  useNestedQuery: t.Optional(t.Boolean()),
  useTargetList: t.Optional(t.Boolean()),
})

export const SessionStateSchema = t.Object({
  access_rights: t.Optional(t.Union([t.Record(t.String(), AccessDefinitionSchema), t.Null()])),
  alias: t.Optional(t.String({ example: 'portal-developer@example.org' })),
  allowance: t.Optional(t.Number({ format: 'double', example: 1000 })),
  apply_policies: t.Optional(
    t.Union([t.Array(t.String(), { example: ['641c15dd0fffb800010197bf'] }), t.Null()]),
  ),
  apply_policy_id: t.Optional(
    t.String({
      example: '641c15dd0fffb800010197bf',
      description:
        'deprecated use apply_policies going forward instead to send a list of policies ids',
      deprecated: true,
    }),
  ),
  basic_auth_data: t.Optional(BasicAuthDataSchema),
  certificate: t.Optional(t.String()),
  data_expires: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  date_created: t.Optional(t.Date({ example: '2024-03-13T03:56:46.568042549Z' })),
  enable_detail_recording: t.Optional(
    t.Boolean({
      example: false,
      description: 'deprecated use enable_detailed_recording going forward instead',
      deprecated: true,
    }),
  ),
  enable_detailed_recording: t.Optional(t.Boolean({ example: true })),
  enable_http_signature_validation: t.Optional(t.Boolean({ example: false })),
  expires: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1712895619 }),
  ),
  hmac_enabled: t.Optional(t.Boolean({ example: false })),
  hmac_string: t.Optional(t.String()),
  id_extractor_deadline: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  is_inactive: t.Optional(t.Boolean({ example: false })),
  jwt_data: t.Optional(JWTDataSchema),
  last_check: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  last_updated: t.Optional(t.String({ example: '1710302206' })),
  max_query_depth: t.Optional(t.Integer({ maximum: 9007199254740991, example: -1 })),
  meta_data: t.Optional(
    t.Union([
      t.Record(t.String(), t.Unknown(), {
        example: { tyk_developer_id: '62b3fb9a1d5e4f00017226f5' },
      }),
      t.Null(),
    ]),
  ),
  monitor: t.Optional(MonitorSchema),
  oauth_client_id: t.Optional(t.String()),
  oauth_keys: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  org_id: t.Optional(t.String({ example: '5e9d9544a1dcd60001d0ed20' })),
  per: t.Optional(t.Number({ format: 'double', example: 5 })),
  post_expiry_action: t.Optional(
    t.UnionEnum(['retain', 'delete'], {
      example: 'delete',
      description:
        'Defines the action to take on a Session in Redis after it expires. Valid values are "retain" and "delete".',
      default: undefined,
    }),
  ),
  post_expiry_grace_period: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 0,
      description:
        'Duration in seconds to retain a Session in Redis after it expires. Used with post_expiry_action "retain". Set to -1 to retain indefinitely.',
    }),
  ),
  quota_max: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 20000 })),
  quota_remaining: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 20000 }),
  ),
  quota_renewal_rate: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 31556952 }),
  ),
  quota_renews: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1710302205 }),
  ),
  rate: t.Optional(t.Number({ format: 'double', example: 1 })),
  rsa_certificate_id: t.Optional(t.String()),
  session_lifetime: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
  ),
  smoothing: t.Optional(RateLimitSmoothingSchema),
  tags: t.Optional(t.Union([t.Array(t.String(), { example: ['edge', 'edge-eu'] }), t.Null()])),
  throttle_interval: t.Optional(t.Number({ format: 'double', example: 10 })),
  throttle_retry_limit: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1000 })),
})

export const TestSchema = t.Object({ serviceDiscovery: t.Optional(ServiceDiscoverySchema) })

export const TraceHttpRequestSchema = t.Object({
  body: t.Optional(t.String()),
  headers: t.Optional(HttpHeaderSchema),
  method: t.Optional(t.String({ example: 'GET' })),
  path: t.Optional(t.String({ example: '/keyless-test/' })),
})

export const UpstreamSchema = t.Object({
  certificatePinning: t.Optional(CertificatePinningSchema),
  mutualTLS: t.Optional(MutualTLSSchema),
  rateLimit: t.Optional(RateLimitSchema),
  serviceDiscovery: t.Optional(ServiceDiscoverySchema),
  test: t.Optional(TestSchema),
  url: t.Optional(t.String()),
})

export const XTykAPIGatewaySchema = t.Object({
  info: t.Optional(InfoSchema),
  middleware: t.Optional(MiddlewareSchema),
  server: t.Optional(ServerSchema),
  upstream: t.Optional(UpstreamSchema),
})

export const TykVendorExtensionSchema = t.Object({
  'x-tyk-api-gateway': t.Optional(XTykAPIGatewaySchema),
})

export const TraceRequestSchema = t.Union([t.Unknown(), t.Unknown()])

export const TraceResponseSchema = t.Object({
  logs: t.Optional(
    t.String({
      example: '{"level":"warning","msg":"Legacy path detected! Upgrade to extended....',
    }),
  ),
  message: t.Optional(t.String({ example: 'ok' })),
  response: t.Optional(
    t.String({
      example:
        '====== Request ======\nGET / HTTP/1.1\r\nHost: httpbin.org\r\n\r\n\n====== Response...',
    }),
  ),
})

export const VersionMetaSchema = t.Object({
  expirationDate: t.Optional(t.String({ example: '2026-03-26 09:00' })),
  id: t.Optional(t.String({ example: 'keyless' })),
  internal: t.Optional(t.Boolean({ example: false })),
  isDefaultVersion: t.Optional(t.Boolean({ example: true })),
  name: t.Optional(t.String({ example: 'Tyk Test Keyless API' })),
  versionName: t.Optional(t.String({ example: 'v2' })),
})

export const VersionMetasSchema = t.Object({
  apis: t.Optional(t.Union([t.Array(VersionMetaSchema), t.Null()])),
  status: t.Optional(t.String({ example: 'success' })),
})
