import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { AuthDeleteModel } from './model'

export const authDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/auth.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthDeleteModel.authDeleteBody,
    response: {
      200: AuthDeleteModel.authDeleteResponse200,
      401: 'Error',
      429: AuthDeleteModel.authDeleteResponse429,
    },
    detail: {
      tags: ['Auth'],
      summary: 'Sign out',
      description:
        "Sign out the authenticated user. This rotates the user's token secret, immediately invalidating all existing API tokens and sessions for that user.",
      operationId: 'authDelete',
    },
  })
