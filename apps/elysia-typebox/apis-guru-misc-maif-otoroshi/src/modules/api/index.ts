import { Elysia, t } from 'elysia'
import {
  ApiKeySchema,
  Auth0ConfigSchema,
  BadResponseSchema,
  BadResponsesFaultConfigSchema,
  CanarySchema,
  CertificateSchema,
  ChaosConfigSchema,
  CleverSettingsSchema,
  ClientConfigSchema,
  ConsoleDataExporterConfigSchema,
  CorsSettingsSchema,
  CustomDataExporterConfigSchema,
  DataExporterConfigSchema,
  DeletedSchema,
  DoneSchema,
  ESAlgoSettingsSchema,
  ElasticConfigSchema,
  ErrorTemplateSchema,
  ExposedApiSchema,
  FileDataExporterConfigSchema,
  FilteringSchema,
  GenericOauth2ModuleConfigSchema,
  GlobalConfigSchema,
  GlobalJwtVerifierSchema,
  GroupSchema,
  GzipSchema,
  HSAlgoSettingsSchema,
  HealthCheckSchema,
  ImportExportSchema,
  ImportExportStatsSchema,
  InCookieSchema,
  InHeaderSchema,
  InMemoryAuthModuleConfigSchema,
  InMemoryUserSchema,
  InQueryParamSchema,
  IpFilteringSchema,
  JWKSAlgoSettingsSchema,
  KafkaConfigSchema,
  LargeRequestFaultConfigSchema,
  LargeResponseFaultConfigSchema,
  LatencyInjectionFaultConfigSchema,
  LdapAuthModuleConfigSchema,
  LocalJwtVerifierSchema,
  LocationSchema,
  MailerConsoleExporterConfigSchema,
  MailerGenericExporterConfigSchema,
  MailerMailgunExporterConfigSchema,
  MailerMailjetExporterConfigSchema,
  MailerSendgridExporterConfigSchema,
  MailerSettingsSchema,
  MappingSettingsSchema,
  OutageSchema,
  OutageStrategySchema,
  PassThroughSchema,
  PatchSchema,
  PulsarDataExporterConfigSchema,
  QuotasSchema,
  RSAlgoSettingsSchema,
  RedirectionSettingsSchema,
  RefJwtVerifierSchema,
  ScriptSchema,
  ScriptCompilationErrorSchema,
  ScriptCompilationResultSchema,
  ServiceSchema,
  SignSchema,
  SnowMonkeyConfigSchema,
  StatsSchema,
  StatsdConfigSchema,
  TargetSchema,
  TransformSchema,
  TransformSettingsSchema,
  ValidationAuthoritySchema,
  VerificationSettingsSchema,
  WebhookSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Auth0Config: Auth0ConfigSchema,
    BadResponse: BadResponseSchema,
    BadResponsesFaultConfig: BadResponsesFaultConfigSchema,
    Canary: CanarySchema,
    Certificate: CertificateSchema,
    ChaosConfig: ChaosConfigSchema,
    CleverSettings: CleverSettingsSchema,
    ClientConfig: ClientConfigSchema,
    ConsoleDataExporterConfig: ConsoleDataExporterConfigSchema,
    CorsSettings: CorsSettingsSchema,
    CustomDataExporterConfig: CustomDataExporterConfigSchema,
    DataExporterConfig: DataExporterConfigSchema,
    Deleted: DeletedSchema,
    Done: DoneSchema,
    ESAlgoSettings: ESAlgoSettingsSchema,
    ElasticConfig: ElasticConfigSchema,
    ErrorTemplate: ErrorTemplateSchema,
    ExposedApi: ExposedApiSchema,
    FileDataExporterConfig: FileDataExporterConfigSchema,
    Filtering: FilteringSchema,
    GenericOauth2ModuleConfig: GenericOauth2ModuleConfigSchema,
    GlobalConfig: GlobalConfigSchema,
    GlobalJwtVerifier: GlobalJwtVerifierSchema,
    Group: GroupSchema,
    Gzip: GzipSchema,
    HSAlgoSettings: HSAlgoSettingsSchema,
    HealthCheck: HealthCheckSchema,
    ImportExport: ImportExportSchema,
    ImportExportStats: ImportExportStatsSchema,
    InCookie: InCookieSchema,
    InHeader: InHeaderSchema,
    InMemoryAuthModuleConfig: InMemoryAuthModuleConfigSchema,
    InMemoryUser: InMemoryUserSchema,
    InQueryParam: InQueryParamSchema,
    IpFiltering: IpFilteringSchema,
    JWKSAlgoSettings: JWKSAlgoSettingsSchema,
    KafkaConfig: KafkaConfigSchema,
    LargeRequestFaultConfig: LargeRequestFaultConfigSchema,
    LargeResponseFaultConfig: LargeResponseFaultConfigSchema,
    LatencyInjectionFaultConfig: LatencyInjectionFaultConfigSchema,
    LdapAuthModuleConfig: LdapAuthModuleConfigSchema,
    LocalJwtVerifier: LocalJwtVerifierSchema,
    Location: LocationSchema,
    MailerConsoleExporterConfig: MailerConsoleExporterConfigSchema,
    MailerGenericExporterConfig: MailerGenericExporterConfigSchema,
    MailerMailgunExporterConfig: MailerMailgunExporterConfigSchema,
    MailerMailjetExporterConfig: MailerMailjetExporterConfigSchema,
    MailerSendgridExporterConfig: MailerSendgridExporterConfigSchema,
    MailerSettings: MailerSettingsSchema,
    MappingSettings: MappingSettingsSchema,
    Outage: OutageSchema,
    OutageStrategy: OutageStrategySchema,
    PassThrough: PassThroughSchema,
    Patch: PatchSchema,
    PulsarDataExporterConfig: PulsarDataExporterConfigSchema,
    Quotas: QuotasSchema,
    RSAlgoSettings: RSAlgoSettingsSchema,
    RedirectionSettings: RedirectionSettingsSchema,
    RefJwtVerifier: RefJwtVerifierSchema,
    Script: ScriptSchema,
    ScriptCompilationError: ScriptCompilationErrorSchema,
    ScriptCompilationResult: ScriptCompilationResultSchema,
    Service: ServiceSchema,
    Sign: SignSchema,
    SnowMonkeyConfig: SnowMonkeyConfigSchema,
    Stats: StatsSchema,
    StatsdConfig: StatsdConfigSchema,
    Target: TargetSchema,
    Transform: TransformSchema,
    TransformSettings: TransformSettingsSchema,
    ValidationAuthority: ValidationAuthoritySchema,
    VerificationSettings: VerificationSettingsSchema,
    Webhook: WebhookSchema,
  })
  .get('/api/apikeys', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.allApiKeysResponse200, 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Get all api keys',
      description: 'Get all api keys',
      operationId: 'allApiKeys',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/auths', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.findAllGlobalAuthModulesResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['auth-config'],
      summary: 'Get all global auth. module configs',
      description: 'Get all global auth. module configs',
      operationId: 'findAllGlobalAuthModules',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/auths', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.createGlobalAuthModuleBody,
    response: {
      200: ApiModel.createGlobalAuthModuleResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['auth-config'],
      summary: 'Create one global auth. module config',
      description: 'Create one global auth. module config',
      operationId: 'createGlobalAuthModule',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/auths/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.findGlobalAuthModuleByIdParams,
    response: {
      200: ApiModel.findGlobalAuthModuleByIdResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['auth-config'],
      summary: 'Get one global auth. module configs',
      description: 'Get one global auth. module configs',
      operationId: 'findGlobalAuthModuleById',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/auths/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGlobalAuthModuleParams,
    body: ApiModel.updateGlobalAuthModuleBody,
    response: {
      200: ApiModel.updateGlobalAuthModuleResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['auth-config'],
      summary: 'Update one global auth. module config',
      description: 'Update one global auth. module config',
      operationId: 'updateGlobalAuthModule',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/auths/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGlobalAuthModuleParams,
    response: { 200: 'Deleted', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['auth-config'],
      summary: 'Delete one global auth. module config',
      description: 'Delete one global auth. module config',
      operationId: 'deleteGlobalAuthModule',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/auths/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchGlobalAuthModuleParams,
    body: 'Patch',
    response: {
      200: ApiModel.patchGlobalAuthModuleResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['auth-config'],
      summary: 'Update one global auth. module config',
      description: 'Update one global auth. module config',
      operationId: 'patchGlobalAuthModule',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/certificates', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.allCertsResponse200, 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['certificates'],
      summary: 'Get all certificates',
      description: 'Get all certificates',
      operationId: 'allCerts',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/certificates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Certificate',
    response: { 200: 'Certificate', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['certificates'],
      summary: 'Create one certificate',
      description: 'Create one certificate',
      operationId: 'createCert',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/certificates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.oneCertParams,
    response: { 200: 'Certificate', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['certificates'],
      summary: 'Get one certificate by id',
      description: 'Get one certificate by id',
      operationId: 'oneCert',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/certificates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putCertParams,
    body: 'Certificate',
    response: { 200: 'Certificate', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['certificates'],
      summary: 'Update one certificate by id',
      description: 'Update one certificate by id',
      operationId: 'putCert',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/certificates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCertParams,
    response: { 200: 'Deleted', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['certificates'],
      summary: 'Delete one certificate by id',
      description: 'Delete one certificate by id',
      operationId: 'deleteCert',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/certificates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCertParams,
    body: 'Patch',
    response: { 200: 'Certificate', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['certificates'],
      summary: 'Update one certificate by id',
      description: 'Update one certificate by id',
      operationId: 'patchCert',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/client-validators', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.findAllClientValidatorsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['validation-authorities'],
      summary: 'Get all validation authoritiess',
      description: 'Get all validation authoritiess',
      operationId: 'findAllClientValidators',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/client-validators', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ValidationAuthority',
    response: { 200: 'ValidationAuthority', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['validation-authorities'],
      summary: 'Create one validation authorities',
      description: 'Create one validation authorities',
      operationId: 'createClientValidator',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/client-validators/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.findClientValidatorByIdParams,
    response: { 200: 'ValidationAuthority', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['validation-authorities'],
      summary: 'Get one validation authorities by id',
      description: 'Get one validation authorities by id',
      operationId: 'findClientValidatorById',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/client-validators/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateClientValidatorParams,
    body: 'ValidationAuthority',
    response: { 200: 'ValidationAuthority', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['validation-authorities'],
      summary: 'Update one validation authorities by id',
      description: 'Update one validation authorities by id',
      operationId: 'updateClientValidator',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/client-validators/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteClientValidatorParams,
    response: { 200: 'Deleted', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['validation-authorities'],
      summary: 'Delete one validation authorities by id',
      description: 'Delete one validation authorities by id',
      operationId: 'deleteClientValidator',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/client-validators/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchClientValidatorParams,
    body: 'Patch',
    response: { 200: 'ValidationAuthority', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['validation-authorities'],
      summary: 'Update one validation authorities by id',
      description: 'Update one validation authorities by id',
      operationId: 'patchClientValidator',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/data-exporter-configs', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.findAllDataExportersResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['data-exporter-configs'],
      summary: 'Get all data exporter configs',
      description: 'Get all data exporter configs',
      operationId: 'findAllDataExporters',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/data-exporter-configs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataExporterConfig',
    response: { 200: 'DataExporterConfig', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['data-exporter-configs'],
      summary: 'Create a new data exporter config',
      description: 'Create a new data exporter config',
      operationId: 'createDataExporterConfig',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/data-exporter-configs/_bulk', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.updateBulkDataExporterConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['data-exporter-configs'],
      summary: 'Update a data exporter configs',
      description: 'Update a data exporter configs',
      operationId: 'updateBulkDataExporterConfig',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/data-exporter-configs/_bulk', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.createBulkDataExporterConfigsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['data-exporter-configs'],
      summary: 'Create a new data exporter configs',
      description: 'Create a new data exporter configs',
      operationId: 'createBulkDataExporterConfigs',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/data-exporter-configs/_bulk', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.deletebulkDataExporterConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['data-exporter-configs'],
      summary: 'Delete a data exporter config',
      description: 'Delete a data exporter config',
      operationId: 'deletebulkDataExporterConfig',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/data-exporter-configs/_bulk', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.patchBulkDataExporterConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['data-exporter-configs'],
      summary: 'Update a data exporter configs with a diff',
      description: 'Update a data exporter configs with a diff',
      operationId: 'patchBulkDataExporterConfig',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/data-exporter-configs/_template', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DataExporterTemplateQuery,
    response: { 200: 'DataExporterConfig', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['data-exporter-configs'],
      summary: 'Get all data exporter configs',
      description: 'Get all data exporter configs',
      operationId: 'DataExporterTemplate',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/data-exporter-configs/:dataExporterConfigId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.findDataExporterConfigByIdParams,
    response: { 200: 'DataExporterConfig', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['data-exporter-configs'],
      summary: 'Get a data exporter config',
      description: 'Get a data exporter config',
      operationId: 'findDataExporterConfigById',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/data-exporter-configs/:dataExporterConfigId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateDataExporterConfigParams,
    body: 'DataExporterConfig',
    response: { 200: 'DataExporterConfig', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['data-exporter-configs'],
      summary: 'Update a data exporter config',
      description: 'Update a data exporter config',
      operationId: 'updateDataExporterConfig',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/data-exporter-configs/:dataExporterConfigId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteDataExporterConfigParams,
    response: { 200: 'Deleted', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['data-exporter-configs'],
      summary: 'Delete a data exporter config',
      description: 'Delete a data exporter config',
      operationId: 'deleteDataExporterConfig',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/data-exporter-configs/:dataExporterConfigId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchDataExporterConfigParams,
    body: 'Patch',
    response: { 200: 'DataExporterConfig', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['data-exporter-configs'],
      summary: 'Update a data exporter config with a diff',
      description: 'Update a data exporter config with a diff',
      operationId: 'patchDataExporterConfig',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/globalconfig', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GlobalConfig', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['configuration'],
      summary: 'Get the full configuration of Otoroshi',
      description: 'Get the full configuration of Otoroshi',
      operationId: 'globalConfig',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/globalconfig', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GlobalConfig',
    response: { 200: 'GlobalConfig', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['configuration'],
      summary: 'Update the global configuration',
      description: 'Update the global configuration',
      operationId: 'putGlobalConfig',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/globalconfig', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Patch',
    response: { 200: 'GlobalConfig', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['configuration'],
      summary: 'Update the global configuration with a diff',
      description: 'Update the global configuration with a diff',
      operationId: 'patchGlobalConfig',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/groups', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.allServiceGroupsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['groups'],
      summary: 'Get all service groups',
      description: 'Get all service groups',
      operationId: 'allServiceGroups',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Group',
    response: { 200: 'Group', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['groups'],
      summary: 'Create a new service group',
      description: 'Create a new service group',
      operationId: 'createGroup',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/groups/:serviceGroupId/apikeys', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiKeysFromGroupParams,
    response: {
      200: ApiModel.apiKeysFromGroupResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['apikeys'],
      summary: 'Get all api keys for the group of a service',
      description: 'Get all api keys for the group of a service',
      operationId: 'apiKeysFromGroup',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/groups/:serviceGroupId/apikeys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createApiKeyFromGroupParams,
    body: 'ApiKey',
    response: { 200: 'ApiKey', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Create a new api key for a group',
      description: 'Create a new api key for a group',
      operationId: 'createApiKeyFromGroup',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/groups/:serviceGroupId/apikeys/:clientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiKeyFromGroupParams,
    response: { 200: 'ApiKey', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Get an api key',
      description: 'Get an api key for a specified service group',
      operationId: 'apiKeyFromGroup',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/groups/:serviceGroupId/apikeys/:clientId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateApiKeyFromGroupParams,
    body: 'ApiKey',
    response: { 200: 'ApiKey', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Update an api key',
      description: 'Update an api key for a specified service group',
      operationId: 'updateApiKeyFromGroup',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/groups/:serviceGroupId/apikeys/:clientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiKeyFromGroupParams,
    response: { 200: 'Deleted', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Delete an api key',
      description: 'Delete an api key for a specified service group',
      operationId: 'deleteApiKeyFromGroup',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/groups/:serviceGroupId/apikeys/:clientId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiKeyFromGroupParams,
    body: 'Patch',
    response: { 200: 'ApiKey', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Update an api key with a diff',
      description: 'Update an api key for a specified service descriptor with a diff',
      operationId: 'patchApiKeyFromGroup',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/groups/:serviceGroupId/apikeys/:clientId/quotas', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiKeyFromGroupQuotasParams,
    response: { 200: 'Quotas', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Get the quota state of an api key',
      description: 'Get the quota state of an api key',
      operationId: 'apiKeyFromGroupQuotas',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/groups/:serviceGroupId/apikeys/:clientId/quotas', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetApiKeyFromGroupQuotasParams,
    response: { 200: 'Quotas', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Reset the quota state of an api key',
      description: 'Reset the quota state of an api key',
      operationId: 'resetApiKeyFromGroupQuotas',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/groups/:serviceGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.serviceGroupParams,
    response: { 200: 'Group', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['groups'],
      summary: 'Get a service group',
      description: 'Get a service group',
      operationId: 'serviceGroup',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/groups/:serviceGroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupParams,
    body: 'Group',
    response: { 200: 'Group', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['groups'],
      summary: 'Update a service group',
      description: 'Update a service group',
      operationId: 'updateGroup',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/groups/:serviceGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupParams,
    response: { 200: 'Deleted', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['groups'],
      summary: 'Delete a service group',
      description: 'Delete a service group',
      operationId: 'deleteGroup',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/groups/:serviceGroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchGroupParams,
    body: 'Patch',
    response: { 200: 'Group', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['groups'],
      summary: 'Update a service group with a diff',
      description: 'Update a service group with a diff',
      operationId: 'patchGroup',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/groups/:serviceGroupId/services', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.serviceGroupServicesParams,
    response: {
      200: ApiModel.serviceGroupServicesResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['services'],
      summary: 'Get all services descriptor for a group',
      description: 'Get all services descriptor for a group',
      operationId: 'serviceGroupServices',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportExport',
    response: { 200: 'Done', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['import'],
      summary: 'Import the full state of Otoroshi as a file',
      description: 'Import the full state of Otoroshi as a file',
      operationId: 'fullImportFromFile',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/live', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Stats', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Get global otoroshi stats',
      description: 'Get global otoroshi stats',
      operationId: 'globalLiveStats',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/live/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.serviceLiveStatsParams,
    response: { 200: 'Stats', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Get live feed of otoroshi stats',
      description: 'Get live feed of global otoroshi stats (global) or for a service {id}',
      operationId: 'serviceLiveStats',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/otoroshi.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ImportExport', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['import'],
      summary: 'Export the full state of Otoroshi',
      description: 'Export the full state of Otoroshi',
      operationId: 'fullExport',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/otoroshi.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportExport',
    response: { 200: 'Done', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['import'],
      summary: 'Import the full state of Otoroshi',
      description: 'Import the full state of Otoroshi',
      operationId: 'fullImport',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/scripts', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.findAllScriptsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['scripts'],
      summary: 'Get all scripts',
      description: 'Get all scripts',
      operationId: 'findAllScripts',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/scripts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Script',
    response: { 200: 'Script', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['scripts'],
      summary: 'Create a new script',
      description: 'Create a new script',
      operationId: 'createScript',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/scripts/_compile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Script',
    response: { 200: 'ScriptCompilationResult', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['scripts'],
      summary: 'Compile a script',
      description: 'Compile a script',
      operationId: 'compileScript',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/scripts/:scriptId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.findScriptByIdParams,
    response: { 200: 'Script', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['scripts'],
      summary: 'Get a script',
      description: 'Get a script',
      operationId: 'findScriptById',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/scripts/:scriptId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateScriptParams,
    body: 'Script',
    response: { 200: 'Script', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['scripts'],
      summary: 'Update a script',
      description: 'Update a script',
      operationId: 'updateScript',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/scripts/:scriptId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteScriptParams,
    response: { 200: 'Deleted', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['scripts'],
      summary: 'Delete a script',
      description: 'Delete a script',
      operationId: 'deleteScript',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/scripts/:scriptId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchScriptParams,
    body: 'Patch',
    response: { 200: 'Script', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['scripts'],
      summary: 'Update a script with a diff',
      description: 'Update a script with a diff',
      operationId: 'patchScript',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/services', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.allServicesResponse200, 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['services'],
      summary: 'Get all services',
      description: 'Get all services',
      operationId: 'allServices',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/services', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Service',
    response: { 200: 'Service', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['services'],
      summary: 'Create a new service descriptor',
      description: 'Create a new service descriptor',
      operationId: 'createService',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/services/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.serviceParams,
    response: { 200: 'Service', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['services'],
      summary: 'Get a service descriptor',
      description: 'Get a service descriptor',
      operationId: 'service',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/services/:serviceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateServiceParams,
    body: 'Service',
    response: { 200: 'Service', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['services'],
      summary: 'Update a service descriptor',
      description: 'Update a service descriptor',
      operationId: 'updateService',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/services/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteServiceParams,
    response: { 200: 'Deleted', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['services'],
      summary: 'Delete a service descriptor',
      description: 'Delete a service descriptor',
      operationId: 'deleteService',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/services/:serviceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchServiceParams,
    body: 'Patch',
    response: { 200: 'Service', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['services'],
      summary: 'Update a service descriptor with a diff',
      description: 'Update a service descriptor with a diff',
      operationId: 'patchService',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/services/:serviceId/apikeys', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiKeysParams,
    response: { 200: ApiModel.apiKeysResponse200, 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Get all api keys for the group of a service',
      description: 'Get all api keys for the group of a service',
      operationId: 'apiKeys',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/services/:serviceId/apikeys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createApiKeyParams,
    body: 'ApiKey',
    response: { 200: 'ApiKey', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Create a new api key for a service',
      operationId: 'createApiKey',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/services/:serviceId/apikeys/:clientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiKeyParams,
    response: { 200: 'ApiKey', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Get an api key',
      description: 'Get an api key for a specified service descriptor',
      operationId: 'apiKey',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/services/:serviceId/apikeys/:clientId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateApiKeyParams,
    body: 'ApiKey',
    response: { 200: 'ApiKey', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Update an api key',
      description: 'Update an api key for a specified service descriptor',
      operationId: 'updateApiKey',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/services/:serviceId/apikeys/:clientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiKeyParams,
    response: { 200: 'Deleted', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Delete an api key',
      description: 'Delete an api key for a specified service descriptor',
      operationId: 'deleteApiKey',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/services/:serviceId/apikeys/:clientId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiKeyParams,
    body: 'Patch',
    response: { 200: 'ApiKey', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Update an api key with a diff',
      description: 'Update an api key for a specified service descriptor with a diff',
      operationId: 'patchApiKey',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/services/:serviceId/apikeys/:clientId/group', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiKeyGroupParams,
    response: { 200: 'Group', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Get the group of an api key',
      description: 'Get the group of an api key',
      operationId: 'apiKeyGroup',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/services/:serviceId/apikeys/:clientId/quotas', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiKeyQuotasParams,
    response: { 200: 'Quotas', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Get the quota state of an api key',
      description: 'Get the quota state of an api key',
      operationId: 'apiKeyQuotas',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/services/:serviceId/apikeys/:clientId/quotas', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetApiKeyQuotasParams,
    response: { 200: 'Quotas', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apikeys'],
      summary: 'Reset the quota state of an api key',
      description: 'Reset the quota state of an api key',
      operationId: 'resetApiKeyQuotas',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/services/:serviceId/targets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.serviceTargetsParams,
    response: {
      200: ApiModel.serviceTargetsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['services'],
      summary: 'Get a service descriptor targets',
      description: 'Get a service descriptor targets',
      operationId: 'serviceTargets',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/services/:serviceId/targets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.serviceAddTargetParams,
    body: 'Target',
    response: {
      200: ApiModel.serviceAddTargetResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['services'],
      summary: 'Add a target to a service descriptor',
      description: 'Add a target to a service descriptor',
      operationId: 'serviceAddTarget',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/services/:serviceId/targets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.serviceDeleteTargetParams,
    response: {
      200: ApiModel.serviceDeleteTargetResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['services'],
      summary: 'Delete a service descriptor target',
      description: 'Delete a service descriptor target',
      operationId: 'serviceDeleteTarget',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/services/:serviceId/targets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateServiceTargetsParams,
    body: 'Patch',
    response: {
      200: ApiModel.updateServiceTargetsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['services'],
      summary: 'Update a service descriptor targets',
      description: 'Update a service descriptor targets',
      operationId: 'updateServiceTargets',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/services/:serviceId/template', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.serviceTemplateParams,
    response: { 200: 'ErrorTemplate', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['services'],
      summary: 'Get a service descriptor error template',
      description: 'Get a service descriptor error template',
      operationId: 'serviceTemplate',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/services/:serviceId/template', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateServiceTemplateParams,
    body: 'ErrorTemplate',
    response: { 200: 'ErrorTemplate', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['services'],
      summary: 'Update an error template to a service descriptor',
      description: 'Update an error template to a service descriptor',
      operationId: 'updateServiceTemplate',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/services/:serviceId/template', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createServiceTemplateParams,
    body: 'ErrorTemplate',
    response: { 200: 'ErrorTemplate', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['services'],
      summary: 'Create a service descriptor error template',
      description: 'Update a service descriptor targets',
      operationId: 'createServiceTemplate',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/services/:serviceId/template', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteServiceTemplateParams,
    response: { 200: 'Deleted', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['services'],
      summary: 'Delete a service descriptor error template',
      description: 'Delete a service descriptor error template',
      operationId: 'deleteServiceTemplate',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/snowmonkey/_start', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Done', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['snowmonkey'],
      summary: 'Start the Snow Monkey',
      description: 'Start the Snow Monkey',
      operationId: 'startSnowMonkey',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/snowmonkey/_stop', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Done', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['snowmonkey'],
      summary: 'Stop the Snow Monkey',
      description: 'Stop the Snow Monkey',
      operationId: 'stopSnowMonkey',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/snowmonkey/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SnowMonkeyConfig', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['snowmonkey'],
      summary: 'Get current Snow Monkey config',
      description: 'Get current Snow Monkey config',
      operationId: 'getSnowMonkeyConfig',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/snowmonkey/config', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Group',
    response: { 200: 'SnowMonkeyConfig', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['snowmonkey'],
      summary: 'Update current Snow Monkey config',
      description: 'Update current Snow Monkey config',
      operationId: 'updateSnowMonkey',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/snowmonkey/config', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Group',
    response: { 200: 'SnowMonkeyConfig', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['snowmonkey'],
      summary: 'Update current Snow Monkey config',
      description: 'Update current Snow Monkey config',
      operationId: 'patchSnowMonkey',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/snowmonkey/outages', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getSnowMonkeyOutagesResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['snowmonkey'],
      summary: 'Get all current Snow Monkey ourages',
      description: 'Get all current Snow Monkey ourages',
      operationId: 'getSnowMonkeyOutages',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/snowmonkey/outages', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Done', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['snowmonkey'],
      summary: 'Reset Snow Monkey Outages for the day',
      description: 'Reset Snow Monkey Outages for the day',
      operationId: 'resetSnowMonkey',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/verifiers', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.findAllGlobalJwtVerifiersResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['jwt-verifiers'],
      summary: 'Get all global JWT verifiers',
      description: 'Get all global JWT verifiers',
      operationId: 'findAllGlobalJwtVerifiers',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .post('/api/verifiers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GlobalJwtVerifier',
    response: { 200: 'GlobalJwtVerifier', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['jwt-verifiers'],
      summary: 'Create one global JWT verifiers',
      description: 'Create one global JWT verifiers',
      operationId: 'createGlobalJwtVerifier',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .get('/api/verifiers/:verifierId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.findGlobalJwtVerifiersByIdParams,
    response: { 200: 'GlobalJwtVerifier', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['jwt-verifiers'],
      summary: 'Get one global JWT verifiers',
      description: 'Get one global JWT verifiers',
      operationId: 'findGlobalJwtVerifiersById',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .put('/api/verifiers/:verifierId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGlobalJwtVerifierParams,
    body: 'GlobalJwtVerifier',
    response: { 200: 'GlobalJwtVerifier', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['jwt-verifiers'],
      summary: 'Update one global JWT verifiers',
      description: 'Update one global JWT verifiers',
      operationId: 'updateGlobalJwtVerifier',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .delete('/api/verifiers/:verifierId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGlobalJwtVerifierParams,
    response: { 200: 'Deleted', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['jwt-verifiers'],
      summary: 'Delete one global JWT verifiers',
      description: 'Delete one global JWT verifiers',
      operationId: 'deleteGlobalJwtVerifier',
      security: [{ otoroshi_auth: [] }],
    },
  })
  .patch('/api/verifiers/:verifierId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchGlobalJwtVerifierParams,
    body: 'Patch',
    response: { 200: 'GlobalJwtVerifier', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['jwt-verifiers'],
      summary: 'Update one global JWT verifiers',
      description: 'Update one global JWT verifiers',
      operationId: 'patchGlobalJwtVerifier',
      security: [{ otoroshi_auth: [] }],
    },
  })
