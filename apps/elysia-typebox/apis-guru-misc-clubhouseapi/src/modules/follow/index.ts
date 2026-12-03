import { Elysia, t } from 'elysia'
import { FollowModel } from './model'

export const follow = new Elysia().post('/follow', ({ body }) => { throw new Error('Not implemented') }, {
  body: FollowModel.postFollowBody,
  response: { 401: t.Void() },
  detail: { tags: [], summary: 'follows a user', operationId: 'postFollow' },
})
