import { Elysia } from 'elysia'
import {
  AbilitySchema,
  DocumentSchema,
  DocumentDataAttributeSchema,
  DocumentFilterSchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsSearchModel } from './model'

export const documentsSearch = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    DocumentFilter: DocumentFilterSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.search', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsSearchModel.documentsSearchBody,
    response: {
      200: DocumentsSearchModel.documentsSearchResponse200,
      401: 'Error',
      403: 'Error',
      429: DocumentsSearchModel.documentsSearchResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Search all documents',
      description:
        "This methods allows you to search your workspace's documents with keywords. Note that search results will be restricted to those accessible by the current access token.",
      operationId: 'documentsSearch',
    },
  })
