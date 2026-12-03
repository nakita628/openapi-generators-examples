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
import { DocumentsDraftsModel } from './model'

export const documentsDrafts = new Elysia()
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
  .post('/documents.drafts', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsDraftsModel.documentsDraftsBody,
    response: {
      200: DocumentsDraftsModel.documentsDraftsResponse200,
      401: 'Error',
      403: 'Error',
      429: DocumentsDraftsModel.documentsDraftsResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'List all draft documents',
      description: 'This method will list all draft documents belonging to the current user.',
      operationId: 'documentsDrafts',
    },
  })
