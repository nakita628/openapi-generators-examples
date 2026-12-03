import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteAlertResponseSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeletealertModel } from './model'

export const deletealert = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteAlertResponse: DeleteAlertResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DeleteAlert', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletealertModel.DeleteAlertHeaders,
    body: DeletealertModel.DeleteAlertBody,
    response: {
      200: 'DeleteAlertResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'TooManyRequestsException',
      483: 'AccessDeniedException',
      484: 'InternalServerException',
    },
    detail: { tags: [], description: 'Deletes an alert.', operationId: 'DeleteAlert' },
  })
