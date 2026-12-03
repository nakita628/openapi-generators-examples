import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const scoreboardHandler = new Hono().get(
  '/scoreboard',
  sValidator('query', v.partial(v.object({ classification: v.string(), conference: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
