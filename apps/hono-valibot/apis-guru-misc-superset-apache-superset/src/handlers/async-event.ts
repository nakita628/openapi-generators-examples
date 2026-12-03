import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const asyncEventHandler = new Hono().get(
  '/async_event/',
  sValidator('query', v.partial(v.object({ last_id: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
