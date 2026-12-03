import { Elysia, t } from 'elysia'
import {
  CreateDocServiceDocumentRequestSchema,
  DocServiceDocumentSchema,
  DocServiceDocumentUploadInlineSchema,
  DocServiceDocumentUploadURLSchema,
  DocServiceRecordSchema,
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { DocumentsModel } from './model'

export const documents = new Elysia()
  .model({
    CreateDocServiceDocumentRequest: CreateDocServiceDocumentRequestSchema,
    DocServiceDocument: DocServiceDocumentSchema,
    DocServiceDocumentUploadInline: DocServiceDocumentUploadInlineSchema,
    DocServiceDocumentUploadURL: DocServiceDocumentUploadURLSchema,
    DocServiceRecord: DocServiceRecordSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: DocumentsModel.listDocumentsQuery,
    response: { 200: DocumentsModel.listDocumentsResponse200, default: 'Errors' },
    detail: {
      tags: ['Documents'],
      summary: 'List all documents',
      description: 'List all documents ordered by created_at descending.',
      operationId: 'listDocuments',
    },
  })
  .post('/documents', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDocServiceDocumentRequest',
    response: { 200: DocumentsModel.createDocumentResponse200, 422: 'Errors', default: 'Errors' },
    detail: {
      tags: ['Documents'],
      summary: 'Upload a document',
      description:
        'Upload a document.<br /><br />Uploaded files must be linked to a service within 30 minutes or they will be automatically deleted.',
      operationId: 'createDocument',
    },
  })
  .get('/documents/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.retrieveDocumentParams,
    response: { 200: DocumentsModel.retrieveDocumentResponse200, default: 'Errors' },
    detail: {
      tags: ['Documents'],
      summary: 'Retrieve a document',
      description: 'Retrieve a document.',
      operationId: 'retrieveDocument',
    },
  })
  .delete('/documents/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.deleteDocumentParams,
    response: { 200: DocumentsModel.deleteDocumentResponse200, default: 'Errors' },
    detail: {
      tags: ['Documents'],
      summary: 'Delete a document',
      description:
        "Delete a document.<br /><br />A document can only be deleted if it's not linked to a service. If it is linked to a service, it must be unlinked prior to deleting.",
      operationId: 'deleteDocument',
    },
  })
  .patch('/documents/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.updateDocumentParams,
    body: 'DocServiceDocument',
    response: { 200: DocumentsModel.updateDocumentResponse200, default: 'Errors' },
    detail: {
      tags: ['Documents'],
      summary: 'Update a document',
      description: 'Update a document.',
      operationId: 'updateDocument',
    },
  })
  .get('/documents/:id/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.downloadDocServiceDocumentParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: ['Documents'],
      summary: 'Download a document',
      description: 'Download a document.',
      operationId: 'downloadDocServiceDocument',
    },
  })
