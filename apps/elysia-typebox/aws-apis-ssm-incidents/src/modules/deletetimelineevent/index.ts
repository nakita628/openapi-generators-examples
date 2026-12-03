import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteTimelineEventOutputSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeletetimelineeventModel } from './model'

export const deletetimelineevent = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteTimelineEventOutput: DeleteTimelineEventOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/deleteTimelineEvent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletetimelineeventModel.DeleteTimelineEventHeaders,
    body: DeletetimelineeventModel.DeleteTimelineEventBody,
    response: {
      204: 'DeleteTimelineEventOutput',
      480: 'ThrottlingException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Deletes a timeline event from an incident.',
      operationId: 'DeleteTimelineEvent',
    },
  })
