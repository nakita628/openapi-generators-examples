import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsUsersModel } from './model'

export const documentsUsers = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.users', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsUsersModel.documentsUsersBody,
    response: {
      200: DocumentsUsersModel.documentsUsersResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsUsersModel.documentsUsersResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'List document users',
      description:
        'All users with access to a document. To list only users with direct membership to the document use `documents.memberships`',
      operationId: 'documentsUsers',
    },
  })
