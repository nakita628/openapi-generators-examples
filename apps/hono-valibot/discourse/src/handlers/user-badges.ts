import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userBadgesHandler = new Hono().get(
  '/user-badges/:username.json',
  sValidator('param', v.object({ username: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
