import { Elysia } from 'elysia'
import {
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GenericResponseSchema,
  PerformVerificationRequestSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { CheckaccountholderModel } from './model'

export const checkaccountholder = new Elysia()
  .model({
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GenericResponse: GenericResponseSchema,
    PerformVerificationRequest: PerformVerificationRequestSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/checkAccountHolder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PerformVerificationRequest',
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
      summary: 'Trigger verification',
      description:
        'Triggers the verification of an account holder even if the checks are not yet required for the volume that they are currently processing.',
      operationId: 'post-checkAccountHolder',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
