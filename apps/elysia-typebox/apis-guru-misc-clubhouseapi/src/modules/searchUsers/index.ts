import { Elysia, t } from 'elysia'
import { SearchUsersModel } from './model'

export const searchUsers = new Elysia().post('/search_users', ({ body }) => { throw new Error('Not implemented') }, {
  body: SearchUsersModel.postSearch_usersBody,
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'search for users', operationId: 'postSearch_users' },
})
