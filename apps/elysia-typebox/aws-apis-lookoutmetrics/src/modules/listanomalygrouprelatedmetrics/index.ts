import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InterMetricImpactDetailsSchema,
  InterMetricImpactListSchema,
  InternalServerExceptionSchema,
  ListAnomalyGroupRelatedMetricsResponseSchema,
  MetricChangePercentageSchema,
  MetricNameSchema,
  NextTokenSchema,
  RelationshipTypeSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListanomalygrouprelatedmetricsModel } from './model'

export const listanomalygrouprelatedmetrics = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InterMetricImpactDetails: InterMetricImpactDetailsSchema,
    InterMetricImpactList: InterMetricImpactListSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAnomalyGroupRelatedMetricsResponse: ListAnomalyGroupRelatedMetricsResponseSchema,
    MetricChangePercentage: MetricChangePercentageSchema,
    MetricName: MetricNameSchema,
    NextToken: NextTokenSchema,
    RelationshipType: RelationshipTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListAnomalyGroupRelatedMetrics', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListanomalygrouprelatedmetricsModel.ListAnomalyGroupRelatedMetricsQuery,
    headers: ListanomalygrouprelatedmetricsModel.ListAnomalyGroupRelatedMetricsHeaders,
    body: ListanomalygrouprelatedmetricsModel.ListAnomalyGroupRelatedMetricsBody,
    response: {
      200: 'ListAnomalyGroupRelatedMetricsResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'AccessDeniedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of measures that are potential causes or effects of an anomaly group.',
      operationId: 'ListAnomalyGroupRelatedMetrics',
    },
  })
