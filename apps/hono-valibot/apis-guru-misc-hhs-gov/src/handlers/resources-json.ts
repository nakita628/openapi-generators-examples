import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const resourcesJsonHandler = new Hono().get(
  '/resources.json',
  sValidator('query', v.object({ q: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
