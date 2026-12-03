import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { CollectionsRemoveUserModel } from './model'

export const collectionsRemoveUser = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/collections.remove_user', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsRemoveUserModel.collectionsRemoveUserBody,
    response: {
      200: CollectionsRemoveUserModel.collectionsRemoveUserResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsRemoveUserModel.collectionsRemoveUserResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Remove a collection user',
      description: 'This method allows you to remove a user from the specified collection.',
      operationId: 'collectionsRemoveUser',
    },
  })
