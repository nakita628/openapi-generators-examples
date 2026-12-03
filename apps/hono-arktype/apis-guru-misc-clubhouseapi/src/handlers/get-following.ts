import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getFollowingHandler = new Hono().post(
  '/get_following',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
