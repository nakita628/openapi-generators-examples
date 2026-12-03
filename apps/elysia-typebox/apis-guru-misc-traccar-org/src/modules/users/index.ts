import { Elysia, t } from 'elysia'
import { UserSchema } from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({ User: UserSchema })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: { 200: UsersModel.getUsersResponse200, 400: t.Void() },
    detail: { tags: ['Users'], summary: 'Fetch a list of Users', operationId: 'getUsers' },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'User',
    response: { 200: 'User' },
    detail: { tags: ['Users'], summary: 'Create a User', operationId: 'postUsers' },
  })
  .put('/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putUsersByIdParams,
    body: 'User',
    response: { 200: 'User' },
    detail: { tags: ['Users'], summary: 'Update a User', operationId: 'putUsersById' },
  })
  .delete('/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersByIdParams,
    response: { 204: t.Void() },
    detail: { tags: ['Users'], summary: 'Delete a User', operationId: 'deleteUsersById' },
  })
