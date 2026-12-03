import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rankingsHandler = new Hono().get(
  '/rankings',
  sValidator('query', v.object({ hero_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
