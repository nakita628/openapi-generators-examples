import { Elysia } from 'elysia'
import {
  AbilitySchema,
  DocumentSchema,
  DocumentDataAttributeSchema,
  ErrorSchema,
  GroupSchema,
  GroupMembershipSchema,
  PaginationSchema,
  PermissionSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { GroupmembershipsListModel } from './model'

export const groupmembershipsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Group: GroupSchema,
    GroupMembership: GroupMembershipSchema,
    Pagination: PaginationSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/groupMemberships.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupmembershipsListModel.groupMembershipsListBody,
    response: {
      200: GroupmembershipsListModel.groupMembershipsListResponse200,
      401: 'Error',
      403: 'Error',
      429: GroupmembershipsListModel.groupMembershipsListResponse429,
    },
    detail: {
      tags: ['GroupMemberships'],
      summary: 'List group memberships',
      description:
        'List the documents that have been shared with groups the authenticated user belongs to, along with the associated group membership records.',
      operationId: 'groupMembershipsList',
    },
  })
