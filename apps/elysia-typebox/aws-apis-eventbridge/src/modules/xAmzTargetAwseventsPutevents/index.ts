import { Elysia } from 'elysia'
import {
  EndpointIdSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  EventIdSchema,
  EventResourceSchema,
  EventResourceListSchema,
  EventTimeSchema,
  IntegerSchema,
  InternalExceptionSchema,
  NonPartnerEventBusNameOrArnSchema,
  PutEventsRequestSchema,
  PutEventsRequestEntrySchema,
  PutEventsRequestEntryListSchema,
  PutEventsResponseSchema,
  PutEventsResultEntrySchema,
  PutEventsResultEntryListSchema,
  StringSchema,
  TraceHeaderSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsPuteventsModel } from './model'

export const xAmzTargetAwseventsPutevents = new Elysia()
  .model({
    EndpointId: EndpointIdSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    EventId: EventIdSchema,
    EventResource: EventResourceSchema,
    EventResourceList: EventResourceListSchema,
    EventTime: EventTimeSchema,
    Integer: IntegerSchema,
    InternalException: InternalExceptionSchema,
    NonPartnerEventBusNameOrArn: NonPartnerEventBusNameOrArnSchema,
    PutEventsRequest: PutEventsRequestSchema,
    PutEventsRequestEntry: PutEventsRequestEntrySchema,
    PutEventsRequestEntryList: PutEventsRequestEntryListSchema,
    PutEventsResponse: PutEventsResponseSchema,
    PutEventsResultEntry: PutEventsResultEntrySchema,
    PutEventsResultEntryList: PutEventsResultEntryListSchema,
    String: StringSchema,
    TraceHeader: TraceHeaderSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.PutEvents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsPuteventsModel.PutEventsHeaders,
    body: 'PutEventsRequest',
    response: { 200: 'PutEventsResponse', 480: 'InternalException' },
    detail: {
      tags: [],
      description:
        '<p>Sends custom events to Amazon EventBridge so that they can be matched to rules.</p> <note> <p>PutEvents will only process nested JSON up to 1100 levels deep.</p> </note>',
      operationId: 'PutEvents',
    },
  })
