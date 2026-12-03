import { Elysia } from 'elysia'
import {
  EmptySchema,
  ErrorSchema,
  PatchUserIdSchema,
  PostUsersSchema,
  UserSchema,
  UsersSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Empty: EmptySchema,
    Error: ErrorSchema,
    PatchUserId: PatchUserIdSchema,
    PostUsers: PostUsersSchema,
    User: UserSchema,
    Users: UsersSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: {
      200: 'Users',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getUsers',
      security: [{ OAuth2: ['api.lucidtech.ai/users:read'] }],
    },
  })
  .post('/users', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.postUsersHeaders,
    body: 'PostUsers',
    response: { 200: 'User', 400: 'Error', 403: 'Error', 404: 'Error', 415: 'Error', 500: 'Error' },
    detail: {
      tags: [],
      operationId: 'postUsers',
      security: [{ OAuth2: ['api.lucidtech.ai/users:write'] }],
    },
  })
  .options('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsUsers' },
  })
  .get('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUserIdParams,
    response: { 200: 'User', 400: 'Error', 403: 'Error', 404: 'Error', 415: 'Error', 500: 'Error' },
    detail: {
      tags: [],
      operationId: 'getUsersByUserId',
      security: [{ OAuth2: ['api.lucidtech.ai/users:read'] }],
    },
  })
  .delete('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersByUserIdParams,
    response: { 200: 'User', 400: 'Error', 403: 'Error', 404: 'Error', 415: 'Error', 500: 'Error' },
    detail: {
      tags: [],
      operationId: 'deleteUsersByUserId',
      security: [{ OAuth2: ['api.lucidtech.ai/users:read'] }],
    },
  })
  .options('/users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.optionsUsersByUserIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsUsersByUserId' },
  })
  .patch('/users/:userId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.patchUsersByUserIdParams,
    headers: UsersModel.patchUsersByUserIdHeaders,
    body: 'PatchUserId',
    response: { 200: 'User', 400: 'Error', 403: 'Error', 404: 'Error', 415: 'Error', 500: 'Error' },
    detail: {
      tags: [],
      operationId: 'patchUsersByUserId',
      security: [{ OAuth2: ['api.lucidtech.ai/users:write'] }],
    },
  })
