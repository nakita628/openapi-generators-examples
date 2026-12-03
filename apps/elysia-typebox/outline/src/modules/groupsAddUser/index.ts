import { Elysia } from 'elysia'
import {
  ErrorSchema,
  GroupSchema,
  GroupMembershipSchema,
  PermissionSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { GroupsAddUserModel } from './model'

export const groupsAddUser = new Elysia()
  .model({
    Error: ErrorSchema,
    Group: GroupSchema,
    GroupMembership: GroupMembershipSchema,
    Permission: PermissionSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/groups.add_user', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsAddUserModel.groupsAddUserBody,
    response: {
      200: GroupsAddUserModel.groupsAddUserResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: GroupsAddUserModel.groupsAddUserResponse429,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Add a group member',
      description: 'This method allows you to add a user to the specified group.',
      operationId: 'groupsAddUser',
    },
  })
