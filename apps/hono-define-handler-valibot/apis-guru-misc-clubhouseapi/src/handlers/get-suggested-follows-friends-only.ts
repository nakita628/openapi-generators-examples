import { Hono } from 'hono'
import { postGetSuggestedFollowsFriendsOnlyHandler } from '../routes'

export const getSuggestedFollowsFriendsOnlyHandler = new Hono().post(
  '/get_suggested_follows_friends_only',
  postGetSuggestedFollowsFriendsOnlyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
