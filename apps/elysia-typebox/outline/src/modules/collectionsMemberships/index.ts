import { Elysia } from 'elysia'
import {
  ErrorSchema,
  MembershipSchema,
  PaginationSchema,
  PermissionSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { CollectionsMembershipsModel } from './model'

export const collectionsMemberships = new Elysia()
  .model({
    Error: ErrorSchema,
    Membership: MembershipSchema,
    Pagination: PaginationSchema,
    Permission: PermissionSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/collections.memberships', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsMembershipsModel.collectionsMembershipsBody,
    response: {
      200: CollectionsMembershipsModel.collectionsMembershipsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: CollectionsMembershipsModel.collectionsMembershipsResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'List all collection memberships',
      description:
        "This method allows you to list a collections individual memberships. It's important to note that memberships returned from this endpoint do not include group memberships.",
      operationId: 'collectionsMemberships',
    },
  })
