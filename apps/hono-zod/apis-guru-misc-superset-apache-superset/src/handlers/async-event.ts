import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const asyncEventHandler = new Hono().get(
  '/async_event/',
  sValidator('query', z.object({ last_id: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
