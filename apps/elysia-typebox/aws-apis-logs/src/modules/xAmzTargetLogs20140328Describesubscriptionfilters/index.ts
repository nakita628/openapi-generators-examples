import { Elysia } from 'elysia'
import {
  DescribeLimitSchema,
  DescribeSubscriptionFiltersRequestSchema,
  DescribeSubscriptionFiltersResponseSchema,
  DestinationArnSchema,
  DistributionSchema,
  FilterNameSchema,
  FilterPatternSchema,
  InvalidParameterExceptionSchema,
  LogGroupNameSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  ServiceUnavailableExceptionSchema,
  SubscriptionFilterSchema,
  SubscriptionFiltersSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DescribesubscriptionfiltersModel } from './model'

export const xAmzTargetLogs20140328Describesubscriptionfilters = new Elysia()
  .model({
    DescribeLimit: DescribeLimitSchema,
    DescribeSubscriptionFiltersRequest: DescribeSubscriptionFiltersRequestSchema,
    DescribeSubscriptionFiltersResponse: DescribeSubscriptionFiltersResponseSchema,
    DestinationArn: DestinationArnSchema,
    Distribution: DistributionSchema,
    FilterName: FilterNameSchema,
    FilterPattern: FilterPatternSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    SubscriptionFilter: SubscriptionFilterSchema,
    SubscriptionFilters: SubscriptionFiltersSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetLogs20140328DescribesubscriptionfiltersModel.DescribeSubscriptionFiltersQuery,
      headers:
        XAmzTargetLogs20140328DescribesubscriptionfiltersModel.DescribeSubscriptionFiltersHeaders,
      body: 'DescribeSubscriptionFiltersRequest',
      response: {
        200: 'DescribeSubscriptionFiltersResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'ServiceUnavailableException',
      },
      detail: {
        tags: [],
        description:
          'Lists the subscription filters for the specified log group. You can list all the subscription filters or filter the results by prefix. The results are ASCII-sorted by filter name.',
        operationId: 'DescribeSubscriptionFilters',
      },
    },
  )
