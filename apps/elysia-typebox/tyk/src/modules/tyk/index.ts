import { Elysia, t } from 'elysia'
import {
  APIAllCertificateBasicsSchema,
  APIAllCertificatesSchema,
  APICertificateStatusMessageSchema,
  APIDefinitionSchema,
  APILimitSchema,
  AccessConditionSchema,
  AccessConditionOptionsSchema,
  AccessDefinitionSchema,
  AccessSpecSchema,
  AllowanceSchema,
  AnalyticsPluginConfigSchema,
  ApiAllKeysSchema,
  ApiModifyKeySuccessSchema,
  ApiStatusMessageSchema,
  AuthConfigSchema,
  AuthProviderMetaSchema,
  AuthSourceSchema,
  AuthSourcesSchema,
  AuthenticationSchema,
  AuthenticationPluginSchema,
  BasicAuthDataSchema,
  BatchReplyUnitSchema,
  BatchRequestStructureSchema,
  BodyFieldMatchSchema,
  CORSSchema,
  CORSConfigSchema,
  CacheSchema,
  CacheMetaSchema,
  CacheOptionsSchema,
  CachePluginSchema,
  CertificatePinningSchema,
  CertsCertificateBasicsSchema,
  CertsCertificateMetaSchema,
  CheckCommandSchema,
  CircuitBreakerSchema,
  CircuitBreakerMetaSchema,
  ClientCertificatesSchema,
  ClientToPolicySchema,
  ContextVariablesSchema,
  CustomPluginSchema,
  CustomPluginAuthenticationSchema,
  CustomPluginsSchema,
  DatasourceMappingConfigurationSchema,
  DatasourceSourceConfigSchema,
  DatasourceTypeFieldConfigurationSchema,
  DetailedActivityLogsSchema,
  DetailedTracingSchema,
  DomainSchema,
  DomainToCertificateSchema,
  EndPointMetaSchema,
  EndpointSchema,
  EndpointMethodSchema,
  EndpointMethodMetaSchema,
  EndpointMethodsSchema,
  EndpointPostPluginSchema,
  EndpointPostPluginsSchema,
  EndpointsSchema,
  EnforceTimeoutSchema,
  ErrorMatcherSchema,
  ErrorOverrideSchema,
  ErrorResponseSchema,
  EventHandlerSchema,
  EventHandlerMetaConfigSchema,
  EventHandlerTriggerConfigSchema,
  EventHandlersSchema,
  ExtendedPathsSetSchema,
  ExternalOAuthSchema,
  FieldAccessDefinitionSchema,
  FieldLimitsSchema,
  FromOASExamplesSchema,
  GatewayTagsSchema,
  GlobalSchema,
  GlobalRateLimitSchema,
  GoPluginMetaSchema,
  GraphAccessDefinitionSchema,
  GraphQLConfigSchema,
  GraphQLEngineConfigSchema,
  GraphQLEngineDataSourceSchema,
  GraphQLFieldConfigSchema,
  GraphQLIntrospectionConfigSchema,
  GraphQLPlaygroundSchema,
  GraphQLProxyConfigSchema,
  GraphQLProxyFeaturesConfigSchema,
  GraphQLResponseExtensionsSchema,
  GraphQLSubgraphConfigSchema,
  GraphQLSubgraphEntitySchema,
  GraphQLSupergraphConfigSchema,
  GraphQLTypeFieldsSchema,
  GraphqlTypeSchema,
  HMACSchema,
  HardTimeoutMetaSchema,
  HeaderSchema,
  HeaderInjectionMetaSchema,
  HeadersSchema,
  HostCheckObjectSchema,
  HttpHeaderSchema,
  IDExtractorSchema,
  IDExtractorConfigSchema,
  InfoSchema,
  InternalSchema,
  InternalMetaSchema,
  IntrospectionSchema,
  IntrospectionCacheSchema,
  JWTDataSchema,
  JWTValidationSchema,
  ListenPathSchema,
  MethodTransformMetaSchema,
  MiddlewareSchema,
  MiddlewareDefinitionSchema,
  MiddlewareIdExtractorSchema,
  MiddlewareSectionSchema,
  MockResponseSchema,
  MockResponseMetaSchema,
  MonitorSchema,
  MutualTLSSchema,
  NewClientRequestSchema,
  NotificationsManagerSchema,
  OASSchemaResponseSchema,
  OAuthClientTokenSchema,
  OIDCSchema,
  OIDProviderConfigSchema,
  OpenIDOptionsSchema,
  OperationSchema,
  OperationsSchema,
  PaginatedOAuthClientTokensSchema,
  PaginationStatusSchema,
  PersistGraphQLMetaSchema,
  PinnedPublicKeySchema,
  PinnedPublicKeysSchema,
  PkixNameSchema,
  PluginBundleSchema,
  PluginConfigSchema,
  PluginConfigDataSchema,
  PolicySchema,
  PolicyPartitionsSchema,
  PolicyUpdateObjSchema,
  PostAuthenticationPluginSchema,
  PostPluginSchema,
  PrePluginSchema,
  ProviderSchema,
  ProviderType2Schema,
  ProxyConfigSchema,
  RateLimitSchema,
  RateLimitEndpointSchema,
  RateLimitMetaSchema,
  RateLimitSmoothingSchema,
  RateLimitType2Schema,
  RequestDefinitionSchema,
  RequestHeadersRewriteConfigSchema,
  RequestSigningMetaSchema,
  RequestSizeLimitSchema,
  RequestSizeMetaSchema,
  ResponsePluginSchema,
  ResponseProcessorSchema,
  RoutingTriggerSchema,
  RoutingTriggerOptionsSchema,
  ScopeClaimSchema,
  ScopeToPolicySchema,
  ScopesSchema,
  ScopesType2Schema,
  SecuritySchemesSchema,
  ServerSchema,
  ServiceDiscoverySchema,
  ServiceDiscoveryCacheSchema,
  ServiceDiscoveryConfigurationSchema,
  SessionProviderMetaSchema,
  SessionStateSchema,
  SignatureConfigSchema,
  StateSchema,
  StringRegexMapSchema,
  TemplateDataSchema,
  TemplateMetaSchema,
  TestSchema,
  TraceHttpRequestSchema,
  TraceRequestSchema,
  TraceResponseSchema,
  TrackEndpointSchema,
  TrackEndpointMetaSchema,
  TrafficLogsSchema,
  TransformBodySchema,
  TransformHeadersSchema,
  TransformJQMetaSchema,
  TransformRequestMethodSchema,
  TykVendorExtensionSchema,
  UDGGlobalHeaderSchema,
  URLRewriteSchema,
  URLRewriteMetaSchema,
  URLRewriteRuleSchema,
  URLRewriteTriggerSchema,
  UpstreamSchema,
  UptimeTestsSchema,
  UptimeTestsConfigSchema,
  ValidatePathMetaSchema,
  ValidateRequestSchema,
  ValidateRequestMetaSchema,
  VersionDataSchema,
  VersionDefinitionSchema,
  VersionInfoSchema,
  VersionMetaSchema,
  VersionMetasSchema,
  VersionToIDSchema,
  VersioningSchema,
  VirtualEndpointSchema,
  VirtualMetaSchema,
  XTykAPIGatewaySchema,
} from '../../components/schemas'
import { TykModel } from './model'

export const tyk = new Elysia()
  .model({
    APIAllCertificateBasics: APIAllCertificateBasicsSchema,
    APIAllCertificates: APIAllCertificatesSchema,
    APICertificateStatusMessage: APICertificateStatusMessageSchema,
    APIDefinition: APIDefinitionSchema,
    APILimit: APILimitSchema,
    AccessCondition: AccessConditionSchema,
    AccessConditionOptions: AccessConditionOptionsSchema,
    AccessDefinition: AccessDefinitionSchema,
    AccessSpec: AccessSpecSchema,
    Allowance: AllowanceSchema,
    AnalyticsPluginConfig: AnalyticsPluginConfigSchema,
    ApiAllKeys: ApiAllKeysSchema,
    ApiModifyKeySuccess: ApiModifyKeySuccessSchema,
    ApiStatusMessage: ApiStatusMessageSchema,
    AuthConfig: AuthConfigSchema,
    AuthProviderMeta: AuthProviderMetaSchema,
    AuthSource: AuthSourceSchema,
    AuthSources: AuthSourcesSchema,
    Authentication: AuthenticationSchema,
    AuthenticationPlugin: AuthenticationPluginSchema,
    BasicAuthData: BasicAuthDataSchema,
    BatchReplyUnit: BatchReplyUnitSchema,
    BatchRequestStructure: BatchRequestStructureSchema,
    BodyFieldMatch: BodyFieldMatchSchema,
    CORS: CORSSchema,
    CORSConfig: CORSConfigSchema,
    Cache: CacheSchema,
    CacheMeta: CacheMetaSchema,
    CacheOptions: CacheOptionsSchema,
    CachePlugin: CachePluginSchema,
    CertificatePinning: CertificatePinningSchema,
    CertsCertificateBasics: CertsCertificateBasicsSchema,
    CertsCertificateMeta: CertsCertificateMetaSchema,
    CheckCommand: CheckCommandSchema,
    CircuitBreaker: CircuitBreakerSchema,
    CircuitBreakerMeta: CircuitBreakerMetaSchema,
    ClientCertificates: ClientCertificatesSchema,
    ClientToPolicy: ClientToPolicySchema,
    ContextVariables: ContextVariablesSchema,
    CustomPlugin: CustomPluginSchema,
    CustomPluginAuthentication: CustomPluginAuthenticationSchema,
    CustomPlugins: CustomPluginsSchema,
    DatasourceMappingConfiguration: DatasourceMappingConfigurationSchema,
    DatasourceSourceConfig: DatasourceSourceConfigSchema,
    DatasourceTypeFieldConfiguration: DatasourceTypeFieldConfigurationSchema,
    DetailedActivityLogs: DetailedActivityLogsSchema,
    DetailedTracing: DetailedTracingSchema,
    Domain: DomainSchema,
    DomainToCertificate: DomainToCertificateSchema,
    EndPointMeta: EndPointMetaSchema,
    Endpoint: EndpointSchema,
    EndpointMethod: EndpointMethodSchema,
    EndpointMethodMeta: EndpointMethodMetaSchema,
    EndpointMethods: EndpointMethodsSchema,
    EndpointPostPlugin: EndpointPostPluginSchema,
    EndpointPostPlugins: EndpointPostPluginsSchema,
    Endpoints: EndpointsSchema,
    EnforceTimeout: EnforceTimeoutSchema,
    ErrorMatcher: ErrorMatcherSchema,
    ErrorOverride: ErrorOverrideSchema,
    ErrorResponse: ErrorResponseSchema,
    EventHandler: EventHandlerSchema,
    EventHandlerMetaConfig: EventHandlerMetaConfigSchema,
    EventHandlerTriggerConfig: EventHandlerTriggerConfigSchema,
    EventHandlers: EventHandlersSchema,
    ExtendedPathsSet: ExtendedPathsSetSchema,
    ExternalOAuth: ExternalOAuthSchema,
    FieldAccessDefinition: FieldAccessDefinitionSchema,
    FieldLimits: FieldLimitsSchema,
    FromOASExamples: FromOASExamplesSchema,
    GatewayTags: GatewayTagsSchema,
    Global: GlobalSchema,
    GlobalRateLimit: GlobalRateLimitSchema,
    GoPluginMeta: GoPluginMetaSchema,
    GraphAccessDefinition: GraphAccessDefinitionSchema,
    GraphQLConfig: GraphQLConfigSchema,
    GraphQLEngineConfig: GraphQLEngineConfigSchema,
    GraphQLEngineDataSource: GraphQLEngineDataSourceSchema,
    GraphQLFieldConfig: GraphQLFieldConfigSchema,
    GraphQLIntrospectionConfig: GraphQLIntrospectionConfigSchema,
    GraphQLPlayground: GraphQLPlaygroundSchema,
    GraphQLProxyConfig: GraphQLProxyConfigSchema,
    GraphQLProxyFeaturesConfig: GraphQLProxyFeaturesConfigSchema,
    GraphQLResponseExtensions: GraphQLResponseExtensionsSchema,
    GraphQLSubgraphConfig: GraphQLSubgraphConfigSchema,
    GraphQLSubgraphEntity: GraphQLSubgraphEntitySchema,
    GraphQLSupergraphConfig: GraphQLSupergraphConfigSchema,
    GraphQLTypeFields: GraphQLTypeFieldsSchema,
    GraphqlType: GraphqlTypeSchema,
    HMAC: HMACSchema,
    HardTimeoutMeta: HardTimeoutMetaSchema,
    Header: HeaderSchema,
    HeaderInjectionMeta: HeaderInjectionMetaSchema,
    Headers: HeadersSchema,
    HostCheckObject: HostCheckObjectSchema,
    HttpHeader: HttpHeaderSchema,
    IDExtractor: IDExtractorSchema,
    IDExtractorConfig: IDExtractorConfigSchema,
    Info: InfoSchema,
    Internal: InternalSchema,
    InternalMeta: InternalMetaSchema,
    Introspection: IntrospectionSchema,
    IntrospectionCache: IntrospectionCacheSchema,
    JWTData: JWTDataSchema,
    JWTValidation: JWTValidationSchema,
    ListenPath: ListenPathSchema,
    MethodTransformMeta: MethodTransformMetaSchema,
    Middleware: MiddlewareSchema,
    MiddlewareDefinition: MiddlewareDefinitionSchema,
    MiddlewareIdExtractor: MiddlewareIdExtractorSchema,
    MiddlewareSection: MiddlewareSectionSchema,
    MockResponse: MockResponseSchema,
    MockResponseMeta: MockResponseMetaSchema,
    Monitor: MonitorSchema,
    MutualTLS: MutualTLSSchema,
    NewClientRequest: NewClientRequestSchema,
    NotificationsManager: NotificationsManagerSchema,
    OASSchemaResponse: OASSchemaResponseSchema,
    OAuthClientToken: OAuthClientTokenSchema,
    OIDC: OIDCSchema,
    OIDProviderConfig: OIDProviderConfigSchema,
    OpenIDOptions: OpenIDOptionsSchema,
    Operation: OperationSchema,
    Operations: OperationsSchema,
    PaginatedOAuthClientTokens: PaginatedOAuthClientTokensSchema,
    PaginationStatus: PaginationStatusSchema,
    PersistGraphQLMeta: PersistGraphQLMetaSchema,
    PinnedPublicKey: PinnedPublicKeySchema,
    PinnedPublicKeys: PinnedPublicKeysSchema,
    PkixName: PkixNameSchema,
    PluginBundle: PluginBundleSchema,
    PluginConfig: PluginConfigSchema,
    PluginConfigData: PluginConfigDataSchema,
    Policy: PolicySchema,
    PolicyPartitions: PolicyPartitionsSchema,
    PolicyUpdateObj: PolicyUpdateObjSchema,
    PostAuthenticationPlugin: PostAuthenticationPluginSchema,
    PostPlugin: PostPluginSchema,
    PrePlugin: PrePluginSchema,
    Provider: ProviderSchema,
    ProviderType2: ProviderType2Schema,
    ProxyConfig: ProxyConfigSchema,
    RateLimit: RateLimitSchema,
    RateLimitEndpoint: RateLimitEndpointSchema,
    RateLimitMeta: RateLimitMetaSchema,
    RateLimitSmoothing: RateLimitSmoothingSchema,
    RateLimitType2: RateLimitType2Schema,
    RequestDefinition: RequestDefinitionSchema,
    RequestHeadersRewriteConfig: RequestHeadersRewriteConfigSchema,
    RequestSigningMeta: RequestSigningMetaSchema,
    RequestSizeLimit: RequestSizeLimitSchema,
    RequestSizeMeta: RequestSizeMetaSchema,
    ResponsePlugin: ResponsePluginSchema,
    ResponseProcessor: ResponseProcessorSchema,
    RoutingTrigger: RoutingTriggerSchema,
    RoutingTriggerOptions: RoutingTriggerOptionsSchema,
    ScopeClaim: ScopeClaimSchema,
    ScopeToPolicy: ScopeToPolicySchema,
    Scopes: ScopesSchema,
    ScopesType2: ScopesType2Schema,
    SecuritySchemes: SecuritySchemesSchema,
    Server: ServerSchema,
    ServiceDiscovery: ServiceDiscoverySchema,
    ServiceDiscoveryCache: ServiceDiscoveryCacheSchema,
    ServiceDiscoveryConfiguration: ServiceDiscoveryConfigurationSchema,
    SessionProviderMeta: SessionProviderMetaSchema,
    SessionState: SessionStateSchema,
    SignatureConfig: SignatureConfigSchema,
    State: StateSchema,
    StringRegexMap: StringRegexMapSchema,
    TemplateData: TemplateDataSchema,
    TemplateMeta: TemplateMetaSchema,
    Test: TestSchema,
    TraceHttpRequest: TraceHttpRequestSchema,
    TraceRequest: TraceRequestSchema,
    TraceResponse: TraceResponseSchema,
    TrackEndpoint: TrackEndpointSchema,
    TrackEndpointMeta: TrackEndpointMetaSchema,
    TrafficLogs: TrafficLogsSchema,
    TransformBody: TransformBodySchema,
    TransformHeaders: TransformHeadersSchema,
    TransformJQMeta: TransformJQMetaSchema,
    TransformRequestMethod: TransformRequestMethodSchema,
    TykVendorExtension: TykVendorExtensionSchema,
    UDGGlobalHeader: UDGGlobalHeaderSchema,
    URLRewrite: URLRewriteSchema,
    URLRewriteMeta: URLRewriteMetaSchema,
    URLRewriteRule: URLRewriteRuleSchema,
    URLRewriteTrigger: URLRewriteTriggerSchema,
    Upstream: UpstreamSchema,
    UptimeTests: UptimeTestsSchema,
    UptimeTestsConfig: UptimeTestsConfigSchema,
    ValidatePathMeta: ValidatePathMetaSchema,
    ValidateRequest: ValidateRequestSchema,
    ValidateRequestMeta: ValidateRequestMetaSchema,
    VersionData: VersionDataSchema,
    VersionDefinition: VersionDefinitionSchema,
    VersionInfo: VersionInfoSchema,
    VersionMeta: VersionMetaSchema,
    VersionMetas: VersionMetasSchema,
    VersionToID: VersionToIDSchema,
    Versioning: VersioningSchema,
    VirtualEndpoint: VirtualEndpointSchema,
    VirtualMeta: VirtualMetaSchema,
    XTykAPIGateway: XTykAPIGatewaySchema,
  })
  .get('/tyk/apis', () => { throw new Error('Not implemented') }, {
    response: { 200: TykModel.listApisResponse200, 403: 'ApiStatusMessage' },
    detail: {
      tags: ['APIs'],
      summary: 'Get list of apis',
      description: 'List APIs from Tyk Gateway',
      operationId: 'listApis',
    },
  })
  .post('/tyk/apis', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TykModel.createApiQuery,
    body: 'APIDefinition',
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['APIs'],
      summary: 'Create an API',
      description:
        'Create API. A single Tyk node can have its API Definitions queried, deleted and updated remotely. This functionality enables you to remotely update your Tyk definitions without having to manage the files manually.',
      operationId: 'createApi',
    },
  })
  .get('/tyk/apis/:apiID', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.getApiParams,
    response: { 200: 'APIDefinition', 403: 'ApiStatusMessage', 404: 'ApiStatusMessage' },
    detail: {
      tags: ['APIs'],
      summary: "Get API definition with it's ID.",
      description: 'Get API definition from Tyk Gateway.',
      operationId: 'getApi',
    },
  })
  .put('/tyk/apis/:apiID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TykModel.updateApiParams,
    body: 'APIDefinition',
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['APIs'],
      summary: 'Updating an API definition with its ID.',
      description:
        'Updating an API definition uses the same signature and object as a `POST`, however it will first ensure that the API ID that is being updated is the same as the one in the object being `PUT`.\n\nUpdating will completely replace the file descriptor and will not change an API Definition that has already been loaded, the hot-reload endpoint will need to be called to push the new definition to live.',
      operationId: 'updateApi',
    },
  })
  .delete('/tyk/apis/:apiID', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.deleteApiParams,
    response: {
      200: 'ApiModifyKeySuccess',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['APIs'],
      summary: 'Deleting an API definition with ID.',
      description:
        'Deleting an API definition will remove the file from the file store, the API definition will NOT be unloaded, a separate reload request will need to be made to disable the API endpoint.',
      operationId: 'deleteApi',
    },
  })
  .get('/tyk/apis/:apiID/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TykModel.listApiVersionsParams,
    query: TykModel.listApiVersionsQuery,
    response: { 200: 'VersionMetas', 403: 'ApiStatusMessage', 404: 'ApiStatusMessage' },
    detail: {
      tags: ['APIs'],
      summary: 'Listing versions of an API.',
      description: 'Listing versions of an API.',
      operationId: 'listApiVersions',
    },
  })
  .get('/tyk/apis/oas', ({ query }) => { throw new Error('Not implemented') }, {
    query: TykModel.listApisOASQuery,
    response: { 200: TykModel.listApisOASResponse200, 403: 'ApiStatusMessage' },
    detail: {
      tags: ['Tyk OAS APIs'],
      summary: 'List all APIs in Tyk OAS API format.',
      description: 'List all APIs in Tyk OAS API format, from Tyk Gateway.',
      operationId: 'listApisOAS',
    },
  })
  .post('/tyk/apis/oas', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TykModel.createApiOASQuery,
    body: TykModel.createApiOASBody,
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Tyk OAS APIs'],
      summary: 'Create an API with Tyk OAS format.',
      description: 'Create an API with Tyk OAS API format on the Tyk Gateway.',
      operationId: 'createApiOAS',
    },
  })
  .get('/tyk/apis/oas/:apiID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TykModel.getOASApiParams,
    query: TykModel.getOASApiQuery,
    response: {
      200: TykModel.getOASApiResponse200,
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Tyk OAS APIs'],
      summary: 'Get a Tyk OAS API definition.',
      description: 'Get Tyk OAS API definition using an API ID.',
      operationId: 'getOASApi',
    },
  })
  .put('/tyk/apis/oas/:apiID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TykModel.updateApiOASParams,
    body: TykModel.updateApiOASBody,
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Tyk OAS APIs'],
      summary: 'Update a Tyk OAS API definition.',
      description:
        'Updating an API definition uses the same signature an object as a `POST`, however it will first ensure that the API ID that is being updated is the same as the one in the object being `PUT`.\n\n\n      Updating will completely replace the file descriptor and will not change an API Definition that has already been loaded, the hot-reload endpoint will need to be called to push the new definition to live.',
      operationId: 'updateApiOAS',
    },
  })
  .delete('/tyk/apis/oas/:apiID', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.deleteOASApiParams,
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Tyk OAS APIs'],
      summary: 'Deleting a Tyk OAS API.',
      description:
        'Deleting an API definition will remove the file from the file store, the API definition will not be unloaded, a separate reload request will need to be made to disable the API endpoint.',
      operationId: 'deleteOASApi',
    },
  })
  .patch('/tyk/apis/oas/:apiID', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TykModel.patchApiOASParams,
    query: TykModel.patchApiOASQuery,
    body: TykModel.patchApiOASBody,
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Tyk OAS APIs'],
      summary: 'Patch API in Tyk OAS format.',
      description:
        'You can use this endpoint to update Tyk OAS part of the Tyk API definition.\nThis endpoint allows you to configure Tyk OAS extension based on query params provided(similar to import).',
      operationId: 'patchApiOAS',
    },
  })
  .get('/tyk/apis/oas/:apiID/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TykModel.downloadApiOASPublicParams,
    query: TykModel.downloadApiOASPublicQuery,
    response: {
      200: t.Void(),
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Tyk OAS APIs'],
      summary: 'Download a Tyk OAS format API.',
      description:
        'Use the mode query parameter to specify if you want the x-tyk-api-gateway stripped out.',
      operationId: 'downloadApiOASPublic',
    },
  })
  .get('/tyk/apis/oas/:apiID/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TykModel.listOASApiVersionsParams,
    query: TykModel.listOASApiVersionsQuery,
    response: { 200: 'VersionMetas', 403: 'ApiStatusMessage', 404: 'ApiStatusMessage' },
    detail: {
      tags: ['Tyk OAS APIs'],
      summary: 'Listing versions of a Tyk OAS API.',
      description: 'Listing versions of a Tyk OAS API.',
      operationId: 'listOASApiVersions',
    },
  })
  .get('/tyk/apis/oas/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: TykModel.downloadApisOASPublicQuery,
    response: { 200: t.Void(), 403: 'ApiStatusMessage', 500: 'ApiStatusMessage' },
    detail: {
      tags: ['Tyk OAS APIs'],
      summary: 'Download all Tyk OAS format APIs.',
      description: 'Download all Tyk OAS format APIs, from the Gateway.',
      operationId: 'downloadApisOASPublic',
    },
  })
  .post('/tyk/apis/oas/import', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TykModel.importOASQuery,
    body: TykModel.importOASBody,
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Tyk OAS APIs'],
      summary: 'Import an API in Tyk OAS format.',
      description:
        'Import an Tyk OAS format API without x-tyk-gateway.\n For use with an existing Tyk OAS API that you want to expose via your Tyk Gateway.',
      operationId: 'importOAS',
    },
  })
  .get('/tyk/mcps', () => { throw new Error('Not implemented') }, {
    response: { 200: TykModel.listMCPsResponse200, 403: 'ApiStatusMessage' },
    detail: {
      tags: ['MCP Proxies'],
      summary: 'List MCP Proxy definitions.',
      description:
        'List all MCP Proxy definitions on this Tyk Gateway. Each entry is a Tyk OAS document whose Tyk Vendor Extension extension marks it as an MCP Proxy definition.',
      operationId: 'listMCPs',
    },
  })
  .post('/tyk/mcps', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TykModel.createMCPQuery,
    body: TykModel.createMCPBody,
    response: {
      200: TykModel.createMCPResponse200,
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
    },
    detail: {
      tags: ['MCP Proxies'],
      summary: 'Create an MCP Proxy definition.',
      description:
        'Create an MCP Proxy definition from a Tyk OAS document. The payload must\ncontain the Tyk Vendor Extension (`x-tyk-api-gateway`) extension with MCP configuration and is\nvalidated against the MCP JSON schema (`/tyk/schema?type=mcp`) before being\nstored. The Gateway must be reloaded (`POST /tyk/reload`) for the new MCP\nProxy definition to take effect.\n\nWhen `dryRun=true`, the definition is validated and returned without being\npersisted, written to disk, versioned, or reloaded. When `expand=true` is\nalso supplied for an internal REST-as-MCP proxy target such as\n`tyk://orders-rest/mcp`, the response includes the full derived\n`x-tyk-mcp-server.primitives` catalogue with selected tools marked\n`allow: true` and unselected tools marked `allow: false`. `expand=true`\nhas no effect for remote MCP proxy upstreams.\n',
      operationId: 'createMCP',
    },
  })
  .get('/tyk/mcps/:apiID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TykModel.getMCPParams,
    query: TykModel.getMCPQuery,
    response: { 200: TykModel.getMCPResponse200, 404: 'ApiStatusMessage' },
    detail: {
      tags: ['MCP Proxies'],
      summary: 'Get an MCP Proxy definition.',
      description:
        'Retrieve a single MCP Proxy definition by its ID. When `expand=true` is supplied for an internal REST-as-MCP proxy target, the response includes the full derived `x-tyk-mcp-server.primitives` catalogue with selected and unselected tools marked by `allow`. Normal reads return the stored definition exactly. `expand=true` has no effect for remote MCP proxy upstreams.',
      operationId: 'getMCP',
    },
  })
  .put('/tyk/mcps/:apiID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TykModel.updateMCPParams,
    body: TykModel.updateMCPBody,
    response: { 200: 'ApiModifyKeySuccess', 400: 'ApiStatusMessage', 404: 'ApiStatusMessage' },
    detail: {
      tags: ['MCP Proxies'],
      summary: 'Update an MCP Proxy definition.',
      description:
        'Update an existing MCP Proxy definition. Body is validated against the MCP JSON schema. A Gateway reload is required for changes to take effect.',
      operationId: 'updateMCP',
    },
  })
  .delete('/tyk/mcps/:apiID', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.deleteMCPParams,
    response: { 200: 'ApiModifyKeySuccess', 404: 'ApiStatusMessage', 500: 'ApiStatusMessage' },
    detail: {
      tags: ['MCP Proxies'],
      summary: 'Delete an MCP Proxy definition.',
      description:
        'Delete an MCP Proxy definition. A Gateway reload is required to unload the proxy from the running Gateway.',
      operationId: 'deleteMCP',
    },
  })
  .delete('/tyk/cache/:apiID', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.invalidateCacheParams,
    response: { 200: 'ApiStatusMessage', 403: 'ApiStatusMessage', 500: 'ApiStatusMessage' },
    detail: {
      tags: ['Cache Invalidation'],
      summary: 'Invalidate cache.',
      description: 'Invalidate cache for the given API.',
      operationId: 'invalidateCache',
    },
  })
  .delete('/tyk/cache/jwks/:apiID', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.invalidateJWKCacheParams,
    response: { 200: 'ApiStatusMessage', 403: 'ApiStatusMessage' },
    detail: {
      tags: ['JWK cache invalidation'],
      summary: 'Invalidate cache for given API ID.',
      description: 'Invalidate JWK cache for the given API.',
      operationId: 'invalidateJWKCache',
    },
  })
  .delete('/tyk/cache/jwks', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiStatusMessage', 403: 'ApiStatusMessage' },
    detail: {
      tags: ['JWK cache invalidation'],
      summary: 'Invalidate JWK cache for all APIs',
      description: 'Invalidate JWK cache for all APIs.',
      operationId: 'invalidateJWKCacheForAllAPIs',
    },
  })
  .get('/tyk/certs', ({ query }) => { throw new Error('Not implemented') }, {
    query: TykModel.listCertsQuery,
    response: { 200: TykModel.listCertsResponse200, 403: 'ApiStatusMessage' },
    detail: {
      tags: ['Certs'],
      summary: 'List certificates.',
      description: 'List all certificates in the Tyk Gateway.',
      operationId: 'listCerts',
    },
  })
  .post('/tyk/certs', ({ query }) => { throw new Error('Not implemented') }, {
    query: TykModel.addCertQuery,
    response: {
      200: 'APICertificateStatusMessage',
      403: 'ApiStatusMessage',
      405: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Certs'],
      summary: 'Add a certificate.',
      description: 'Add a certificate to the Tyk Gateway.',
      operationId: 'addCert',
    },
  })
  .get('/tyk/certs/:certID', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.listCertsWithIDsParams,
    response: {
      200: TykModel.listCertsWithIDsResponse200,
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Certs'],
      summary:
        'Return one certificate or list multiple certificates in the Tyk Gateway given a comma separated list of cert IDs.',
      description:
        'Note that the certID path parameter can take a list of certIDs separated with commas (e.g /tyk/certs/certIDOne,certIDTwo).\n If you send a single certID it will return a single CertificateMeta object otherwise if you send more than two certIDs is will return an array of certificateMeta objects.',
      operationId: 'listCertsWithIDs',
    },
  })
  .delete('/tyk/certs/:certID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TykModel.deleteCertsParams,
    query: TykModel.deleteCertsQuery,
    response: { 200: 'ApiStatusMessage', 403: 'ApiStatusMessage' },
    detail: {
      tags: ['Certs'],
      summary: 'Delete certificate.',
      description: 'Delete certificate by ID.',
      operationId: 'deleteCerts',
    },
  })
  .post('/tyk/debug', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TraceRequest',
    response: {
      200: 'TraceResponse',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Debug'],
      summary: 'Test a Tyk Classic or Tyk OAS API definition.',
      description:
        'Used to test API definition by sending sample request and analysing output of both response and logs.',
      operationId: 'debugApiDefinition',
    },
  })
  .get('/tyk/keys', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiAllKeys', 403: 'ApiStatusMessage', 404: 'ApiStatusMessage' },
    detail: {
      tags: ['Keys'],
      summary: 'List keys.',
      description: 'List all the API keys.',
      operationId: 'listKeys',
    },
  })
  .post('/tyk/keys', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TykModel.addKeyQuery,
    body: 'SessionState',
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Keys'],
      summary: 'Create a key.',
      description:
        'Tyk will generate the access token based on the OrgID specified in the API Definition and a random UUID. This ensures that keys can be owned by different API Owners should segmentation be needed at an organisational level.\n <br/><br/>\n  API keys without access_rights data will be written to all APIs on the system (this also means that they will be created across all SessionHandlers and StorageHandlers, it is recommended to always embed access_rights data in a key to ensure that only targeted APIs and their back-ends are written to.',
      operationId: 'addKey',
    },
  })
  .get('/tyk/keys/:keyID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TykModel.getKeyParams,
    query: TykModel.getKeyQuery,
    response: {
      200: 'SessionState',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Keys'],
      summary: 'Get a key with ID.',
      description:
        'Get session info about the specified key. Should return up to date rate limit and quota usage numbers.',
      operationId: 'getKey',
    },
  })
  .put('/tyk/keys/:keyID', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TykModel.updateKeyParams,
    query: TykModel.updateKeyQuery,
    body: 'SessionState',
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Keys'],
      summary: 'Update key.',
      description:
        ' You can also manually add keys to Tyk using your own key-generation algorithm. It is recommended that when using this approach to ensure that the OrgID being used in the API Definition and the key data is blank so that Tyk does not try to prepend or manage the key in any way.',
      operationId: 'updateKey',
    },
  })
  .post('/tyk/keys/:keyID', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TykModel.createCustomKeyParams,
    query: TykModel.createCustomKeyQuery,
    body: 'SessionState',
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Keys'],
      summary: 'Create custom key / Import key',
      description:
        'You can use this endpoint to import existing keys into Tyk or to create a new custom key.',
      operationId: 'createCustomKey',
    },
  })
  .delete('/tyk/keys/:keyID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TykModel.deleteKeyParams,
    query: TykModel.deleteKeyQuery,
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Keys'],
      summary: 'Delete a key.',
      description:
        'Deleting a key will remove it permanently from the system, however analytics relating to that key will still be available.',
      operationId: 'deleteKey',
    },
  })
  .post('/tyk/keys/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SessionState',
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Keys'],
      summary: 'Create a key.',
      description: 'Create a key.',
      operationId: 'createKey',
    },
  })
  .post('/tyk/keys/policy/:keyID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TykModel.setPoliciesToHashedKeyParams,
    body: 'PolicyUpdateObj',
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Keys'],
      summary: 'Set policies for a hashed key.',
      description: 'This will set policies to a hashed key.',
      operationId: 'setPoliciesToHashedKey',
    },
  })
  .post('/tyk/keys/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SessionState',
    response: { 200: 'SessionState', 403: 'ApiStatusMessage', 500: 'ApiStatusMessage' },
    detail: {
      tags: ['Keys'],
      summary: 'This will validate a key definition.',
      description:
        'This will check if the body of a key definition is valid. And return a response with how the key would look like if you were to create it.',
      operationId: 'validateAKeyDefinition',
    },
  })
  .get('/tyk/oauth/clients/:apiID', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.listOAuthClientsParams,
    response: { 200: TykModel.listOAuthClientsResponse200, 403: 'ApiStatusMessage', 404: t.Void() },
    detail: {
      tags: ['OAuth'],
      summary: 'List oAuth clients',
      description: 'OAuth Clients are organised by API ID, and therefore are queried as such.',
      operationId: 'listOAuthClients',
    },
  })
  .get('/tyk/oauth/clients/:apiID/:keyName', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.getOAuthClientParams,
    response: { 200: 'NewClientRequest', 403: 'ApiStatusMessage', 404: 'ApiStatusMessage' },
    detail: {
      tags: ['OAuth'],
      summary: 'Get OAuth client',
      description: 'Get OAuth client details tied to an api',
      operationId: 'getOAuthClient',
    },
  })
  .put('/tyk/oauth/clients/:apiID/:keyName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TykModel.updateOAuthClientParams,
    body: 'NewClientRequest',
    response: {
      200: 'NewClientRequest',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['OAuth'],
      summary: 'Update OAuth metadata,redirecturi,description and Policy ID',
      description:
        'Allows you to update the metadata,redirecturi,description and Policy ID for an OAuth client.',
      operationId: 'updateOAuthClient',
    },
  })
  .delete('/tyk/oauth/clients/:apiID/:keyName', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.deleteOAuthClientParams,
    response: {
      200: 'ApiModifyKeySuccess',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['OAuth'],
      summary: 'Delete OAuth client',
      description:
        'Please note that tokens issued with the client ID will still be valid until they expire.',
      operationId: 'deleteOAuthClient',
    },
  })
  .put('/tyk/oauth/clients/:apiID/:keyName/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.rotateOauthClientParams,
    response: {
      200: 'NewClientRequest',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['OAuth'],
      summary: 'Rotate the oath client secret',
      description: 'Generate a new secret',
      operationId: 'rotateOauthClient',
    },
  })
  .get('/tyk/oauth/clients/:apiID/:keyName/tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TykModel.getOAuthClientTokensParams,
    query: TykModel.getOAuthClientTokensQuery,
    response: {
      200: TykModel.getOAuthClientTokensResponse200,
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['OAuth'],
      summary: 'List tokens for a provided API ID and OAuth-client ID',
      description:
        'This endpoint allows you to retrieve a list of all current tokens and their expiry date for a provided API ID and OAuth-client ID .If page query parameter is sent the tokens will be paginated. This endpoint will work only for newly created tokens.\n        <br/>\n        <br/>\n        You can control how long you want to store expired tokens in this list using `oauth_token_expired_retain_period` gateway option, which specifies retain period for expired tokens stored in Redis. By default expired token not get removed. See <a href="https://tyk.io/docs/configure/tyk-gateway-configuration-options/#a-name-oauth-token-expired-retain-period-a-oauth-token-expired-retain-period" target="_blank">here</a> for more details.',
      operationId: 'getOAuthClientTokens',
    },
  })
  .get('/tyk/oauth/clients/apis/:appID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TykModel.getApisForOauthAppParams,
    query: TykModel.getApisForOauthAppQuery,
    response: { 200: TykModel.getApisForOauthAppResponse200, 403: 'ApiStatusMessage' },
    detail: {
      tags: ['OAuth'],
      summary: 'Get API IDs for APIS that use the specified client_id(appID) for OAuth',
      description:
        'Get all API IDs for APIs that have use_oauth2 enabled and use the client_id (appID) specified in the path parameter for OAuth2. You can use the org_id query parameter to specify from which organization you want the API IDs to be returned. To return APIs from all organizations, send org_id as an empty string.',
      operationId: 'getApisForOauthApp',
    },
  })
  .post('/tyk/oauth/clients/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewClientRequest',
    response: {
      200: 'NewClientRequest',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['OAuth'],
      summary: 'Create new OAuth client',
      description:
        "Any OAuth keys must be generated with the help of a client ID. These need to be pre-registered with Tyk before they can be used (in a similar vein to how you would register your app with Twitter before attempting to ask user permissions using their API).\n        <br/><br/>\n        <h3>Creating OAuth clients with Access to Multiple APIs</h3>\n        New from Tyk Gateway 2.6.0 is the ability to create OAuth clients with access to more than one API. If you provide the api_id it works the same as in previous releases. If you don't provide the api_id the request uses policy access rights and enumerates APIs from their setting in the newly created OAuth-client.\n",
      operationId: 'createOAuthClient',
    },
  })
  .delete('/tyk/oauth/refresh/:keyName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TykModel.invalidateOAuthRefreshParams,
    query: TykModel.invalidateOAuthRefreshQuery,
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['OAuth'],
      summary: 'Invalidate OAuth refresh token',
      description:
        'It is possible to invalidate refresh tokens in order to manage OAuth client access more robustly.',
      operationId: 'invalidateOAuthRefresh',
    },
  })
  .post('/tyk/oauth/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: TykModel.revokeSingleTokenBody,
    response: { 200: 'ApiStatusMessage', 400: 'ApiStatusMessage', 403: 'ApiStatusMessage' },
    detail: {
      tags: ['OAuth'],
      summary: 'revoke token',
      description: 'revoke a single token',
      operationId: 'revokeSingleToken',
    },
  })
  .post('/tyk/oauth/revoke_all', ({ body }) => { throw new Error('Not implemented') }, {
    body: TykModel.revokeAllTokensBody,
    response: {
      200: 'ApiStatusMessage',
      400: 'ApiStatusMessage',
      401: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
    },
    detail: {
      tags: ['OAuth'],
      summary: "Revoke all client's tokens",
      description: 'Revoke all the tokens for a given oauth client',
      operationId: 'revokeAllTokens',
    },
  })
  .delete('/tyk/oauth/tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: TykModel.purgeLapsedOAuthTokensQuery,
    response: {
      200: 'ApiStatusMessage',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      422: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['OAuth'],
      summary: 'Purge lapsed OAuth tokens',
      description: 'Purge all lapsed OAuth token',
      operationId: 'purgeLapsedOAuthTokens',
    },
  })
  .get('/tyk/org/keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: TykModel.listOrgKeysQuery,
    response: { 200: 'ApiAllKeys', 403: 'ApiStatusMessage', 404: 'ApiStatusMessage' },
    detail: {
      tags: ['Organisation Quotas'],
      summary: 'List Organisation Keys',
      description:
        "You can now set rate limits at the organisation level by using the following fields - allowance and rate. These are the number of allowed requests for the specified per value, and need to be set to the same value. If you don't want to have organisation level rate limiting, set 'rate' or 'per' to zero, or don't add them to your request.",
      operationId: 'listOrgKeys',
    },
  })
  .get('/tyk/org/keys/:keyID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TykModel.getOrgKeyParams,
    query: TykModel.getOrgKeyQuery,
    response: {
      200: TykModel.getOrgKeyResponse200,
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Organisation Quotas'],
      summary: 'Get an Organisation Key',
      description:
        'Get session info about specified organisation key. Should return up to date rate limit and quota usage numbers.',
      operationId: 'getOrgKey',
    },
  })
  .put('/tyk/org/keys/:keyID', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TykModel.updateOrgKeyParams,
    query: TykModel.updateOrgKeyQuery,
    body: 'SessionState',
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Organisation Quotas'],
      summary: 'Update Organisation Key',
      description:
        "This work similar to Keys API except that Key ID is always equals Organisation ID\n\nFor Gateway v2.6.0 onwards, you can now set rate limits at the organisation level by using the following fields - allowance and rate. These are the number of allowed requests for the specified per value, and need to be set to the same value. If you don't want to have organisation level rate limiting, set `rate` or `per` to zero, or don't add them to your request.",
      operationId: 'updateOrgKey',
    },
  })
  .post('/tyk/org/keys/:keyID', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TykModel.addOrgKeyParams,
    query: TykModel.addOrgKeyQuery,
    body: 'SessionState',
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Organisation Quotas'],
      summary: 'Create an organisation key',
      description:
        'This work similar to Keys API except that Key ID is always equals Organisation ID',
      operationId: 'addOrgKey',
    },
  })
  .delete('/tyk/org/keys/:keyID', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.deleteOrgKeyParams,
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      404: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Organisation Quotas'],
      summary: 'Delete Key',
      description:
        'Deleting a key will remove all limits from organisation. It does not affects regular keys created within organisation.',
      operationId: 'deleteOrgKey',
    },
  })
  .get('/tyk/policies', () => { throw new Error('Not implemented') }, {
    response: { 200: TykModel.listPoliciesResponse200, 403: 'ApiStatusMessage' },
    detail: {
      tags: ['Policies'],
      summary: 'List policies.',
      description: 'Retrieve all the policies in your Tyk instance. Returns an array policies.',
      operationId: 'listPolicies',
    },
  })
  .post('/tyk/policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Policy',
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Policies'],
      summary: 'Create a policy.',
      description: 'Create a policy in your Tyk Instance.',
      operationId: 'addPolicy',
    },
  })
  .get('/tyk/policies/:polID', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.getPolicyParams,
    response: { 200: 'Policy', 403: 'ApiStatusMessage', 404: 'ApiStatusMessage' },
    detail: {
      tags: ['Policies'],
      summary: 'Get a policy.',
      description: 'You can retrieve details of a single policy by ID in your Tyk instance.',
      operationId: 'getPolicy',
    },
  })
  .put('/tyk/policies/:polID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TykModel.updatePolicyParams,
    body: 'Policy',
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Policies'],
      summary: 'Update a policy.',
      description: 'You can update a Policy in your Tyk Instance by ID.',
      operationId: 'updatePolicy',
    },
  })
  .delete('/tyk/policies/:polID', ({ params }) => { throw new Error('Not implemented') }, {
    params: TykModel.deletePolicyParams,
    response: {
      200: 'ApiModifyKeySuccess',
      400: 'ApiStatusMessage',
      403: 'ApiStatusMessage',
      500: 'ApiStatusMessage',
    },
    detail: {
      tags: ['Policies'],
      summary: 'Delete a policy.',
      description: 'Delete a policy by ID in your Tyk instance.',
      operationId: 'deletePolicy',
    },
  })
  .get('/tyk/reload', ({ query }) => { throw new Error('Not implemented') }, {
    query: TykModel.hotReloadQuery,
    response: { 200: 'ApiStatusMessage', 403: 'ApiStatusMessage' },
    detail: {
      tags: ['Hot Reload'],
      summary: 'Hot-reload a single node.',
      description:
        'Tyk is capable of reloading configurations without having to stop serving requests. This means that API configurations can be added at runtime, or even modified at runtime and those rules applied immediately without any downtime.',
      operationId: 'hotReload',
    },
  })
  .get('/tyk/reload/group', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiStatusMessage', 403: 'ApiStatusMessage' },
    detail: {
      tags: ['Hot Reload'],
      summary: 'Hot-reload a group of Tyk nodes.',
      description:
        'To reload a whole group of Tyk nodes (without using the Dashboard or host manager). You can send an API request to a single node, this node will then send a notification through the pub/sub infrastructure to all other listening nodes (including the host manager if it is being used to manage Nginx) which will then trigger a global reload.',
      operationId: 'hotReloadGroup',
    },
  })
  .post('/:listen_path/tyk/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TykModel.batchParams,
    body: 'BatchRequestStructure',
    response: { 200: TykModel.batchResponse200, 400: 'ApiStatusMessage', 403: 'ApiStatusMessage' },
    detail: {
      tags: ['Batch requests'],
      summary: 'Run batch request.',
      description: 'Endpoint to run batch request.',
      operationId: 'batch',
    },
  })
  .get('/tyk/schema', ({ query }) => { throw new Error('Not implemented') }, {
    query: TykModel.getSchemaQuery,
    response: { 200: 'OASSchemaResponse', 403: 'ApiStatusMessage', 404: 'OASSchemaResponse' },
    detail: {
      tags: ['Schema'],
      summary: 'Get OAS schema.',
      description: 'Get OAS schema definition using a version.',
      operationId: 'getSchema',
    },
  })
