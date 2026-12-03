import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorFieldSchema,
  ErrorLimitSchema,
  LegalAgreementSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorField: ErrorFieldSchema,
    ErrorLimit: ErrorLimitSchema,
    LegalAgreement: LegalAgreementSchema,
  })
  .get('/v1/agreements', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.getQuery,
    headers: V1Model.getHeaders,
    response: {
      200: V1Model.getResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Retrieve Legal Agreements for provided agreements keys',
      operationId: 'get',
    },
  })
