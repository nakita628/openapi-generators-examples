import { Elysia } from 'elysia'
import {
  AbilitySchema,
  DocumentSchema,
  DocumentDataAttributeSchema,
  DocumentFilterSchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsListModel } from './model'

export const documentsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    DocumentFilter: DocumentFilterSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    Sorting: SortingSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsListModel.documentsListBody,
    response: {
      200: DocumentsListModel.documentsListResponse200,
      401: 'Error',
      403: 'Error',
      429: DocumentsListModel.documentsListResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'List all documents',
      description:
        'This method will list all published documents and draft documents belonging to the current user.',
      operationId: 'documentsList',
    },
  })
