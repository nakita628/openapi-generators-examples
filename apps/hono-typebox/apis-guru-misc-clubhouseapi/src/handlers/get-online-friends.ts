import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getOnlineFriendsHandler = new Hono().post(
  '/get_online_friends',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
