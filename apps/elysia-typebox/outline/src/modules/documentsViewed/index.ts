import { Elysia } from 'elysia'
import {
  AbilitySchema,
  DocumentSchema,
  DocumentDataAttributeSchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsViewedModel } from './model'

export const documentsViewed = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.viewed', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsViewedModel.documentsViewedBody,
    response: {
      200: DocumentsViewedModel.documentsViewedResponse200,
      401: 'Error',
      403: 'Error',
      429: DocumentsViewedModel.documentsViewedResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'List all recently viewed documents',
      description: 'This method will list all documents recently viewed by the current user.',
      operationId: 'documentsViewed',
    },
  })
