import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getSuggestedFollowsFriendsOnlyHandler = new Hono().post(
  '/get_suggested_follows_friends_only',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
