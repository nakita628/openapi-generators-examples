import { Elysia } from 'elysia'
import {
  ErrorSchema,
  GroupSchema,
  GroupMembershipSchema,
  PermissionSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { GroupsUpdateUserModel } from './model'

export const groupsUpdateUser = new Elysia()
  .model({
    Error: ErrorSchema,
    Group: GroupSchema,
    GroupMembership: GroupMembershipSchema,
    Permission: PermissionSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/groups.update_user', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsUpdateUserModel.groupsUpdateUserBody,
    response: {
      200: GroupsUpdateUserModel.groupsUpdateUserResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: GroupsUpdateUserModel.groupsUpdateUserResponse429,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Update a group member',
      description:
        'Update the role of an existing member of a group, for example to promote them to a group admin or demote them back to a regular member.',
      operationId: 'groupsUpdateUser',
    },
  })
