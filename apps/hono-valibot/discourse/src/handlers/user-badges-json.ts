import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userBadgesJsonHandler = new Hono().post(
  '/user_badges.json',
  sValidator('json', v.union([v.any(), v.any()])),
  (c) => { throw new Error('Not implemented') },
)
