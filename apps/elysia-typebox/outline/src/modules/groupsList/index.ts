import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  GroupSchema,
  GroupMembershipSchema,
  PaginationSchema,
  PermissionSchema,
  PolicySchema,
  SortingSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { GroupsListModel } from './model'

export const groupsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Group: GroupSchema,
    GroupMembership: GroupMembershipSchema,
    Pagination: PaginationSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
    Sorting: SortingSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/groups.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsListModel.groupsListBody,
    response: {
      200: GroupsListModel.groupsListResponse200,
      401: 'Error',
      403: 'Error',
      429: GroupsListModel.groupsListResponse429,
    },
    detail: {
      tags: ['Groups'],
      summary: 'List all groups',
      description:
        'List all groups in the workspace. Groups are used to organize users and manage permissions for collections.',
      operationId: 'groupsList',
    },
  })
