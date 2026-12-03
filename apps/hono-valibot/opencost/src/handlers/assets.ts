import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const assetsHandler = new Hono().get(
  '/assets',
  sValidator('query', v.object({ window: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
