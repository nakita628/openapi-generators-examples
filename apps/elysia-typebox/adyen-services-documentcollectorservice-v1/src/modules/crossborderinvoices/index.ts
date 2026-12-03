import { Elysia } from 'elysia'
import {
  DefaultErrorResponseEntitySchema,
  DocumentUploadResponseSchema,
  InvalidFieldSchema,
} from '../../components/schemas'
import { CrossborderinvoicesModel } from './model'

export const crossborderinvoices = new Elysia()
  .model({
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    DocumentUploadResponse: DocumentUploadResponseSchema,
    InvalidField: InvalidFieldSchema,
  })
  .post('/crossBorderInvoices', ({ body }) => { throw new Error('Not implemented') }, {
    body: CrossborderinvoicesModel.postCrossBorderInvoicesBody,
    response: {
      201: 'DocumentUploadResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Documents'],
      summary: 'Upload a document',
      description: 'Uploads a document for a merchant account.',
      operationId: 'post-crossBorderInvoices',
      security: [{ ApiKeyAuth: [] }, { BasicAuth: [] }],
    },
  })
