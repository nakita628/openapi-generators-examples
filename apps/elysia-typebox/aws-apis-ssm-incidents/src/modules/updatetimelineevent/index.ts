import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  EventReferenceSchema,
  GeneratedIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateTimelineEventOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UpdatetimelineeventModel } from './model'

export const updatetimelineevent = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    EventReference: EventReferenceSchema,
    GeneratedId: GeneratedIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateTimelineEventOutput: UpdateTimelineEventOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/updateTimelineEvent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatetimelineeventModel.UpdateTimelineEventHeaders,
    body: UpdatetimelineeventModel.UpdateTimelineEventBody,
    response: {
      204: 'UpdateTimelineEventOutput',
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
        'Updates a timeline event. You can update events of type <code>Custom Event</code>.',
      operationId: 'UpdateTimelineEvent',
    },
  })
