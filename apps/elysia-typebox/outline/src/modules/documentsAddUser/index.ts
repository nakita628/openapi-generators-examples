import { Elysia } from 'elysia'
import {
  ErrorSchema,
  MembershipSchema,
  PermissionSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsAddUserModel } from './model'

export const documentsAddUser = new Elysia()
  .model({
    Error: ErrorSchema,
    Membership: MembershipSchema,
    Permission: PermissionSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.add_user', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsAddUserModel.documentsAddUserBody,
    response: {
      200: DocumentsAddUserModel.documentsAddUserResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsAddUserModel.documentsAddUserResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Add a document user',
      description: 'This method allows you to add a user membership to the specified document.',
      operationId: 'documentsAddUser',
    },
  })
