import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  InternalServiceErrorSchema,
  InvalidArgumentExceptionSchema,
  ListAvailableResourceMetricsRequestSchema,
  ListAvailableResourceMetricsResponseSchema,
  MaxResultsSchema,
  MetricTypeListSchema,
  NextTokenSchema,
  NotAuthorizedExceptionSchema,
  RequestStringSchema,
  ResponseResourceMetricSchema,
  ResponseResourceMetricListSchema,
  ServiceTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPerformanceinsightsv20180227ListavailableresourcemetricsModel } from './model'

export const xAmzTargetPerformanceinsightsv20180227Listavailableresourcemetrics = new Elysia()
  .model({
    Description: DescriptionSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ListAvailableResourceMetricsRequest: ListAvailableResourceMetricsRequestSchema,
    ListAvailableResourceMetricsResponse: ListAvailableResourceMetricsResponseSchema,
    MaxResults: MaxResultsSchema,
    MetricTypeList: MetricTypeListSchema,
    NextToken: NextTokenSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    RequestString: RequestStringSchema,
    ResponseResourceMetric: ResponseResourceMetricSchema,
    ResponseResourceMetricList: ResponseResourceMetricListSchema,
    ServiceType: ServiceTypeSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetPerformanceinsightsv20180227ListavailableresourcemetricsModel.ListAvailableResourceMetricsQuery,
      headers:
        XAmzTargetPerformanceinsightsv20180227ListavailableresourcemetricsModel.ListAvailableResourceMetricsHeaders,
      body: 'ListAvailableResourceMetricsRequest',
      response: {
        200: 'ListAvailableResourceMetricsResponse',
        480: 'InvalidArgumentException',
        481: 'InternalServiceError',
        482: 'NotAuthorizedException',
      },
      detail: {
        tags: [],
        description:
          'Retrieve metrics of the specified types that can be queried for a specified DB instance. ',
        operationId: 'ListAvailableResourceMetrics',
      },
    },
  )
