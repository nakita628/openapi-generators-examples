import { Elysia } from 'elysia'
import {
  ErrorSchema,
  MembershipSchema,
  PaginationSchema,
  PermissionSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsMembershipsModel } from './model'

export const documentsMemberships = new Elysia()
  .model({
    Error: ErrorSchema,
    Membership: MembershipSchema,
    Pagination: PaginationSchema,
    Permission: PermissionSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.memberships', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsMembershipsModel.documentsMembershipsBody,
    response: {
      200: DocumentsMembershipsModel.documentsMembershipsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsMembershipsModel.documentsMembershipsResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'List document memberships',
      description:
        'Users with direct membership to a document. To list all users with access to a document use `documents.users`.',
      operationId: 'documentsMemberships',
    },
  })
