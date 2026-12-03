import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventIdsHandler = new Hono().get(
  '/event_ids',
  sValidator('query', z.object({ ids: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
