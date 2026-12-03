import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getSuggestedFollowsFriendsOnlyHandler = new Hono().post(
  '/get_suggested_follows_friends_only',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
