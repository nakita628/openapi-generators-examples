import { Elysia } from 'elysia'
import {
  AdviceSchema,
  ApiSchema,
  AuthProviderSchema,
  AuthRequirementSchema,
  AuthenticationSchema,
  AuthenticationRuleSchema,
  BackendSchema,
  BackendRuleSchema,
  BillingSchema,
  BillingDestinationSchema,
  ChangeReportSchema,
  ClientLibrarySettingsSchema,
  CommonLanguageSettingsSchema,
  ConfigChangeSchema,
  ConfigFileSchema,
  ConfigSourceSchema,
  ContextSchema,
  ContextRuleSchema,
  ControlSchema,
  CppSettingsSchema,
  CustomErrorSchema,
  CustomErrorRuleSchema,
  CustomHttpPatternSchema,
  DeleteServiceStrategySchema,
  DiagnosticSchema,
  DocumentationSchema,
  DocumentationRuleSchema,
  DotnetSettingsSchema,
  EndpointSchema,
  EnumSchema,
  EnumValueSchema,
  FieldSchema,
  GenerateConfigReportRequestSchema,
  GenerateConfigReportResponseSchema,
  GoSettingsSchema,
  HttpSchema,
  HttpRuleSchema,
  JavaSettingsSchema,
  JwtLocationSchema,
  LabelDescriptorSchema,
  ListOperationsResponseSchema,
  ListServiceConfigsResponseSchema,
  ListServiceRolloutsResponseSchema,
  ListServicesResponseSchema,
  LogDescriptorSchema,
  LoggingSchema,
  LoggingDestinationSchema,
  LongRunningSchema,
  ManagedServiceSchema,
  MethodSchema,
  MethodSettingsSchema,
  MetricDescriptorSchema,
  MetricDescriptorMetadataSchema,
  MetricRuleSchema,
  MixinSchema,
  MonitoredResourceDescriptorSchema,
  MonitoringSchema,
  MonitoringDestinationSchema,
  NodeSettingsSchema,
  OAuthRequirementsSchema,
  OperationSchema,
  OptionSchema,
  PageSchema,
  PhpSettingsSchema,
  PublishingSchema,
  PythonSettingsSchema,
  QuotaSchema,
  QuotaLimitSchema,
  RolloutSchema,
  RubySettingsSchema,
  ServiceSchema,
  SourceContextSchema,
  SourceInfoSchema,
  StatusSchema,
  SubmitConfigSourceRequestSchema,
  SystemParameterSchema,
  SystemParameterRuleSchema,
  SystemParametersSchema,
  TrafficPercentStrategySchema,
  TypeSchema,
  UsageSchema,
  UsageRuleSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Advice: AdviceSchema,
    Api: ApiSchema,
    AuthProvider: AuthProviderSchema,
    AuthRequirement: AuthRequirementSchema,
    Authentication: AuthenticationSchema,
    AuthenticationRule: AuthenticationRuleSchema,
    Backend: BackendSchema,
    BackendRule: BackendRuleSchema,
    Billing: BillingSchema,
    BillingDestination: BillingDestinationSchema,
    ChangeReport: ChangeReportSchema,
    ClientLibrarySettings: ClientLibrarySettingsSchema,
    CommonLanguageSettings: CommonLanguageSettingsSchema,
    ConfigChange: ConfigChangeSchema,
    ConfigFile: ConfigFileSchema,
    ConfigSource: ConfigSourceSchema,
    Context: ContextSchema,
    ContextRule: ContextRuleSchema,
    Control: ControlSchema,
    CppSettings: CppSettingsSchema,
    CustomError: CustomErrorSchema,
    CustomErrorRule: CustomErrorRuleSchema,
    CustomHttpPattern: CustomHttpPatternSchema,
    DeleteServiceStrategy: DeleteServiceStrategySchema,
    Diagnostic: DiagnosticSchema,
    Documentation: DocumentationSchema,
    DocumentationRule: DocumentationRuleSchema,
    DotnetSettings: DotnetSettingsSchema,
    Endpoint: EndpointSchema,
    Enum: EnumSchema,
    EnumValue: EnumValueSchema,
    Field: FieldSchema,
    GenerateConfigReportRequest: GenerateConfigReportRequestSchema,
    GenerateConfigReportResponse: GenerateConfigReportResponseSchema,
    GoSettings: GoSettingsSchema,
    Http: HttpSchema,
    HttpRule: HttpRuleSchema,
    JavaSettings: JavaSettingsSchema,
    JwtLocation: JwtLocationSchema,
    LabelDescriptor: LabelDescriptorSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListServiceConfigsResponse: ListServiceConfigsResponseSchema,
    ListServiceRolloutsResponse: ListServiceRolloutsResponseSchema,
    ListServicesResponse: ListServicesResponseSchema,
    LogDescriptor: LogDescriptorSchema,
    Logging: LoggingSchema,
    LoggingDestination: LoggingDestinationSchema,
    LongRunning: LongRunningSchema,
    ManagedService: ManagedServiceSchema,
    Method: MethodSchema,
    MethodSettings: MethodSettingsSchema,
    MetricDescriptor: MetricDescriptorSchema,
    MetricDescriptorMetadata: MetricDescriptorMetadataSchema,
    MetricRule: MetricRuleSchema,
    Mixin: MixinSchema,
    MonitoredResourceDescriptor: MonitoredResourceDescriptorSchema,
    Monitoring: MonitoringSchema,
    MonitoringDestination: MonitoringDestinationSchema,
    NodeSettings: NodeSettingsSchema,
    OAuthRequirements: OAuthRequirementsSchema,
    Operation: OperationSchema,
    Option: OptionSchema,
    Page: PageSchema,
    PhpSettings: PhpSettingsSchema,
    Publishing: PublishingSchema,
    PythonSettings: PythonSettingsSchema,
    Quota: QuotaSchema,
    QuotaLimit: QuotaLimitSchema,
    Rollout: RolloutSchema,
    RubySettings: RubySettingsSchema,
    Service: ServiceSchema,
    SourceContext: SourceContextSchema,
    SourceInfo: SourceInfoSchema,
    Status: StatusSchema,
    SubmitConfigSourceRequest: SubmitConfigSourceRequestSchema,
    SystemParameter: SystemParameterSchema,
    SystemParameterRule: SystemParameterRuleSchema,
    SystemParameters: SystemParametersSchema,
    TrafficPercentStrategy: TrafficPercentStrategySchema,
    Type: TypeSchema,
    Usage: UsageSchema,
    UsageRule: UsageRuleSchema,
  })
  .get('/v1/operations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.servicemanagementOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['operations'],
      description: 'Lists service operations that match the specified filter in the request.',
      operationId: 'servicemanagement.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
      ],
    },
  })
  .get('/v1/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.servicemanagementServicesListQuery,
    response: { 200: 'ListServicesResponse' },
    detail: {
      tags: ['services'],
      description:
        'Lists managed services. Returns all public services. For authenticated users, also returns all services the calling user has "servicemanagement.services.get" permission for.',
      operationId: 'servicemanagement.services.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management.readonly'],
        },
      ],
    },
  })
  .post('/v1/services', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.servicemanagementServicesCreateQuery,
    body: 'ManagedService',
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description:
        'Creates a new managed service. A managed service is immutable, and is subject to mandatory 30-day data retention. You cannot move a service or recreate it within 30 days after deletion. One producer project can own no more than 500 services. For security and reliability purposes, a production service should be hosted in a dedicated producer project. Operation',
      operationId: 'servicemanagement.services.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
      ],
    },
  })
  .get('/v1/services/:serviceName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.servicemanagementServicesGetParams,
    query: V1Model.servicemanagementServicesGetQuery,
    response: { 200: 'ManagedService' },
    detail: {
      tags: ['services'],
      description:
        'Gets a managed service. Authentication is required unless the service is public.',
      operationId: 'servicemanagement.services.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management.readonly'],
        },
      ],
    },
  })
  .delete('/v1/services/:serviceName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.servicemanagementServicesDeleteParams,
    query: V1Model.servicemanagementServicesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description:
        'Deletes a managed service. This method will change the service to the `Soft-Delete` state for 30 days. Within this period, service producers may call UndeleteService to restore the service. After 30 days, the service will be permanently deleted. Operation',
      operationId: 'servicemanagement.services.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
      ],
    },
  })
  .get('/v1/services/:serviceName/config', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.servicemanagementServicesGetConfigParams,
    query: V1Model.servicemanagementServicesGetConfigQuery,
    response: { 200: 'Service' },
    detail: {
      tags: ['services'],
      description: 'Gets a service configuration (version) for a managed service.',
      operationId: 'servicemanagement.services.getConfig',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management.readonly'],
        },
      ],
    },
  })
  .get('/v1/services/:serviceName/configs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.servicemanagementServicesConfigsListParams,
    query: V1Model.servicemanagementServicesConfigsListQuery,
    response: { 200: 'ListServiceConfigsResponse' },
    detail: {
      tags: ['services'],
      description:
        'Lists the history of the service configuration for a managed service, from the newest to the oldest.',
      operationId: 'servicemanagement.services.configs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management.readonly'],
        },
      ],
    },
  })
  .post('/v1/services/:serviceName/configs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.servicemanagementServicesConfigsCreateParams,
    query: V1Model.servicemanagementServicesConfigsCreateQuery,
    body: 'Service',
    response: { 200: 'Service' },
    detail: {
      tags: ['services'],
      description:
        'Creates a new service configuration (version) for a managed service. This method only stores the service configuration. To roll out the service configuration to backend systems please call CreateServiceRollout. Only the 100 most recent service configurations and ones referenced by existing rollouts are kept for each service. The rest will be deleted eventually.',
      operationId: 'servicemanagement.services.configs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
      ],
    },
  })
  .get('/v1/services/:serviceName/configs/:configId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.servicemanagementServicesConfigsGetParams,
    query: V1Model.servicemanagementServicesConfigsGetQuery,
    response: { 200: 'Service' },
    detail: {
      tags: ['services'],
      description: 'Gets a service configuration (version) for a managed service.',
      operationId: 'servicemanagement.services.configs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management.readonly'],
        },
      ],
    },
  })
  .post('/v1/services/:serviceName/configs:submit', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.servicemanagementServicesConfigsSubmitParams,
    query: V1Model.servicemanagementServicesConfigsSubmitQuery,
    body: 'SubmitConfigSourceRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description:
        'Creates a new service configuration (version) for a managed service based on user-supplied configuration source files (for example: OpenAPI Specification). This method stores the source configurations as well as the generated service configuration. To rollout the service configuration to other services, please call CreateServiceRollout. Only the 100 most recent configuration sources and ones referenced by existing service configurtions are kept for each service. The rest will be deleted eventually. Operation',
      operationId: 'servicemanagement.services.configs.submit',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
      ],
    },
  })
  .get('/v1/services/:serviceName/rollouts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.servicemanagementServicesRolloutsListParams,
    query: V1Model.servicemanagementServicesRolloutsListQuery,
    response: { 200: 'ListServiceRolloutsResponse' },
    detail: {
      tags: ['services'],
      description:
        'Lists the history of the service configuration rollouts for a managed service, from the newest to the oldest.',
      operationId: 'servicemanagement.services.rollouts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management.readonly'],
        },
      ],
    },
  })
  .post('/v1/services/:serviceName/rollouts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.servicemanagementServicesRolloutsCreateParams,
    query: V1Model.servicemanagementServicesRolloutsCreateQuery,
    body: 'Rollout',
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description:
        'Creates a new service configuration rollout. Based on rollout, the Google Service Management will roll out the service configurations to different backend services. For example, the logging configuration will be pushed to Google Cloud Logging. Please note that any previous pending and running Rollouts and associated Operations will be automatically cancelled so that the latest Rollout will not be blocked by previous Rollouts. Only the 100 most recent (in any state) and the last 10 successful (if not already part of the set of 100 most recent) rollouts are kept for each service. The rest will be deleted eventually. Operation',
      operationId: 'servicemanagement.services.rollouts.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
      ],
    },
  })
  .get('/v1/services/:serviceName/rollouts/:rolloutId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.servicemanagementServicesRolloutsGetParams,
    query: V1Model.servicemanagementServicesRolloutsGetQuery,
    response: { 200: 'Rollout' },
    detail: {
      tags: ['services'],
      description: 'Gets a service configuration rollout.',
      operationId: 'servicemanagement.services.rollouts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management.readonly'],
        },
      ],
    },
  })
  .post('/v1/services:generateConfigReport', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.servicemanagementServicesGenerateConfigReportQuery,
    body: 'GenerateConfigReportRequest',
    response: { 200: 'GenerateConfigReportResponse' },
    detail: {
      tags: ['services'],
      description:
        'Generates and returns a report (errors, warnings and changes from existing configurations) associated with GenerateConfigReportRequest.new_value If GenerateConfigReportRequest.old_value is specified, GenerateConfigReportRequest will contain a single ChangeReport based on the comparison between GenerateConfigReportRequest.new_value and GenerateConfigReportRequest.old_value. If GenerateConfigReportRequest.old_value is not specified, this method will compare GenerateConfigReportRequest.new_value with the last pushed service configuration.',
      operationId: 'servicemanagement.services.generateConfigReport',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
      ],
    },
  })
  .get('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.servicemanagementOperationsGetParams,
    query: V1Model.servicemanagementOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['operations'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'servicemanagement.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
      ],
    },
  })
