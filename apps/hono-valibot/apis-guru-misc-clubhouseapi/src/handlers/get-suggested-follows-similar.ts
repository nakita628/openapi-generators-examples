import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getSuggestedFollowsSimilarHandler = new Hono().post(
  '/get_suggested_follows_similar',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
