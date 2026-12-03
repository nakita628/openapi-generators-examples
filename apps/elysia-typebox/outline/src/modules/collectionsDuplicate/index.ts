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
import { CollectionsDuplicateModel } from './model'

export const collectionsDuplicate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Collection: CollectionSchema,
    Error: ErrorSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/collections.duplicate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsDuplicateModel.collectionsDuplicateBody,
    response: {
      200: CollectionsDuplicateModel.collectionsDuplicateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsDuplicateModel.collectionsDuplicateResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Duplicate a collection',
      description:
        "Duplicate an existing collection along with its published documents. The\noriginal collection's settings – icon, color, permission, sharing, and\nsorting – are preserved on the copy. Draft and archived documents are\nnot duplicated. Document duplication runs asynchronously in the\nbackground, so the copy may initially be returned before all of its\ndocuments have been created.\n",
      operationId: 'collectionsDuplicate',
    },
  })
