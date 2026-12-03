import { Elysia } from 'elysia'
import { UsersJsonModel } from './model'

export const usersJson = new Elysia().post('/users.json', ({ headers, body }) => { throw new Error('Not implemented') }, {
  headers: UsersJsonModel.createUserHeaders,
  body: UsersJsonModel.createUserBody,
  response: { 200: UsersJsonModel.createUserResponse200 },
  detail: { tags: ['Users'], summary: 'Creates a user', operationId: 'createUser' },
})
