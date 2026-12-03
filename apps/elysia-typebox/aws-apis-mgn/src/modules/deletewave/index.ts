import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteWaveResponseSchema,
  ResourceNotFoundExceptionSchema,
  UninitializedAccountExceptionSchema,
} from '../../components/schemas'
import { DeletewaveModel } from './model'

export const deletewave = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteWaveResponse: DeleteWaveResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
  })
  .post('/DeleteWave', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletewaveModel.DeleteWaveHeaders,
    body: DeletewaveModel.DeleteWaveBody,
    response: {
      204: 'DeleteWaveResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
    },
    detail: { tags: [], description: 'Delete wave.', operationId: 'DeleteWave' },
  })
