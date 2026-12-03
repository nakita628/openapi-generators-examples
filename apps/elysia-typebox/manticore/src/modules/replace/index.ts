import { Elysia } from 'elysia'
import {
  DocumentIdSchema,
  ErrorResponseSchema,
  InsertDocumentRequestSchema,
  ResponseErrorSchema,
  ResponseErrorDetailsSchema,
  ResponseErrorTextSchema,
  SuccessResponseSchema,
} from '../../components/schemas'
import { ReplaceModel } from './model'

export const replace = new Elysia()
  .model({
    DocumentId: DocumentIdSchema,
    ErrorResponse: ErrorResponseSchema,
    InsertDocumentRequest: InsertDocumentRequestSchema,
    ResponseError: ResponseErrorSchema,
    ResponseErrorDetails: ResponseErrorDetailsSchema,
    ResponseErrorText: ResponseErrorTextSchema,
    SuccessResponse: SuccessResponseSchema,
  })
  .post('/replace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InsertDocumentRequest',
    response: { 200: 'SuccessResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Index'],
      summary: 'Replace new document in a table',
      description:
        "Replace an existing document. Input has same format as `insert` operation.\nResponds with an object in format:\n\n  ```\n  {'table':'products','id':1,'created':false,'result':'updated','status':200}\n  ```\n",
      operationId: 'replace',
    },
  })
