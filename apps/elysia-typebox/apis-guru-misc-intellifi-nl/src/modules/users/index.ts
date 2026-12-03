import { Elysia } from 'elysia'
import {
  IdReadOnlySchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  UrlSchema,
  UserSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    IdReadOnly: IdReadOnlySchema,
    ResponseDefaultResource: ResponseDefaultResourceSchema,
    ResponseEnvelope: ResponseEnvelopeSchema,
    TimeCreated: TimeCreatedSchema,
    Url: UrlSchema,
    User: UserSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: { 200: UsersModel.getUsersResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get all users',
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getUsers',
      security: [{ CookieSid: [] }],
    },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'User',
    response: { 201: 'ResponseDefaultResource' },
    detail: {
      tags: ['users'],
      summary: 'Create user',
      description: 'Can only be used by an **administrative** user.',
      operationId: 'addUser',
      security: [{ CookieSid: [] }],
    },
  })
  .get('/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserByIdParams,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Get user',
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getUserById',
      security: [{ CookieSid: [] }],
    },
  })
  .put('/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateUserParams,
    body: 'User',
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['users'],
      summary: 'Update existing user',
      description: 'Can only be used by an **administrative** user.',
      operationId: 'updateUser',
      security: [{ CookieSid: [] }],
    },
  })
  .delete('/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUserParams,
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['users'],
      summary: 'Delete user',
      description: 'Can only be used by an **administrative** user.',
      operationId: 'deleteUser',
      security: [{ CookieSid: [] }],
    },
  })
