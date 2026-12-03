import { Elysia } from 'elysia'
import {
  DataAlreadyAcceptedExceptionSchema,
  EventMessageSchema,
  InputLogEventSchema,
  InputLogEventsSchema,
  InvalidParameterExceptionSchema,
  InvalidSequenceTokenExceptionSchema,
  LogEventIndexSchema,
  LogGroupNameSchema,
  LogStreamNameSchema,
  PutLogEventsRequestSchema,
  PutLogEventsResponseSchema,
  RejectedLogEventsInfoSchema,
  ResourceNotFoundExceptionSchema,
  SequenceTokenSchema,
  ServiceUnavailableExceptionSchema,
  TimestampSchema,
  UnrecognizedClientExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328PutlogeventsModel } from './model'

export const xAmzTargetLogs20140328Putlogevents = new Elysia()
  .model({
    DataAlreadyAcceptedException: DataAlreadyAcceptedExceptionSchema,
    EventMessage: EventMessageSchema,
    InputLogEvent: InputLogEventSchema,
    InputLogEvents: InputLogEventsSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidSequenceTokenException: InvalidSequenceTokenExceptionSchema,
    LogEventIndex: LogEventIndexSchema,
    LogGroupName: LogGroupNameSchema,
    LogStreamName: LogStreamNameSchema,
    PutLogEventsRequest: PutLogEventsRequestSchema,
    PutLogEventsResponse: PutLogEventsResponseSchema,
    RejectedLogEventsInfo: RejectedLogEventsInfoSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SequenceToken: SequenceTokenSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
    UnrecognizedClientException: UnrecognizedClientExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.PutLogEvents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328PutlogeventsModel.PutLogEventsHeaders,
    body: 'PutLogEventsRequest',
    response: {
      200: 'PutLogEventsResponse',
      480: 'InvalidParameterException',
      481: 'InvalidSequenceTokenException',
      482: 'DataAlreadyAcceptedException',
      483: 'ResourceNotFoundException',
      484: 'ServiceUnavailableException',
      485: 'UnrecognizedClientException',
    },
    detail: {
      tags: [],
      description:
        '<p>Uploads a batch of log events to the specified log stream.</p> <important> <p>The sequence token is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are always accepted and never return <code>InvalidSequenceTokenException</code> or <code>DataAlreadyAcceptedException</code> even if the sequence token is not valid. You can use parallel <code>PutLogEvents</code> actions on the same log stream. </p> </important> <p>The batch of events must satisfy the following constraints:</p> <ul> <li> <p>The maximum batch size is 1,048,576 bytes. This size is calculated as the sum of all event messages in UTF-8, plus 26 bytes for each log event.</p> </li> <li> <p>None of the log events in the batch can be more than 2 hours in the future.</p> </li> <li> <p>None of the log events in the batch can be more than 14 days in the past. Also, none of the log events can be from earlier than the retention period of the log group.</p> </li> <li> <p>The log events in the batch must be in chronological order by their timestamp. The timestamp is the time that the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. (In Amazon Web Services Tools for PowerShell and the Amazon Web Services SDK for .NET, the timestamp is specified in .NET format: <code>yyyy-mm-ddThh:mm:ss</code>. For example, <code>2017-09-15T13:45:30</code>.) </p> </li> <li> <p>A batch of log events in a single request cannot span more than 24 hours. Otherwise, the operation fails.</p> </li> <li> <p>Each log event can be no larger than 256 KB.</p> </li> <li> <p>The maximum number of log events in a batch is 10,000.</p> </li> <li> <important> <p>The quota of five requests per second per log stream has been removed. Instead, <code>PutLogEvents</code> actions are throttled based on a per-second per-account quota. You can request an increase to the per-second throttling quota by using the Service Quotas service.</p> </important> </li> </ul> <p>If a call to <code>PutLogEvents</code> returns "UnrecognizedClientException" the most likely cause is a non-valid Amazon Web Services access key ID or secret key. </p>',
      operationId: 'PutLogEvents',
    },
  })
