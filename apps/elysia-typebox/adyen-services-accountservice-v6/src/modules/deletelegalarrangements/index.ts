import { Elysia } from 'elysia'
import {
  DeleteLegalArrangementRequestSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GenericResponseSchema,
  LegalArrangementRequestSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DeletelegalarrangementsModel } from './model'

export const deletelegalarrangements = new Elysia()
  .model({
    DeleteLegalArrangementRequest: DeleteLegalArrangementRequestSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GenericResponse: GenericResponseSchema,
    LegalArrangementRequest: LegalArrangementRequestSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/deleteLegalArrangements', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteLegalArrangementRequest',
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
      summary: 'Delete legal arrangements',
      description:
        'Deletes legal arrangements and/or legal arrangement entities associated with an account holder.',
      operationId: 'post-deleteLegalArrangements',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
