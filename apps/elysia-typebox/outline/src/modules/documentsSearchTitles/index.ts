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
import { DocumentsSearchTitlesModel } from './model'

export const documentsSearchTitles = new Elysia()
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
  .post('/documents.search_titles', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsSearchTitlesModel.documentsSearchTitlesBody,
    response: {
      200: DocumentsSearchTitlesModel.documentsSearchTitlesResponse200,
      401: 'Error',
      403: 'Error',
      429: DocumentsSearchTitlesModel.documentsSearchTitlesResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Search document titles',
      description:
        'This method allows you to search document titles with keywords. Unlike documents.search, this only searches titles and returns faster results.',
      operationId: 'documentsSearchTitles',
    },
  })
