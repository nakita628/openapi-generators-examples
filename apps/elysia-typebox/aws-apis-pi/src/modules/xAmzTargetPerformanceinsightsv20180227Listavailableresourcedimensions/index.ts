import { Elysia } from 'elysia'
import {
  DimensionDetailSchema,
  DimensionDetailListSchema,
  DimensionGroupDetailSchema,
  DimensionGroupDetailListSchema,
  DimensionsMetricListSchema,
  InternalServiceErrorSchema,
  InvalidArgumentExceptionSchema,
  ListAvailableResourceDimensionsRequestSchema,
  ListAvailableResourceDimensionsResponseSchema,
  MaxResultsSchema,
  MetricDimensionGroupsSchema,
  MetricDimensionsListSchema,
  NextTokenSchema,
  NotAuthorizedExceptionSchema,
  RequestStringSchema,
  ServiceTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPerformanceinsightsv20180227ListavailableresourcedimensionsModel } from './model'

export const xAmzTargetPerformanceinsightsv20180227Listavailableresourcedimensions = new Elysia()
  .model({
    DimensionDetail: DimensionDetailSchema,
    DimensionDetailList: DimensionDetailListSchema,
    DimensionGroupDetail: DimensionGroupDetailSchema,
    DimensionGroupDetailList: DimensionGroupDetailListSchema,
    DimensionsMetricList: DimensionsMetricListSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ListAvailableResourceDimensionsRequest: ListAvailableResourceDimensionsRequestSchema,
    ListAvailableResourceDimensionsResponse: ListAvailableResourceDimensionsResponseSchema,
    MaxResults: MaxResultsSchema,
    MetricDimensionGroups: MetricDimensionGroupsSchema,
    MetricDimensionsList: MetricDimensionsListSchema,
    NextToken: NextTokenSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    RequestString: RequestStringSchema,
    ServiceType: ServiceTypeSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetPerformanceinsightsv20180227ListavailableresourcedimensionsModel.ListAvailableResourceDimensionsQuery,
      headers:
        XAmzTargetPerformanceinsightsv20180227ListavailableresourcedimensionsModel.ListAvailableResourceDimensionsHeaders,
      body: 'ListAvailableResourceDimensionsRequest',
      response: {
        200: 'ListAvailableResourceDimensionsResponse',
        480: 'InvalidArgumentException',
        481: 'InternalServiceError',
        482: 'NotAuthorizedException',
      },
      detail: {
        tags: [],
        description:
          'Retrieve the dimensions that can be queried for each specified metric type on a specified DB instance.',
        operationId: 'ListAvailableResourceDimensions',
      },
    },
  )
