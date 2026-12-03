import { Elysia, t } from 'elysia'
import { GetFollowingModel } from './model'

export const getFollowing = new Elysia().post('/get_following', ({ body }) => { throw new Error('Not implemented') }, {
  body: GetFollowingModel.postGet_followingBody,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary:
      'get a list of the users and clubs that this user is following. Returned users have bios truncated to ~80 characters.',
    operationId: 'postGet_following',
  },
})
