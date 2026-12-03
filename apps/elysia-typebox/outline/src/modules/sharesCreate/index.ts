import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  ShareSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { SharesCreateModel } from './model'

export const sharesCreate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    Share: ShareSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/shares.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: SharesCreateModel.sharesCreateBody,
    response: {
      200: SharesCreateModel.sharesCreateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: SharesCreateModel.sharesCreateResponse429,
    },
    detail: {
      tags: ['Shares'],
      summary: 'Create a share',
      description:
        'Creates a new share link that can be used by to access a document or collection. If you request multiple shares for the same resource with the same API key, the same share object will be returned. By default all shares are unpublished. Exactly one of `documentId` or `collectionId` must be provided.',
      operationId: 'sharesCreate',
    },
  })
