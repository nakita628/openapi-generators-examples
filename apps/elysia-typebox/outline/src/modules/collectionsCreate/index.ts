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
import { CollectionsCreateModel } from './model'

export const collectionsCreate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Collection: CollectionSchema,
    Error: ErrorSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/collections.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsCreateModel.collectionsCreateBody,
    response: {
      200: CollectionsCreateModel.collectionsCreateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: CollectionsCreateModel.collectionsCreateResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Create a collection',
      description:
        'Create a new collection with the specified name, description, icon, color, and permission settings. Collections are used to organize documents.',
      operationId: 'collectionsCreate',
    },
  })
