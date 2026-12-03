import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const lprHandler = new Hono().put(
  '/lpr/reprocess',
  sValidator('query', z.object({ event_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
