import { Elysia } from 'elysia'
import {
  DateSchema,
  DeliveryS3UriSchema,
  DeliveryStatusSchema,
  DescribeQueryRequestSchema,
  DescribeQueryResponseSchema,
  ErrorMessageSchema,
  EventDataStoreARNInvalidExceptionSchema,
  EventDataStoreArnSchema,
  EventDataStoreNotFoundExceptionSchema,
  InactiveEventDataStoreExceptionSchema,
  IntegerSchema,
  InvalidParameterExceptionSchema,
  LongSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  OperationNotPermittedExceptionSchema,
  QueryIdNotFoundExceptionSchema,
  QueryStatementSchema,
  QueryStatisticsForDescribeQuerySchema,
  QueryStatusSchema,
  UUIDSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DescribequeryModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Describequery = new Elysia()
  .model({
    Date: DateSchema,
    DeliveryS3Uri: DeliveryS3UriSchema,
    DeliveryStatus: DeliveryStatusSchema,
    DescribeQueryRequest: DescribeQueryRequestSchema,
    DescribeQueryResponse: DescribeQueryResponseSchema,
    ErrorMessage: ErrorMessageSchema,
    EventDataStoreARNInvalidException: EventDataStoreARNInvalidExceptionSchema,
    EventDataStoreArn: EventDataStoreArnSchema,
    EventDataStoreNotFoundException: EventDataStoreNotFoundExceptionSchema,
    InactiveEventDataStoreException: InactiveEventDataStoreExceptionSchema,
    Integer: IntegerSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Long: LongSchema,
    NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    QueryIdNotFoundException: QueryIdNotFoundExceptionSchema,
    QueryStatement: QueryStatementSchema,
    QueryStatisticsForDescribeQuery: QueryStatisticsForDescribeQuerySchema,
    QueryStatus: QueryStatusSchema,
    UUID: UUIDSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeQuery',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DescribequeryModel.DescribeQueryHeaders,
      body: 'DescribeQueryRequest',
      response: {
        200: 'DescribeQueryResponse',
        480: 'EventDataStoreARNInvalidException',
        481: 'EventDataStoreNotFoundException',
        482: 'InactiveEventDataStoreException',
        483: 'InvalidParameterException',
        484: 'QueryIdNotFoundException',
        485: 'OperationNotPermittedException',
        486: 'UnsupportedOperationException',
        487: 'NoManagementAccountSLRExistsException',
      },
      detail: {
        tags: [],
        description:
          'Returns metadata about a query, including query run time in milliseconds, number of events scanned and matched, and query status. You must specify an ARN for <code>EventDataStore</code>, and a value for <code>QueryID</code>.',
        operationId: 'DescribeQuery',
      },
    },
  )
