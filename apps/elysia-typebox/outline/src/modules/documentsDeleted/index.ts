import { Elysia } from 'elysia'
import {
  AbilitySchema,
  DocumentSchema,
  DocumentDataAttributeSchema,
  DocumentsDeletedFilterSchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsDeletedModel } from './model'

export const documentsDeleted = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    DocumentsDeletedFilter: DocumentsDeletedFilterSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    Sorting: SortingSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsDeletedModel.documentsDeletedBody,
    response: {
      200: DocumentsDeletedModel.documentsDeletedResponse200,
      401: 'Error',
      403: 'Error',
      429: DocumentsDeletedModel.documentsDeletedResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'List all deleted documents',
      description:
        'This method will list all deleted documents belonging to the workspace that the current user has access to.',
      operationId: 'documentsDeleted',
    },
  })
