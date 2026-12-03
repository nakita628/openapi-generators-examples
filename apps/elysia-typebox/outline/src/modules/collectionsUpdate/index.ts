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
import { CollectionsUpdateModel } from './model'

export const collectionsUpdate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Collection: CollectionSchema,
    Error: ErrorSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/collections.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsUpdateModel.collectionsUpdateBody,
    response: {
      200: CollectionsUpdateModel.collectionsUpdateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsUpdateModel.collectionsUpdateResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Update a collection',
      description:
        "Update an existing collection's properties such as name, description, icon, color, sharing settings, or permission level.",
      operationId: 'collectionsUpdate',
    },
  })
