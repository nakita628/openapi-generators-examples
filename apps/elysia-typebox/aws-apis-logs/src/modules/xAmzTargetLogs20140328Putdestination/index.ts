import { Elysia } from 'elysia'
import {
  AccessPolicySchema,
  ArnSchema,
  DestinationSchema,
  DestinationNameSchema,
  InvalidParameterExceptionSchema,
  OperationAbortedExceptionSchema,
  PutDestinationRequestSchema,
  PutDestinationResponseSchema,
  RoleArnSchema,
  ServiceUnavailableExceptionSchema,
  TagValueSchema,
  TagsSchema,
  TargetArnSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328PutdestinationModel } from './model'

export const xAmzTargetLogs20140328Putdestination = new Elysia()
  .model({
    AccessPolicy: AccessPolicySchema,
    Arn: ArnSchema,
    Destination: DestinationSchema,
    DestinationName: DestinationNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    PutDestinationRequest: PutDestinationRequestSchema,
    PutDestinationResponse: PutDestinationResponseSchema,
    RoleArn: RoleArnSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TargetArn: TargetArnSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.PutDestination', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328PutdestinationModel.PutDestinationHeaders,
    body: 'PutDestinationRequest',
    response: {
      200: 'PutDestinationResponse',
      480: 'InvalidParameterException',
      481: 'OperationAbortedException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates or updates a destination. This operation is used only to create destinations for cross-account subscriptions.</p> <p>A destination encapsulates a physical resource (such as an Amazon Kinesis stream). With a destination, you can subscribe to a real-time stream of log events for a different account, ingested using <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutLogEvents.html">PutLogEvents</a>.</p> <p>Through an access policy, a destination controls what is written to it. By default, <code>PutDestination</code> does not set any access policy with the destination, which means a cross-account user cannot call <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutSubscriptionFilter.html">PutSubscriptionFilter</a> against this destination. To enable this, the destination owner must call <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDestinationPolicy.html">PutDestinationPolicy</a> after <code>PutDestination</code>.</p> <p>To perform a <code>PutDestination</code> operation, you must also have the <code>iam:PassRole</code> permission.</p>',
      operationId: 'PutDestination',
    },
  })
