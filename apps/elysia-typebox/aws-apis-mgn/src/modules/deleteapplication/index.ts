import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteApplicationResponseSchema,
  ResourceNotFoundExceptionSchema,
  UninitializedAccountExceptionSchema,
} from '../../components/schemas'
import { DeleteapplicationModel } from './model'

export const deleteapplication = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteApplicationResponse: DeleteApplicationResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
  })
  .post('/DeleteApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteapplicationModel.DeleteApplicationHeaders,
    body: DeleteapplicationModel.DeleteApplicationBody,
    response: {
      204: 'DeleteApplicationResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
    },
    detail: { tags: [], description: 'Delete application.', operationId: 'DeleteApplication' },
  })
