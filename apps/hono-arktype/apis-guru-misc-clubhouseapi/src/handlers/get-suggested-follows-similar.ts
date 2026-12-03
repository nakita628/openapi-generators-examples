import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getSuggestedFollowsSimilarHandler = new Hono().post(
  '/get_suggested_follows_similar',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
