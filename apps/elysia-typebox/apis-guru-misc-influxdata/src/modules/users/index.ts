import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  PasswordResetBodySchema,
  UserSchema,
  UserResponseSchema,
  UsersSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Error: ErrorSchema,
    PasswordResetBody: PasswordResetBodySchema,
    User: UserSchema,
    UserResponse: UserResponseSchema,
    Users: UsersSchema,
  })
  .get('/users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UsersModel.GetUsersQuery,
    headers: UsersModel.GetUsersHeaders,
    response: { 200: 'Users', default: 'Error' },
    detail: { tags: ['Users'], summary: 'List all users', operationId: 'GetUsers' },
  })
  .post('/users', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.PostUsersHeaders,
    body: 'User',
    response: { 201: 'UserResponse', default: 'Error' },
    detail: { tags: ['Users'], summary: 'Create a user', operationId: 'PostUsers' },
  })
  .get('/users/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetUsersIDParams,
    headers: UsersModel.GetUsersIDHeaders,
    response: { 200: 'UserResponse', default: 'Error' },
    detail: { tags: ['Users'], summary: 'Retrieve a user', operationId: 'GetUsersID' },
  })
  .delete('/users/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteUsersIDParams,
    headers: UsersModel.DeleteUsersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: { tags: ['Users'], summary: 'Delete a user', operationId: 'DeleteUsersID' },
  })
  .patch('/users/:userID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.PatchUsersIDParams,
    headers: UsersModel.PatchUsersIDHeaders,
    body: 'User',
    response: { 200: 'UserResponse', default: 'Error' },
    detail: { tags: ['Users'], summary: 'Update a user', operationId: 'PatchUsersID' },
  })
  .post('/users/:userID/password', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.PostUsersIDPasswordParams,
    headers: UsersModel.PostUsersIDPasswordHeaders,
    body: 'PasswordResetBody',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Update a password',
      operationId: 'PostUsersIDPassword',
      security: [{ BasicAuth: [] }],
    },
  })
