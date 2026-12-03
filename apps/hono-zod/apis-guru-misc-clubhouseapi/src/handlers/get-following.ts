import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getFollowingHandler = new Hono().post(
  '/get_following',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
