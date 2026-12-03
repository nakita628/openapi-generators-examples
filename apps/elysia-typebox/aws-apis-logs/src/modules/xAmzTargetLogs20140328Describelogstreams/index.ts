import { Elysia } from 'elysia'
import {
  ArnSchema,
  DescendingSchema,
  DescribeLimitSchema,
  DescribeLogStreamsRequestSchema,
  DescribeLogStreamsResponseSchema,
  InvalidParameterExceptionSchema,
  LogGroupIdentifierSchema,
  LogGroupNameSchema,
  LogStreamSchema,
  LogStreamNameSchema,
  LogStreamsSchema,
  NextTokenSchema,
  OrderBySchema,
  ResourceNotFoundExceptionSchema,
  SequenceTokenSchema,
  ServiceUnavailableExceptionSchema,
  StoredBytesSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DescribelogstreamsModel } from './model'

export const xAmzTargetLogs20140328Describelogstreams = new Elysia()
  .model({
    Arn: ArnSchema,
    Descending: DescendingSchema,
    DescribeLimit: DescribeLimitSchema,
    DescribeLogStreamsRequest: DescribeLogStreamsRequestSchema,
    DescribeLogStreamsResponse: DescribeLogStreamsResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupIdentifier: LogGroupIdentifierSchema,
    LogGroupName: LogGroupNameSchema,
    LogStream: LogStreamSchema,
    LogStreamName: LogStreamNameSchema,
    LogStreams: LogStreamsSchema,
    NextToken: NextTokenSchema,
    OrderBy: OrderBySchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SequenceToken: SequenceTokenSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StoredBytes: StoredBytesSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DescribeLogStreams', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetLogs20140328DescribelogstreamsModel.DescribeLogStreamsQuery,
    headers: XAmzTargetLogs20140328DescribelogstreamsModel.DescribeLogStreamsHeaders,
    body: 'DescribeLogStreamsRequest',
    response: {
      200: 'DescribeLogStreamsResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the log streams for the specified log group. You can list all the log streams or filter the results by prefix. You can also control how the results are ordered.</p> <p>You can specify the log group to search by using either <code>logGroupIdentifier</code> or <code>logGroupName</code>. You must include one of these two parameters, but you can\'t include both. </p> <p>This operation has a limit of five transactions per second, after which transactions are throttled.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
      operationId: 'DescribeLogStreams',
    },
  })
