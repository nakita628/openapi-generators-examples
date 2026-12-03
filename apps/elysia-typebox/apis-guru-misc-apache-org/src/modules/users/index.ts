import { Elysia, t } from 'elysia'
import {
  ActionSchema,
  ActionResourceSchema,
  CollectionInfoSchema,
  ErrorSchema,
  ResourceSchema,
  RoleSchema,
  UserSchema,
  UserCollectionSchema,
  UserCollectionItemSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Action: ActionSchema,
    ActionResource: ActionResourceSchema,
    CollectionInfo: CollectionInfoSchema,
    Error: ErrorSchema,
    Resource: ResourceSchema,
    Role: RoleSchema,
    User: UserSchema,
    UserCollection: UserCollectionSchema,
    UserCollectionItem: UserCollectionItemSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.get_usersQuery,
    response: { 200: 'UserCollection', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'List users',
      description: 'Get a list of users.\n\n*New in version 2.1.0*\n',
      operationId: 'get_users',
    },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'User',
    response: { 200: 'User', 400: 'Error', 401: 'Error', 403: 'Error', 409: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Create a user',
      description: 'Create a new user with unique username and email.\n\n*New in version 2.2.0*\n',
      operationId: 'post_user',
    },
  })
  .get('/users/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_userParams,
    response: { 200: 'UserCollectionItem', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Get a user',
      description: 'Get a user with a specific username.\n\n*New in version 2.1.0*\n',
      operationId: 'get_user',
    },
  })
  .delete('/users/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_userParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Delete a user',
      description: 'Delete a user with a specific username.\n\n*New in version 2.2.0*\n',
      operationId: 'delete_user',
    },
  })
  .patch('/users/:username', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.patch_userParams,
    query: UsersModel.patch_userQuery,
    body: 'User',
    response: { 200: 'Role', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Update a user',
      description: 'Update fields for a user.\n\n*New in version 2.2.0*\n',
      operationId: 'patch_user',
    },
  })
