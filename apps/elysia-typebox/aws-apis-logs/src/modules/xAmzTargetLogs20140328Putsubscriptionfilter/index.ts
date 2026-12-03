import { Elysia, t } from 'elysia'
import {
  DestinationArnSchema,
  DistributionSchema,
  FilterNameSchema,
  FilterPatternSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  LogGroupNameSchema,
  OperationAbortedExceptionSchema,
  PutSubscriptionFilterRequestSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328PutsubscriptionfilterModel } from './model'

export const xAmzTargetLogs20140328Putsubscriptionfilter = new Elysia()
  .model({
    DestinationArn: DestinationArnSchema,
    Distribution: DistributionSchema,
    FilterName: FilterNameSchema,
    FilterPattern: FilterPatternSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    PutSubscriptionFilterRequest: PutSubscriptionFilterRequestSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.PutSubscriptionFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328PutsubscriptionfilterModel.PutSubscriptionFilterHeaders,
    body: 'PutSubscriptionFilterRequest',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'OperationAbortedException',
      483: 'LimitExceededException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates or updates a subscription filter and associates it with the specified log group. With subscription filters, you can subscribe to a real-time stream of log events ingested through <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutLogEvents.html">PutLogEvents</a> and have them delivered to a specific destination. When log events are sent to the receiving service, they are Base64 encoded and compressed with the GZIP format.</p> <p>The following destinations are supported for subscription filters:</p> <ul> <li> <p>An Amazon Kinesis data stream belonging to the same account as the subscription filter, for same-account delivery.</p> </li> <li> <p>A logical destination created with <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDestination.html">PutDestination</a> that belongs to a different account, for cross-account delivery. We currently support Kinesis Data Streams and Kinesis Data Firehose as logical destinations.</p> </li> <li> <p>An Amazon Kinesis Data Firehose delivery stream that belongs to the same account as the subscription filter, for same-account delivery.</p> </li> <li> <p>An Lambda function that belongs to the same account as the subscription filter, for same-account delivery.</p> </li> </ul> <p>Each log group can have up to two subscription filters associated with it. If you are updating an existing filter, you must specify the correct name in <code>filterName</code>. </p> <p>To perform a <code>PutSubscriptionFilter</code> operation for any destination except a Lambda function, you must also have the <code>iam:PassRole</code> permission.</p>',
      operationId: 'PutSubscriptionFilter',
    },
  })
