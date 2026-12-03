import { Elysia } from 'elysia'
import {
  DeletePayoutMethodRequestSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GenericResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DeletepayoutmethodsModel } from './model'

export const deletepayoutmethods = new Elysia()
  .model({
    DeletePayoutMethodRequest: DeletePayoutMethodRequestSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GenericResponse: GenericResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/deletePayoutMethods', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeletePayoutMethodRequest',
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
      summary: 'Delete payout methods',
      description: 'Deletes payout methods associated with an account holder.',
      operationId: 'post-deletePayoutMethods',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
