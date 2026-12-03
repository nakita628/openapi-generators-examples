import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getOnlineFriendsHandler = new Hono().post(
  '/get_online_friends',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
