import { Elysia, t } from 'elysia'
import {
  EmailInputSchema,
  ErrorSchema,
  HrefSchema,
  MetaSchema,
  UserSchema,
  UserCreateInputSchema,
  UserListSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    EmailInput: EmailInputSchema,
    Error: ErrorSchema,
    Href: HrefSchema,
    Meta: MetaSchema,
    User: UserSchema,
    UserCreateInput: UserCreateInputSchema,
    UserList: UserListSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.findUsersQuery,
    response: { 200: 'UserList', 401: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve all users',
      description:
        'Returns a list of users that the are accessible to the current user (all users in the current user’s projects, essentially).',
      operationId: 'findUsers',
    },
  })
  .post('/users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersModel.createUserQuery,
    body: 'UserCreateInput',
    response: { 201: 'User', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Create a user',
      description: 'Creates a user.',
      operationId: 'createUser',
    },
  })
  .get('/users/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.findUserByIdParams,
    query: UsersModel.findUserByIdQuery,
    response: { 200: 'User', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve a user',
      description: 'Returns a single user if the user has access',
      operationId: 'findUserById',
    },
  })
  .get('/users/:id/customdata', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.findUserCustomdataParams,
    response: { 200: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve the custom metadata of a user',
      description: 'Provides the custom metadata stored for this user in json format',
      operationId: 'findUserCustomdata',
    },
  })
