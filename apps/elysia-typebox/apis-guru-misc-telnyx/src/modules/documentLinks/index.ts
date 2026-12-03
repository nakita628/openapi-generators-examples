import { Elysia } from 'elysia'
import {
  DocServiceDocumentLinkSchema,
  DocServiceRecordSchema,
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { DocumentLinksModel } from './model'

export const documentLinks = new Elysia()
  .model({
    DocServiceDocumentLink: DocServiceDocumentLinkSchema,
    DocServiceRecord: DocServiceRecordSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/document_links', ({ query }) => { throw new Error('Not implemented') }, {
    query: DocumentLinksModel.listDocumentLinksQuery,
    response: { 200: DocumentLinksModel.listDocumentLinksResponse200, default: 'Errors' },
    detail: {
      tags: ['Documents'],
      summary: 'List all document links',
      description: 'List all documents links ordered by created_at descending.',
      operationId: 'listDocumentLinks',
    },
  })
