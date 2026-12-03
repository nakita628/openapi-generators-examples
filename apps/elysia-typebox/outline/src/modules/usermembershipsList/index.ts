import { Elysia } from 'elysia'
import {
  AbilitySchema,
  DocumentSchema,
  DocumentDataAttributeSchema,
  ErrorSchema,
  MembershipSchema,
  PaginationSchema,
  PermissionSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { UsermembershipsListModel } from './model'

export const usermembershipsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Membership: MembershipSchema,
    Pagination: PaginationSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/userMemberships.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Pagination',
    response: {
      200: UsermembershipsListModel.userMembershipsListResponse200,
      401: 'Error',
      403: 'Error',
      429: UsermembershipsListModel.userMembershipsListResponse429,
    },
    detail: {
      tags: ['UserMemberships'],
      summary: 'List document memberships',
      description:
        'List the documents that have been shared directly with the authenticated user, along with the associated membership records.',
      operationId: 'userMembershipsList',
    },
  })
