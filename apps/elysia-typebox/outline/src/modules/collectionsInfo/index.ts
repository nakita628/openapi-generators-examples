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
import { CollectionsInfoModel } from './model'

export const collectionsInfo = new Elysia()
  .model({
    Ability: AbilitySchema,
    Collection: CollectionSchema,
    Error: ErrorSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/collections.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsInfoModel.collectionsInfoBody,
    response: {
      200: CollectionsInfoModel.collectionsInfoResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsInfoModel.collectionsInfoResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Retrieve a collection',
      description: 'Retrieve the details of a collection by its unique identifier.',
      operationId: 'collectionsInfo',
    },
  })
