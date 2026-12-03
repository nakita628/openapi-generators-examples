import { Elysia } from 'elysia'
import {
  CloseStoresRequestSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GenericResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { ClosestoresModel } from './model'

export const closestores = new Elysia()
  .model({
    CloseStoresRequest: CloseStoresRequestSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GenericResponse: GenericResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/closeStores', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CloseStoresRequest',
    response: {
      200: 'GenericResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Account holders'],
      summary: 'Close stores',
      description: 'Closes stores associated with an account holder.',
      operationId: 'post-closeStores',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
