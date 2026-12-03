import { Elysia } from 'elysia'
import {
  DeleteBankAccountRequestSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GenericResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DeletebankaccountsModel } from './model'

export const deletebankaccounts = new Elysia()
  .model({
    DeleteBankAccountRequest: DeleteBankAccountRequestSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GenericResponse: GenericResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/deleteBankAccounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteBankAccountRequest',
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
      summary: 'Delete bank accounts',
      description: 'Deletes bank accounts associated with an account holder. ',
      operationId: 'post-deleteBankAccounts',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
