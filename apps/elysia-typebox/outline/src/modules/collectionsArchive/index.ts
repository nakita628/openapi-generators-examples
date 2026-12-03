import { Elysia } from 'elysia'
import {
  AbilitySchema,
  CollectionSchema,
  ErrorSchema,
  PermissionSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { CollectionsArchiveModel } from './model'

export const collectionsArchive = new Elysia()
  .model({
    Ability: AbilitySchema,
    Collection: CollectionSchema,
    Error: ErrorSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/collections.archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsArchiveModel.collectionsArchiveBody,
    response: {
      200: CollectionsArchiveModel.collectionsArchiveResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsArchiveModel.collectionsArchiveResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Archive a collection',
      description:
        'Archiving a collection hides it, and all of the documents within it, from the sidebar and search results. Archived collections can be restored at a later date.',
      operationId: 'collectionsArchive',
    },
  })
