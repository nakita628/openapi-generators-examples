import { Elysia } from 'elysia'
import {
  OperationSchema,
  StatusSchema,
  V1Beta1ConsumerQuotaLimitSchema,
  V1Beta1ConsumerQuotaMetricSchema,
  V1Beta1ImportProducerOverridesRequestSchema,
  V1Beta1ListConsumerQuotaMetricsResponseSchema,
  V1Beta1ListProducerOverridesResponseSchema,
  V1Beta1OverrideInlineSourceSchema,
  V1Beta1QuotaBucketSchema,
  V1Beta1QuotaOverrideSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    Operation: OperationSchema,
    Status: StatusSchema,
    V1Beta1ConsumerQuotaLimit: V1Beta1ConsumerQuotaLimitSchema,
    V1Beta1ConsumerQuotaMetric: V1Beta1ConsumerQuotaMetricSchema,
    V1Beta1ImportProducerOverridesRequest: V1Beta1ImportProducerOverridesRequestSchema,
    V1Beta1ListConsumerQuotaMetricsResponse: V1Beta1ListConsumerQuotaMetricsResponseSchema,
    V1Beta1ListProducerOverridesResponse: V1Beta1ListProducerOverridesResponseSchema,
    V1Beta1OverrideInlineSource: V1Beta1OverrideInlineSourceSchema,
    V1Beta1QuotaBucket: V1Beta1QuotaBucketSchema,
    V1Beta1QuotaOverride: V1Beta1QuotaOverrideSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsLimitsGetParams,
    query: V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsLimitsGetQuery,
    response: { 200: 'V1Beta1ConsumerQuotaLimit' },
    detail: {
      tags: ['services'],
      description: 'Retrieves a summary of quota information for a specific quota limit.',
      operationId: 'serviceconsumermanagement.services.consumerQuotaMetrics.limits.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesDeleteParams,
    query:
      V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description: 'Deletes a producer override.',
      operationId:
        'serviceconsumermanagement.services.consumerQuotaMetrics.limits.producerOverrides.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesPatchParams,
    query:
      V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesPatchQuery,
    body: 'V1Beta1QuotaOverride',
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description: 'Updates a producer override.',
      operationId:
        'serviceconsumermanagement.services.consumerQuotaMetrics.limits.producerOverrides.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/consumerQuotaMetrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsListParams,
    query: V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsListQuery,
    response: { 200: 'V1Beta1ListConsumerQuotaMetricsResponse' },
    detail: {
      tags: ['services'],
      description:
        'Retrieves a summary of all quota information about this consumer that is visible to the service producer, for each quota metric defined by the service. Each metric includes information about all of its defined limits. Each limit includes the limit configuration (quota unit, preciseness, default value), the current effective limit value, and all of the overrides applied to the limit.',
      operationId: 'serviceconsumermanagement.services.consumerQuotaMetrics.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post(
    '/v1beta1/:parent/consumerQuotaMetrics:importProducerOverrides',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsImportProducerOverridesParams,
      query:
        V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsImportProducerOverridesQuery,
      body: 'V1Beta1ImportProducerOverridesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['services'],
        description:
          'Create or update multiple producer overrides atomically, all on the same consumer, but on many different metrics or limits. The name field in the quota override message should not be set.',
        operationId:
          'serviceconsumermanagement.services.consumerQuotaMetrics.importProducerOverrides',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get('/v1beta1/:parent/producerOverrides', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesListParams,
    query:
      V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesListQuery,
    response: { 200: 'V1Beta1ListProducerOverridesResponse' },
    detail: {
      tags: ['services'],
      description: 'Lists all producer overrides on this limit.',
      operationId:
        'serviceconsumermanagement.services.consumerQuotaMetrics.limits.producerOverrides.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/producerOverrides', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesCreateParams,
    query:
      V1beta1Model.serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesCreateQuery,
    body: 'V1Beta1QuotaOverride',
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description:
        'Creates a producer override. A producer override is applied by the owner or administrator of a service to increase or decrease the amount of quota a consumer of the service is allowed to use. To create multiple overrides at once, use ImportProducerOverrides instead. If an override with the specified dimensions already exists, this call will fail. To overwrite an existing override if one is already present ("upsert" semantics), use ImportProducerOverrides instead.',
      operationId:
        'serviceconsumermanagement.services.consumerQuotaMetrics.limits.producerOverrides.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
