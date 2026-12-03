import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getOnlineFriendsHandler = new Hono().post(
  '/get_online_friends',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
