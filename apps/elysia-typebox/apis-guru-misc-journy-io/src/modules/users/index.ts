import { Elysia } from 'elysia'
import { UsersModel } from './model'

export const users = new Elysia()
  .delete('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.deleteUserBody,
    response: {
      202: UsersModel.deleteUserResponse202,
      400: UsersModel.deleteUserResponse400,
      401: UsersModel.deleteUserResponse401,
      403: UsersModel.deleteUserResponse403,
      429: UsersModel.deleteUserResponse429,
      500: UsersModel.deleteUserResponse500,
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete user',
      description: 'Endpoint to delete a user.',
      operationId: 'deleteUser',
    },
  })
  .post('/users/upsert', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.upsertUserBody,
    response: {
      201: UsersModel.upsertUserResponse201,
      400: UsersModel.upsertUserResponse400,
      401: UsersModel.upsertUserResponse401,
      403: UsersModel.upsertUserResponse403,
      429: UsersModel.upsertUserResponse429,
      500: UsersModel.upsertUserResponse500,
    },
    detail: {
      tags: ['Users'],
      summary: 'Create or update user',
      description: 'Endpoint to create or update a user.',
      operationId: 'upsertUser',
    },
  })
