import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  CreateTimelineEventOutputSchema,
  EventReferenceSchema,
  GeneratedIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { CreatetimelineeventModel } from './model'

export const createtimelineevent = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreateTimelineEventOutput: CreateTimelineEventOutputSchema,
    EventReference: EventReferenceSchema,
    GeneratedId: GeneratedIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/createTimelineEvent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatetimelineeventModel.CreateTimelineEventHeaders,
    body: CreatetimelineeventModel.CreateTimelineEventBody,
    response: {
      201: 'CreateTimelineEventOutput',
      480: 'ThrottlingException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ConflictException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Creates a custom timeline event on the incident details page of an incident record. Incident Manager automatically creates timeline events that mark key moments during an incident. You can create custom timeline events to mark important events that Incident Manager can detect automatically.',
      operationId: 'CreateTimelineEvent',
    },
  })
