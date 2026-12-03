import { Elysia } from 'elysia'
import {
  DeleteShareholderRequestSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GenericResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DeleteshareholdersModel } from './model'

export const deleteshareholders = new Elysia()
  .model({
    DeleteShareholderRequest: DeleteShareholderRequestSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GenericResponse: GenericResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/deleteShareholders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteShareholderRequest',
    response: {
      200: 'GenericResponse',
      202: 'GenericResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Verification'],
      summary: 'Delete shareholders',
      description: 'Deletes shareholders associated with an account holder.',
      operationId: 'post-deleteShareholders',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
