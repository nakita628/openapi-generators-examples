import { Elysia } from 'elysia'
import {
  DocumentSchema,
  DocumentsSchema,
  EmptySchema,
  ErrorSchema,
  PatchDocumentIdSchema,
  PostDocumentsSchema,
  GroundTruthListSchema,
} from '../../components/schemas'
import { DocumentsModel } from './model'

export const documents = new Elysia()
  .model({
    Document: DocumentSchema,
    Documents: DocumentsSchema,
    Empty: EmptySchema,
    Error: ErrorSchema,
    PatchDocumentId: PatchDocumentIdSchema,
    PostDocuments: PostDocumentsSchema,
    GroundTruthList: GroundTruthListSchema,
  })
  .get('/documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: DocumentsModel.getDocumentsQuery,
    response: {
      200: 'Documents',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getDocuments',
      security: [{ OAuth2: ['api.lucidtech.ai/documents:read'] }],
    },
  })
  .post('/documents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DocumentsModel.postDocumentsHeaders,
    body: 'PostDocuments',
    response: {
      200: 'Document',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postDocuments',
      security: [{ OAuth2: ['api.lucidtech.ai/documents:write'] }],
    },
  })
  .delete('/documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: DocumentsModel.deleteDocumentsQuery,
    response: {
      200: 'Documents',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'deleteDocuments',
      security: [{ OAuth2: ['api.lucidtech.ai/documents:write'] }],
    },
  })
  .options('/documents', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsDocuments' },
  })
  .get('/documents/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.getDocumentsByDocumentIdParams,
    response: {
      200: 'Document',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getDocumentsByDocumentId',
      security: [{ OAuth2: ['api.lucidtech.ai/documents:read'] }],
    },
  })
  .delete('/documents/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.deleteDocumentsByDocumentIdParams,
    response: {
      200: 'Document',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'deleteDocumentsByDocumentId',
      security: [{ OAuth2: ['api.lucidtech.ai/documents:read'] }],
    },
  })
  .options('/documents/:documentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.optionsDocumentsByDocumentIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsDocumentsByDocumentId' },
  })
  .patch('/documents/:documentId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.patchDocumentsByDocumentIdParams,
    headers: DocumentsModel.patchDocumentsByDocumentIdHeaders,
    body: 'PatchDocumentId',
    response: {
      200: 'Document',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchDocumentsByDocumentId',
      security: [{ OAuth2: ['api.lucidtech.ai/documents:write'] }],
    },
  })
