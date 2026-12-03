import { Elysia } from 'elysia'
import {
  ErrorSchema,
  GroupMembershipSchema,
  PaginationSchema,
  PermissionSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { GroupsMembershipsModel } from './model'

export const groupsMemberships = new Elysia()
  .model({
    Error: ErrorSchema,
    GroupMembership: GroupMembershipSchema,
    Pagination: PaginationSchema,
    Permission: PermissionSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/groups.memberships', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsMembershipsModel.groupsMembershipsBody,
    response: {
      200: GroupsMembershipsModel.groupsMembershipsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: GroupsMembershipsModel.groupsMembershipsResponse429,
    },
    detail: {
      tags: ['Groups'],
      summary: 'List all group members',
      description: 'List and filter all the members in a group.',
      operationId: 'groupsMemberships',
    },
  })
