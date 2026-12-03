import { Elysia } from 'elysia'
import {
  RemoveSourceServerActionResponseSchema,
  ResourceNotFoundExceptionSchema,
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { RemovesourceserveractionModel } from './model'

export const removesourceserveraction = new Elysia()
  .model({
    RemoveSourceServerActionResponse: RemoveSourceServerActionResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/RemoveSourceServerAction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RemovesourceserveractionModel.RemoveSourceServerActionHeaders,
    body: RemovesourceserveractionModel.RemoveSourceServerActionBody,
    response: {
      204: 'RemoveSourceServerActionResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Remove source server post migration custom action.',
      operationId: 'RemoveSourceServerAction',
    },
  })
