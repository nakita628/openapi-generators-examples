import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AwsRegionSchema,
  DescribePendingAggregationRequestsLimitSchema,
  DescribePendingAggregationRequestsRequestSchema,
  DescribePendingAggregationRequestsResponseSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  PendingAggregationRequestSchema,
  PendingAggregationRequestListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribependingaggregationrequestsModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribependingaggregationrequests = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AwsRegion: AwsRegionSchema,
    DescribePendingAggregationRequestsLimit: DescribePendingAggregationRequestsLimitSchema,
    DescribePendingAggregationRequestsRequest: DescribePendingAggregationRequestsRequestSchema,
    DescribePendingAggregationRequestsResponse: DescribePendingAggregationRequestsResponseSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    PendingAggregationRequest: PendingAggregationRequestSchema,
    PendingAggregationRequestList: PendingAggregationRequestListSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescribependingaggregationrequestsModel.DescribePendingAggregationRequestsQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescribependingaggregationrequestsModel.DescribePendingAggregationRequestsHeaders,
      body: 'DescribePendingAggregationRequestsRequest',
      response: {
        200: 'DescribePendingAggregationRequestsResponse',
        480: 'InvalidParameterValueException',
        481: 'InvalidNextTokenException',
        482: 'InvalidLimitException',
      },
      detail: {
        tags: [],
        description: 'Returns a list of all pending aggregation requests.',
        operationId: 'DescribePendingAggregationRequests',
      },
    },
  )
