import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteEventsByEventTypeRequestSchema,
  DeleteEventsByEventTypeResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeleteeventsbyeventtypeModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeleteeventsbyeventtype = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteEventsByEventTypeRequest: DeleteEventsByEventTypeRequestSchema,
    DeleteEventsByEventTypeResult: DeleteEventsByEventTypeResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEventsByEventType',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeDeleteeventsbyeventtypeModel.DeleteEventsByEventTypeHeaders,
      body: 'DeleteEventsByEventTypeRequest',
      response: {
        200: 'DeleteEventsByEventTypeResult',
        480: 'ConflictException',
        481: 'ValidationException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
        484: 'ThrottlingException',
        485: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Deletes all events of a particular event type.',
        operationId: 'DeleteEventsByEventType',
      },
    },
  )
