import { Elysia } from 'elysia'
import {
  ErrorCodeSchema,
  ErrorMessageSchema,
  EventIdSchema,
  EventResourceSchema,
  EventResourceListSchema,
  EventSourceNameSchema,
  EventTimeSchema,
  IntegerSchema,
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
  PutPartnerEventsRequestSchema,
  PutPartnerEventsRequestEntrySchema,
  PutPartnerEventsRequestEntryListSchema,
  PutPartnerEventsResponseSchema,
  PutPartnerEventsResultEntrySchema,
  PutPartnerEventsResultEntryListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsPutpartnereventsModel } from './model'

export const xAmzTargetAwseventsPutpartnerevents = new Elysia()
  .model({
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    EventId: EventIdSchema,
    EventResource: EventResourceSchema,
    EventResourceList: EventResourceListSchema,
    EventSourceName: EventSourceNameSchema,
    EventTime: EventTimeSchema,
    Integer: IntegerSchema,
    InternalException: InternalExceptionSchema,
    OperationDisabledException: OperationDisabledExceptionSchema,
    PutPartnerEventsRequest: PutPartnerEventsRequestSchema,
    PutPartnerEventsRequestEntry: PutPartnerEventsRequestEntrySchema,
    PutPartnerEventsRequestEntryList: PutPartnerEventsRequestEntryListSchema,
    PutPartnerEventsResponse: PutPartnerEventsResponseSchema,
    PutPartnerEventsResultEntry: PutPartnerEventsResultEntrySchema,
    PutPartnerEventsResultEntryList: PutPartnerEventsResultEntryListSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.PutPartnerEvents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsPutpartnereventsModel.PutPartnerEventsHeaders,
    body: 'PutPartnerEventsRequest',
    response: {
      200: 'PutPartnerEventsResponse',
      480: 'InternalException',
      481: 'OperationDisabledException',
    },
    detail: {
      tags: [],
      description:
        "This is used by SaaS partners to write events to a customer's partner event bus. Amazon Web Services customers do not use this operation.",
      operationId: 'PutPartnerEvents',
    },
  })
