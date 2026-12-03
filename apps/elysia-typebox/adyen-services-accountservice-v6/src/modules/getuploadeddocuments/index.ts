import { Elysia } from 'elysia'
import {
  DocumentDetailSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GetUploadedDocumentsRequestSchema,
  GetUploadedDocumentsResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { GetuploadeddocumentsModel } from './model'

export const getuploadeddocuments = new Elysia()
  .model({
    DocumentDetail: DocumentDetailSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GetUploadedDocumentsRequest: GetUploadedDocumentsRequestSchema,
    GetUploadedDocumentsResponse: GetUploadedDocumentsResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/getUploadedDocuments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetUploadedDocumentsRequest',
    response: {
      200: 'GetUploadedDocumentsResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Verification'],
      summary: 'Get documents',
      description:
        'Returns documents that were previously uploaded for an account holder. Adyen uses the documents during the [verification process](https://docs.adyen.com/classic-platforms/verification-process).\n',
      operationId: 'post-getUploadedDocuments',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
