import { Elysia } from 'elysia'
import {
  EventMessageSchema,
  EventsLimitSchema,
  GetLogEventsRequestSchema,
  GetLogEventsResponseSchema,
  InvalidParameterExceptionSchema,
  LogGroupIdentifierSchema,
  LogGroupNameSchema,
  LogStreamNameSchema,
  NextTokenSchema,
  OutputLogEventSchema,
  OutputLogEventsSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StartFromHeadSchema,
  TimestampSchema,
  UnmaskSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328GetlogeventsModel } from './model'

export const xAmzTargetLogs20140328Getlogevents = new Elysia()
  .model({
    EventMessage: EventMessageSchema,
    EventsLimit: EventsLimitSchema,
    GetLogEventsRequest: GetLogEventsRequestSchema,
    GetLogEventsResponse: GetLogEventsResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupIdentifier: LogGroupIdentifierSchema,
    LogGroupName: LogGroupNameSchema,
    LogStreamName: LogStreamNameSchema,
    NextToken: NextTokenSchema,
    OutputLogEvent: OutputLogEventSchema,
    OutputLogEvents: OutputLogEventsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StartFromHead: StartFromHeadSchema,
    Timestamp: TimestampSchema,
    Unmask: UnmaskSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.GetLogEvents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetLogs20140328GetlogeventsModel.GetLogEventsQuery,
    headers: XAmzTargetLogs20140328GetlogeventsModel.GetLogEventsHeaders,
    body: 'GetLogEventsRequest',
    response: {
      200: 'GetLogEventsResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists log events from the specified log stream. You can list all of the log events or filter using a time range.</p> <p>By default, this operation returns as many log events as can fit in a response size of 1MB (up to 10,000 log events). You can get additional log events by specifying one of the tokens in a subsequent call. This operation can return empty results while there are more log events available through the token.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p> <p>You can specify the log group to search by using either <code>logGroupIdentifier</code> or <code>logGroupName</code>. You must include one of these two parameters, but you can\'t include both. </p>',
      operationId: 'GetLogEvents',
    },
  })
