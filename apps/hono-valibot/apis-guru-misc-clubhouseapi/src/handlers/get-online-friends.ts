import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getOnlineFriendsHandler = new Hono().post(
  '/get_online_friends',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
