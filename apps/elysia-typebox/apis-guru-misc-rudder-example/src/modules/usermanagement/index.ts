import { Elysia } from 'elysia'
import { UsersSchema } from '../../components/schemas'
import { UsermanagementModel } from './model'

export const usermanagement = new Elysia()
  .model({ Users: UsersSchema })
  .post('/usermanagement', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Users',
    response: { 200: UsermanagementModel.addUserResponse200 },
    detail: {
      tags: ['🧩 User Management'],
      summary: 'Add user',
      description: 'Add a new user',
      operationId: 'addUser',
    },
  })
  .get('/usermanagement/roles', () => { throw new Error('Not implemented') }, {
    response: { 200: UsermanagementModel.getRoleResponse200 },
    detail: {
      tags: ['🧩 User Management'],
      summary: 'List all roles',
      description: 'Get all available roles and their rights',
      operationId: 'getRole',
    },
  })
  .post('/usermanagement/update/:username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsermanagementModel.updateUserParams,
    body: 'Users',
    response: { 200: UsermanagementModel.updateUserResponse200 },
    detail: {
      tags: ['🧩 User Management'],
      summary: "Update user's infos",
      description:
        'Rename, change password (pre-hashed or not) and change permission of an user. If a parameter is empty, it will be ignored.',
      operationId: 'updateUser',
    },
  })
  .get('/usermanagement/users', () => { throw new Error('Not implemented') }, {
    response: { 200: UsermanagementModel.getUserInfoResponse200 },
    detail: {
      tags: ['🧩 User Management'],
      summary: 'List all users',
      description: 'Get the list of all present users and their permissions',
      operationId: 'getUserInfo',
    },
  })
  .get('/usermanagement/users/reload', () => { throw new Error('Not implemented') }, {
    response: { 200: UsermanagementModel.reloadUserConfResponse200 },
    detail: {
      tags: ['🧩 User Management'],
      summary: 'Reload user',
      description: 'Reload the users from the file system, in the configuration file',
      operationId: 'reloadUserConf',
    },
  })
  .delete('/usermanagement/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsermanagementModel.deleteUserParams,
    response: { 200: UsermanagementModel.deleteUserResponse200 },
    detail: {
      tags: ['🧩 User Management'],
      summary: 'Delete an user',
      description: 'Delete the user and his permissions',
      operationId: 'deleteUser',
    },
  })
