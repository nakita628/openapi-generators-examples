import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const antichessHandler = new Hono().get(
  '/antichess',
  sValidator('query', v.object({ fen: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
