import { Elysia, t } from 'elysia'
import {
  ChangePasswordModelPostSchema,
  UserModelGetSchema,
  UserModelPatchSchema,
  UserModelPostSchema,
  UserRoleModelSchema,
  UserRoleModelPatchSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    ChangePasswordModelPost: ChangePasswordModelPostSchema,
    UserModelGet: UserModelGetSchema,
    UserModelPatch: UserModelPatchSchema,
    UserModelPost: UserModelPostSchema,
    UserRoleModel: UserRoleModelSchema,
    UserRoleModelPatch: UserRoleModelPatchSchema,
  })
  .get('/users', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.get_users_resourceHeaders,
    response: { 200: UsersModel.get_users_resourceResponse200, 403: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Get all users',
      description: 'Return the list of users\n\n**Permission required:** edit_users',
      operationId: 'get_users_resource',
    },
  })
  .post('/users', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.post_users_resourceHeaders,
    body: 'UserModelPost',
    response: { 201: 'UserModelGet', 400: t.Void(), 403: t.Void(), 404: t.Void(), 406: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Create user',
      description:
        'Create a new user with the provided attributes and roles\n\n**Permission required:** edit_users',
      operationId: 'post_users_resource',
    },
  })
  .get('/users/me', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.get_meHeaders,
    response: { 200: 'UserModelGet' },
    detail: {
      tags: ['users'],
      summary: 'Return info on the current user',
      description: 'Return user info of the authenticated used making the call',
      operationId: 'get_me',
    },
  })
  .post('/users/me/change_password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChangePasswordModelPost',
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Change the current user password',
      description: 'Update the current authenticated user password',
      operationId: 'post_change_password',
    },
  })
  .get('/users/:user_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_user_resourceParams,
    headers: UsersModel.get_user_resourceHeaders,
    response: { 200: 'UserModelGet', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Get user',
      description: 'Return user attribute\n\n**Permission required:** edit_users',
      operationId: 'get_user_resource',
    },
  })
  .delete('/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_user_resourceParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Delete a user',
      description:
        'Delete the given user.\n\n**WARNING** This will completely remove the user, this is not recoverable',
      operationId: 'delete_user_resource',
    },
  })
  .patch('/users/:user_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.patch_user_resourceParams,
    headers: UsersModel.patch_user_resourceHeaders,
    body: 'UserModelPatch',
    response: { 200: 'UserModelGet', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Update user',
      description:
        'Update the given user with the provided attributes\n\n**Permission required:** edit_users',
      operationId: 'patch_user_resource',
    },
  })
