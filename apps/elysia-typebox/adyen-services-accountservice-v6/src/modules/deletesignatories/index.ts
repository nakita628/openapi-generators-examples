import { Elysia } from 'elysia'
import {
  DeleteSignatoriesRequestSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GenericResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DeletesignatoriesModel } from './model'

export const deletesignatories = new Elysia()
  .model({
    DeleteSignatoriesRequest: DeleteSignatoriesRequestSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GenericResponse: GenericResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/deleteSignatories', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteSignatoriesRequest',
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
      summary: 'Delete signatories',
      description: 'Deletes signatories associated with an account holder.',
      operationId: 'post-deleteSignatories',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
