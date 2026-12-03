import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteJobResponseSchema,
  ResourceNotFoundExceptionSchema,
  UninitializedAccountExceptionSchema,
} from '../../components/schemas'
import { DeletejobModel } from './model'

export const deletejob = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteJobResponse: DeleteJobResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
  })
  .post('/DeleteJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletejobModel.DeleteJobHeaders,
    body: DeletejobModel.DeleteJobBody,
    response: {
      204: 'DeleteJobResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
    },
    detail: { tags: [], description: 'Deletes a single Job by ID.', operationId: 'DeleteJob' },
  })
