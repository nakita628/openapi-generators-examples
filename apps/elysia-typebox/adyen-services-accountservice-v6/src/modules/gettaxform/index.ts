import { Elysia } from 'elysia'
import {
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GetTaxFormRequestSchema,
  GetTaxFormResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { GettaxformModel } from './model'

export const gettaxform = new Elysia()
  .model({
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GetTaxFormRequest: GetTaxFormRequestSchema,
    GetTaxFormResponse: GetTaxFormResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/getTaxForm', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetTaxFormRequest',
    response: {
      200: 'GetTaxFormResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Account holders'],
      summary: 'Get a tax form',
      description:
        'Generates a tax form for account holders operating in the US. For more information, refer to [Providing tax forms](https://docs.adyen.com/classic-platforms/tax-forms).',
      operationId: 'post-getTaxForm',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
