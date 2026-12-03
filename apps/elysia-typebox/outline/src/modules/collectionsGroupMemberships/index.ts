import { Elysia } from 'elysia'
import {
  CollectionGroupMembershipSchema,
  ErrorSchema,
  GroupSchema,
  PaginationSchema,
  PermissionSchema,
} from '../../components/schemas'
import { CollectionsGroupMembershipsModel } from './model'

export const collectionsGroupMemberships = new Elysia()
  .model({
    CollectionGroupMembership: CollectionGroupMembershipSchema,
    Error: ErrorSchema,
    Group: GroupSchema,
    Pagination: PaginationSchema,
    Permission: PermissionSchema,
  })
  .post('/collections.group_memberships', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsGroupMembershipsModel.collectionsGroupMembershipsBody,
    response: {
      200: CollectionsGroupMembershipsModel.collectionsGroupMembershipsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: CollectionsGroupMembershipsModel.collectionsGroupMembershipsResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'List all collection group members',
      description:
        'This method allows you to list a collections group memberships. This is the list of groups that have been given access to the collection.',
      operationId: 'collectionsGroupMemberships',
    },
  })
