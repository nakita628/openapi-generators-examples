import { Elysia, t } from 'elysia'
import {
  ResourceNotFoundExceptionSchema,
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeletevcenterclientModel } from './model'

export const deletevcenterclient = new Elysia()
  .model({
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DeleteVcenterClient', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletevcenterclientModel.DeleteVcenterClientHeaders,
    body: DeletevcenterclientModel.DeleteVcenterClientBody,
    response: {
      204: t.Void(),
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Deletes a given vCenter client by ID.',
      operationId: 'DeleteVcenterClient',
    },
  })
