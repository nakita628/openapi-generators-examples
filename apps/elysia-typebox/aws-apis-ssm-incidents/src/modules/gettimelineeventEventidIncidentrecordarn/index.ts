import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  EventDataSchema,
  EventReferenceSchema,
  EventReferenceListSchema,
  GeneratedIdSchema,
  GetTimelineEventOutputSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimelineEventSchema,
  TimelineEventTypeSchema,
  TimestampSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GettimelineeventEventidIncidentrecordarnModel } from './model'

export const gettimelineeventEventidIncidentrecordarn = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    EventData: EventDataSchema,
    EventReference: EventReferenceSchema,
    EventReferenceList: EventReferenceListSchema,
    GeneratedId: GeneratedIdSchema,
    GetTimelineEventOutput: GetTimelineEventOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TimelineEvent: TimelineEventSchema,
    TimelineEventType: TimelineEventTypeSchema,
    Timestamp: TimestampSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/getTimelineEvent#eventId&incidentRecordArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GettimelineeventEventidIncidentrecordarnModel.GetTimelineEventQuery,
    headers: GettimelineeventEventidIncidentrecordarnModel.GetTimelineEventHeaders,
    response: {
      200: 'GetTimelineEventOutput',
      480: 'ThrottlingException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a timeline event based on its ID and incident record.',
      operationId: 'GetTimelineEvent',
    },
  })
