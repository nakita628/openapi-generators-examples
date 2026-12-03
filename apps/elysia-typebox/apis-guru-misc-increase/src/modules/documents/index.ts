import { Elysia } from 'elysia'
import { DocumentSchema, DocumentListSchema, ErrorSchema } from '../../components/schemas'
import { DocumentsModel } from './model'

export const documents = new Elysia()
  .model({ Document: DocumentSchema, DocumentList: DocumentListSchema, Error: ErrorSchema })
  .get('/documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: DocumentsModel.list_documentsQuery,
    response: { 200: 'DocumentList', default: 'Error' },
    detail: { tags: [], summary: 'List Documents', operationId: 'list_documents' },
  })
  .get('/documents/:document_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.retrieve_a_documentParams,
    response: { 200: 'Document', default: 'Error' },
    detail: { tags: [], summary: 'Retrieve a Document', operationId: 'retrieve_a_document' },
  })
