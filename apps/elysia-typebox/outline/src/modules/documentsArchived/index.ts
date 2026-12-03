import { Elysia } from 'elysia'
import {
  AbilitySchema,
  DocumentSchema,
  DocumentDataAttributeSchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsArchivedModel } from './model'

export const documentsArchived = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    Sorting: SortingSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.archived', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsArchivedModel.documentsArchivedBody,
    response: {
      200: DocumentsArchivedModel.documentsArchivedResponse200,
      401: 'Error',
      403: 'Error',
      429: DocumentsArchivedModel.documentsArchivedResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'List all archived documents',
      description:
        'This method will list all archived documents belonging to the workspace that the current user has access to.',
      operationId: 'documentsArchived',
    },
  })
