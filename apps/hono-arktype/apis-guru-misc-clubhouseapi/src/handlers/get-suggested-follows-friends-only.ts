import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getSuggestedFollowsFriendsOnlyHandler = new Hono().post(
  '/get_suggested_follows_friends_only',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
