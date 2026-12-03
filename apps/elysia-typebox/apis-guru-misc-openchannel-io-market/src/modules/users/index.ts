import { Elysia, t } from 'elysia'
import { UsersModel } from './model'

export const users = new Elysia()
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['users : Find and modify users '],
      summary: 'Returns a paginated list of users',
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      operationId: 'getUsers',
    },
  })
  .get('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUserIdParams,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['users : Find and modify users '],
      summary: 'Return a single user',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      operationId: 'getUsersByUserId',
    },
  })
  .post('/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByUserIdParams,
    query: UsersModel.postUsersByUserIdQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['users : Find and modify users '],
      summary: "Updates a single user or adds the user if they don't exist",
      operationId: 'postUsersByUserId',
    },
  })
  .delete('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersByUserIdParams,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['users : Find and modify users '],
      summary: 'Removes a single user',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      operationId: 'deleteUsersByUserId',
    },
  })
  .patch('/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.patchUsersByUserIdParams,
    query: UsersModel.patchUsersByUserIdQuery,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['users : Find and modify users '],
      summary: 'Updates user fields',
      operationId: 'patchUsersByUserId',
    },
  })
