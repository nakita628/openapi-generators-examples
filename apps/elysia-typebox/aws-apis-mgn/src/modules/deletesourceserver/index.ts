import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteSourceServerResponseSchema,
  ResourceNotFoundExceptionSchema,
  UninitializedAccountExceptionSchema,
} from '../../components/schemas'
import { DeletesourceserverModel } from './model'

export const deletesourceserver = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteSourceServerResponse: DeleteSourceServerResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
  })
  .post('/DeleteSourceServer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletesourceserverModel.DeleteSourceServerHeaders,
    body: DeletesourceserverModel.DeleteSourceServerBody,
    response: {
      204: 'DeleteSourceServerResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Deletes a single source server by ID.',
      operationId: 'DeleteSourceServer',
    },
  })
