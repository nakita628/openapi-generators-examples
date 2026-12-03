import { Elysia } from 'elysia'
import {
  ApiSchema,
  AuthProviderSchema,
  AuthRequirementSchema,
  AuthenticationSchema,
  AuthenticationRuleSchema,
  BatchEnableServicesRequestSchema,
  ConsumerQuotaLimitSchema,
  ConsumerQuotaMetricSchema,
  DocumentationSchema,
  DocumentationRuleSchema,
  EndpointSchema,
  ImportAdminOverridesRequestSchema,
  ImportConsumerOverridesRequestSchema,
  JwtLocationSchema,
  LabelDescriptorSchema,
  ListAdminOverridesResponseSchema,
  ListConsumerOverridesResponseSchema,
  ListConsumerQuotaMetricsResponseSchema,
  ListOperationsResponseSchema,
  ListServicesResponseSchema,
  MethodSchema,
  MetricRuleSchema,
  MixinSchema,
  MonitoredResourceDescriptorSchema,
  MonitoringSchema,
  MonitoringDestinationSchema,
  OAuthRequirementsSchema,
  OperationSchema,
  OptionSchema,
  OverrideInlineSourceSchema,
  PageSchema,
  QuotaSchema,
  QuotaBucketSchema,
  QuotaLimitSchema,
  QuotaOverrideSchema,
  ServiceSchema,
  ServiceConfigSchema,
  SourceContextSchema,
  StatusSchema,
  UsageSchema,
  UsageRuleSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    Api: ApiSchema,
    AuthProvider: AuthProviderSchema,
    AuthRequirement: AuthRequirementSchema,
    Authentication: AuthenticationSchema,
    AuthenticationRule: AuthenticationRuleSchema,
    BatchEnableServicesRequest: BatchEnableServicesRequestSchema,
    ConsumerQuotaLimit: ConsumerQuotaLimitSchema,
    ConsumerQuotaMetric: ConsumerQuotaMetricSchema,
    Documentation: DocumentationSchema,
    DocumentationRule: DocumentationRuleSchema,
    Endpoint: EndpointSchema,
    ImportAdminOverridesRequest: ImportAdminOverridesRequestSchema,
    ImportConsumerOverridesRequest: ImportConsumerOverridesRequestSchema,
    JwtLocation: JwtLocationSchema,
    LabelDescriptor: LabelDescriptorSchema,
    ListAdminOverridesResponse: ListAdminOverridesResponseSchema,
    ListConsumerOverridesResponse: ListConsumerOverridesResponseSchema,
    ListConsumerQuotaMetricsResponse: ListConsumerQuotaMetricsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListServicesResponse: ListServicesResponseSchema,
    Method: MethodSchema,
    MetricRule: MetricRuleSchema,
    Mixin: MixinSchema,
    MonitoredResourceDescriptor: MonitoredResourceDescriptorSchema,
    Monitoring: MonitoringSchema,
    MonitoringDestination: MonitoringDestinationSchema,
    OAuthRequirements: OAuthRequirementsSchema,
    Operation: OperationSchema,
    Option: OptionSchema,
    OverrideInlineSource: OverrideInlineSourceSchema,
    Page: PageSchema,
    Quota: QuotaSchema,
    QuotaBucket: QuotaBucketSchema,
    QuotaLimit: QuotaLimitSchema,
    QuotaOverride: QuotaOverrideSchema,
    Service: ServiceSchema,
    ServiceConfig: ServiceConfigSchema,
    SourceContext: SourceContextSchema,
    Status: StatusSchema,
    Usage: UsageSchema,
    UsageRule: UsageRuleSchema,
  })
  .get('/v1beta1/operations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.serviceusageOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['operations'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'serviceusage.operations.list',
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
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsGetParams,
    query: V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsGetQuery,
    response: { 200: 'ConsumerQuotaLimit' },
    detail: {
      tags: ['services'],
      description: 'Retrieves a summary of quota information for a specific quota limit.',
      operationId: 'serviceusage.services.consumerQuotaMetrics.limits.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsConsumerOverridesDeleteParams,
    query: V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsConsumerOverridesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description: 'Deletes a consumer override.',
      operationId: 'serviceusage.services.consumerQuotaMetrics.limits.consumerOverrides.delete',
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
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsConsumerOverridesPatchParams,
    query: V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsConsumerOverridesPatchQuery,
    body: 'QuotaOverride',
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description: 'Updates a consumer override.',
      operationId: 'serviceusage.services.consumerQuotaMetrics.limits.consumerOverrides.patch',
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
  .get('/v1beta1/:parent/adminOverrides', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsAdminOverridesListParams,
    query: V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsAdminOverridesListQuery,
    response: { 200: 'ListAdminOverridesResponse' },
    detail: {
      tags: ['services'],
      description: 'Lists all admin overrides on this limit.',
      operationId: 'serviceusage.services.consumerQuotaMetrics.limits.adminOverrides.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/adminOverrides', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsAdminOverridesCreateParams,
    query: V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsAdminOverridesCreateQuery,
    body: 'QuotaOverride',
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description:
        'Creates an admin override. An admin override is applied by an administrator of a parent folder or parent organization of the consumer receiving the override. An admin override is intended to limit the amount of quota the consumer can use out of the total quota pool allocated to all children of the folder or organization.',
      operationId: 'serviceusage.services.consumerQuotaMetrics.limits.adminOverrides.create',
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
  .get('/v1beta1/:parent/consumerOverrides', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsConsumerOverridesListParams,
    query: V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsConsumerOverridesListQuery,
    response: { 200: 'ListConsumerOverridesResponse' },
    detail: {
      tags: ['services'],
      description: 'Lists all consumer overrides on this limit.',
      operationId: 'serviceusage.services.consumerQuotaMetrics.limits.consumerOverrides.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/consumerOverrides', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsConsumerOverridesCreateParams,
    query: V1beta1Model.serviceusageServicesConsumerQuotaMetricsLimitsConsumerOverridesCreateQuery,
    body: 'QuotaOverride',
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description:
        'Creates a consumer override. A consumer override is applied to the consumer on its own authority to limit its own quota usage. Consumer overrides cannot be used to grant more quota than would be allowed by admin overrides, producer overrides, or the default limit of the service.',
      operationId: 'serviceusage.services.consumerQuotaMetrics.limits.consumerOverrides.create',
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
  .get('/v1beta1/:parent/consumerQuotaMetrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.serviceusageServicesConsumerQuotaMetricsListParams,
    query: V1beta1Model.serviceusageServicesConsumerQuotaMetricsListQuery,
    response: { 200: 'ListConsumerQuotaMetricsResponse' },
    detail: {
      tags: ['services'],
      description:
        'Retrieves a summary of all quota information visible to the service consumer, organized by service metric. Each metric includes information about all of its defined limits. Each limit includes the limit configuration (quota unit, preciseness, default value), the current effective limit value, and all of the overrides applied to the limit.',
      operationId: 'serviceusage.services.consumerQuotaMetrics.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post(
    '/v1beta1/:parent/consumerQuotaMetrics:importAdminOverrides',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.serviceusageServicesConsumerQuotaMetricsImportAdminOverridesParams,
      query: V1beta1Model.serviceusageServicesConsumerQuotaMetricsImportAdminOverridesQuery,
      body: 'ImportAdminOverridesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['services'],
        description:
          'Creates or updates multiple admin overrides atomically, all on the same consumer, but on many different metrics or limits. The name field in the quota override message should not be set.',
        operationId: 'serviceusage.services.consumerQuotaMetrics.importAdminOverrides',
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
    },
  )
  .post(
    '/v1beta1/:parent/consumerQuotaMetrics:importConsumerOverrides',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.serviceusageServicesConsumerQuotaMetricsImportConsumerOverridesParams,
      query: V1beta1Model.serviceusageServicesConsumerQuotaMetricsImportConsumerOverridesQuery,
      body: 'ImportConsumerOverridesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['services'],
        description:
          'Creates or updates multiple consumer overrides atomically, all on the same consumer, but on many different metrics or limits. The name field in the quota override message should not be set.',
        operationId: 'serviceusage.services.consumerQuotaMetrics.importConsumerOverrides',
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
    },
  )
  .get('/v1beta1/:parent/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.serviceusageServicesListParams,
    query: V1beta1Model.serviceusageServicesListQuery,
    response: { 200: 'ListServicesResponse' },
    detail: {
      tags: ['services'],
      description:
        'Lists all services available to the specified project, and the current state of those services with respect to the project. The list includes all public services, all services for which the calling user has the `servicemanagement.services.bind` permission, and all services that have already been enabled on the project. The list can be filtered to only include services in a specific state, for example to only include services enabled on the project.',
      operationId: 'serviceusage.services.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/services:batchEnable', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.serviceusageServicesBatchEnableParams,
    query: V1beta1Model.serviceusageServicesBatchEnableQuery,
    body: 'BatchEnableServicesRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description:
        'Enables multiple services on a project. The operation is atomic: if enabling any service fails, then the entire batch fails, and no state changes occur. Operation response type: `google.protobuf.Empty`',
      operationId: 'serviceusage.services.batchEnable',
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
