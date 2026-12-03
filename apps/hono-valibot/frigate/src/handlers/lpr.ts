import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const lprHandler = new Hono().put(
  '/lpr/reprocess',
  sValidator('query', v.object({ event_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
