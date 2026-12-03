import { Elysia, t } from 'elysia'
import {
  ErrorModelSchema,
  ReceivedDocumentSchema,
  ReceivedDocumentCreateSchema,
} from '../../components/schemas'
import { ReceivedDocumentsModel } from './model'

export const receivedDocuments = new Elysia()
  .model({
    ErrorModel: ErrorModelSchema,
    ReceivedDocument: ReceivedDocumentSchema,
    ReceivedDocumentCreate: ReceivedDocumentCreateSchema,
  })
  .post('/received_documents', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReceivedDocumentCreate',
    response: {
      200: 'ReceivedDocument',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: ReceivedDocumentsModel.create_received_documentResponse422,
    },
    detail: {
      tags: ['ReceivedDocuments'],
      summary: 'Create a new received document',
      description: 'Create a new received document.',
      operationId: 'create_received_document',
    },
  })
  .get('/received_documents/:guid/:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReceivedDocumentsModel.get_received_documentParams,
    query: ReceivedDocumentsModel.get_received_documentQuery,
    response: { 200: 'ReceivedDocument', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['ReceivedDocuments'],
      summary: 'Get a new ReceivedDocument',
      description: 'EXPERIMENTAL: use only for orders. Get a new ReceivedDocument.',
      operationId: 'get_received_document',
    },
  })
