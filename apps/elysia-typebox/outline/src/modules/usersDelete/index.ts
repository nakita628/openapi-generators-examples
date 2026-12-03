import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { UsersDeleteModel } from './model'

export const usersDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/users.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersDeleteModel.usersDeleteBody,
    response: {
      200: UsersDeleteModel.usersDeleteResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: UsersDeleteModel.usersDeleteResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        'Deleting a user removes the object entirely. In almost every circumstance it is preferable to suspend a user, as a deleted user can be recreated by signing in with SSO again.',
      operationId: 'usersDelete',
    },
  })
