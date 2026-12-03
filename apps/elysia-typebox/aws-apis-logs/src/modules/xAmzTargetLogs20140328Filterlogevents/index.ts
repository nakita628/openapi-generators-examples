import { Elysia } from 'elysia'
import {
  EventIdSchema,
  EventMessageSchema,
  EventsLimitSchema,
  FilterLogEventsRequestSchema,
  FilterLogEventsResponseSchema,
  FilterPatternSchema,
  FilteredLogEventSchema,
  FilteredLogEventsSchema,
  InputLogStreamNamesSchema,
  InterleavedSchema,
  InvalidParameterExceptionSchema,
  LogGroupIdentifierSchema,
  LogGroupNameSchema,
  LogStreamNameSchema,
  LogStreamSearchedCompletelySchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  SearchedLogStreamSchema,
  SearchedLogStreamsSchema,
  ServiceUnavailableExceptionSchema,
  TimestampSchema,
  UnmaskSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328FilterlogeventsModel } from './model'

export const xAmzTargetLogs20140328Filterlogevents = new Elysia()
  .model({
    EventId: EventIdSchema,
    EventMessage: EventMessageSchema,
    EventsLimit: EventsLimitSchema,
    FilterLogEventsRequest: FilterLogEventsRequestSchema,
    FilterLogEventsResponse: FilterLogEventsResponseSchema,
    FilterPattern: FilterPatternSchema,
    FilteredLogEvent: FilteredLogEventSchema,
    FilteredLogEvents: FilteredLogEventsSchema,
    InputLogStreamNames: InputLogStreamNamesSchema,
    Interleaved: InterleavedSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupIdentifier: LogGroupIdentifierSchema,
    LogGroupName: LogGroupNameSchema,
    LogStreamName: LogStreamNameSchema,
    LogStreamSearchedCompletely: LogStreamSearchedCompletelySchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SearchedLogStream: SearchedLogStreamSchema,
    SearchedLogStreams: SearchedLogStreamsSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
    Unmask: UnmaskSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.FilterLogEvents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetLogs20140328FilterlogeventsModel.FilterLogEventsQuery,
    headers: XAmzTargetLogs20140328FilterlogeventsModel.FilterLogEventsHeaders,
    body: 'FilterLogEventsRequest',
    response: {
      200: 'FilterLogEventsResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists log events from the specified log group. You can list all the log events or filter the results using a filter pattern, a time range, and the name of the log stream.</p> <p>You must have the <code>logs:FilterLogEvents</code> permission to perform this operation.</p> <p>You can specify the log group to search by using either <code>logGroupIdentifier</code> or <code>logGroupName</code>. You must include one of these two parameters, but you can\'t include both. </p> <p>By default, this operation returns as many log events as can fit in 1 MB (up to 10,000 log events) or all the events found within the specified time range. If the results include a token, that means there are more log events available. You can get additional results by specifying the token in a subsequent call. This operation can return empty results while there are more log events available through the token.</p> <p>The returned log events are sorted by event timestamp, the timestamp when the event was ingested by CloudWatch Logs, and the ID of the <code>PutLogEvents</code> request.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
      operationId: 'FilterLogEvents',
    },
  })
