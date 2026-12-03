import { Elysia, t } from 'elysia'
import { ErrorResponseSchema, UpdateUserRequestSchema, UserSchema } from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    UpdateUserRequest: UpdateUserRequestSchema,
    User: UserSchema,
  })
  .get('/user', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User', 403: 'ErrorResponse' },
    detail: {
      tags: ['user'],
      summary: 'Get the authenticated user',
      operationId: 'getAuthenticatedUser',
    },
  })
  .put('/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateUserRequest',
    response: { 200: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['user'], summary: 'Update a user', operationId: 'updateUser' },
  })
