import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getSuggestedFollowsFriendsOnlyHandler = new Hono().post(
  '/get_suggested_follows_friends_only',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
