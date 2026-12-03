import { Elysia } from 'elysia'
import {
  CreateNumberOrderDocumentRequestSchema,
  ErrorSchema,
  ErrorsSchema,
  NumberOrderDocumentSchema,
  PaginationMetaSchema,
  UpdateNumberOrderDocumentRequestSchema,
} from '../../components/schemas'
import { NumberOrderDocumentsModel } from './model'

export const numberOrderDocuments = new Elysia()
  .model({
    CreateNumberOrderDocumentRequest: CreateNumberOrderDocumentRequestSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    NumberOrderDocument: NumberOrderDocumentSchema,
    PaginationMeta: PaginationMetaSchema,
    UpdateNumberOrderDocumentRequest: UpdateNumberOrderDocumentRequestSchema,
  })
  .get('/number_order_documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumberOrderDocumentsModel.listNumberOrderDocumentsQuery,
    response: {
      200: NumberOrderDocumentsModel.listNumberOrderDocumentsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Order Documents'],
      summary: 'List number order documents',
      description: 'Gets a paginated list of number order documents.',
      operationId: 'listNumberOrderDocuments',
    },
  })
  .post('/number_order_documents', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateNumberOrderDocumentRequest',
    response: {
      200: NumberOrderDocumentsModel.createNumberOrderDocumentResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Order Documents'],
      summary: 'Create a number order document',
      description: 'Upload a phone number order document.',
      operationId: 'createNumberOrderDocument',
    },
  })
  .get('/number_order_documents/:number_order_document_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NumberOrderDocumentsModel.retrieveNumberOrderDocumentParams,
    response: {
      200: NumberOrderDocumentsModel.retrieveNumberOrderDocumentResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Order Documents'],
      summary: 'Retrieve a number order document',
      description: 'Gets a single number order document.',
      operationId: 'retrieveNumberOrderDocument',
    },
  })
  .patch('/number_order_documents/:number_order_document_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NumberOrderDocumentsModel.updateNumberOrderDocumentParams,
    body: 'UpdateNumberOrderDocumentRequest',
    response: {
      200: NumberOrderDocumentsModel.updateNumberOrderDocumentResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Order Documents'],
      summary: 'Update a number order document',
      description: 'Updates a number order document.',
      operationId: 'updateNumberOrderDocument',
    },
  })
