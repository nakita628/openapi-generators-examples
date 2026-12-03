import { Elysia, t } from 'elysia'
import { GetOnlineFriendsModel } from './model'

export const getOnlineFriends = new Elysia().post('/get_online_friends', ({ body }) => { throw new Error('Not implemented') }, {
  body: GetOnlineFriendsModel.postGet_online_friendsBody,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'gets online friends on the app homepage.',
    operationId: 'postGet_online_friends',
  },
})
