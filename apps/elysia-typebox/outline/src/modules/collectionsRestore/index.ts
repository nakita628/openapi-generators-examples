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
import { CollectionsRestoreModel } from './model'

export const collectionsRestore = new Elysia()
  .model({
    Ability: AbilitySchema,
    Collection: CollectionSchema,
    Error: ErrorSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/collections.restore', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsRestoreModel.collectionsRestoreBody,
    response: {
      200: CollectionsRestoreModel.collectionsRestoreResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsRestoreModel.collectionsRestoreResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Restore an archived collection',
      description:
        'Restore a previously archived collection, making it and the documents within it visible in the sidebar and search results once again.',
      operationId: 'collectionsRestore',
    },
  })
