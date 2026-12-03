import { Elysia, t } from 'elysia'
import { GetSuggestedFollowsFriendsOnlyModel } from './model'

export const getSuggestedFollowsFriendsOnly = new Elysia().post(
  '/get_suggested_follows_friends_only',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: GetSuggestedFollowsFriendsOnlyModel.postGet_suggested_follows_friends_onlyBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'find people to follow by uploading contacts during signup',
      operationId: 'postGet_suggested_follows_friends_only',
    },
  },
)
