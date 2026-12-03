import { Elysia } from 'elysia'
import {
  ErrorSchema,
  MembershipSchema,
  PermissionSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { CollectionsAddUserModel } from './model'

export const collectionsAddUser = new Elysia()
  .model({
    Error: ErrorSchema,
    Membership: MembershipSchema,
    Permission: PermissionSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/collections.add_user', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsAddUserModel.collectionsAddUserBody,
    response: {
      200: CollectionsAddUserModel.collectionsAddUserResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsAddUserModel.collectionsAddUserResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Add a collection user',
      description: 'This method allows you to add a user membership to the specified collection.',
      operationId: 'collectionsAddUser',
    },
  })
