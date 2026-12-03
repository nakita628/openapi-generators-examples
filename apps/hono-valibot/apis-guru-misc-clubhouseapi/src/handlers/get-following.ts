import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getFollowingHandler = new Hono().post(
  '/get_following',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
