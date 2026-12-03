import { Elysia } from 'elysia'
import {
  AbilitySchema,
  CollectionSchema,
  CollectionFilterSchema,
  CollectionStatusSchema,
  ErrorSchema,
  PaginationSchema,
  PermissionSchema,
  PolicySchema,
  SortingSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { CollectionsListModel } from './model'

export const collectionsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Collection: CollectionSchema,
    CollectionFilter: CollectionFilterSchema,
    CollectionStatus: CollectionStatusSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
    Sorting: SortingSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/collections.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsListModel.collectionsListBody,
    response: {
      200: CollectionsListModel.collectionsListResponse200,
      401: 'Error',
      403: 'Error',
      429: CollectionsListModel.collectionsListResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'List all collections',
      description: 'List all collections that the authenticated user has access to.',
      operationId: 'collectionsList',
    },
  })
