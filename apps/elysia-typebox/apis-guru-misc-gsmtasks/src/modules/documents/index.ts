import { Elysia, t } from 'elysia'
import {
  BlankEnumSchema,
  DocumentSchema,
  DocumentDeleteActionSchema,
  NullEnumSchema,
  SourceEnumSchema,
} from '../../components/schemas'
import { DocumentsModel } from './model'

export const documents = new Elysia()
  .model({
    BlankEnum: BlankEnumSchema,
    Document: DocumentSchema,
    DocumentDeleteAction: DocumentDeleteActionSchema,
    NullEnum: NullEnumSchema,
    SourceEnum: SourceEnumSchema,
  })
  .get('/documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: DocumentsModel.documents_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['documents'], operationId: 'documents_list', security: [{ tokenAuth: [] }] },
  })
  .post('/documents', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DocumentsModel.documents_createQuery,
    body: 'Document',
    response: { 201: t.Void() },
    detail: { tags: ['documents'], operationId: 'documents_create', security: [{ tokenAuth: [] }] },
  })
  .post('/documents/batch_delete', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DocumentsModel.documents_batch_delete_createQuery,
    body: 'DocumentDeleteAction',
    response: { 204: t.Void() },
    detail: {
      tags: ['documents'],
      description: 'Available from version 2.4.2',
      operationId: 'documents_batch_delete_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/documents/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.documents_retrieveParams,
    query: DocumentsModel.documents_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['documents'],
      operationId: 'documents_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .delete('/documents/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.documents_destroyParams,
    query: DocumentsModel.documents_destroyQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['documents'],
      operationId: 'documents_destroy',
      security: [{ tokenAuth: [] }],
    },
  })
