import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rankingsHandler = new Hono().get(
  '/rankings',
  sValidator('query', z.object({ hero_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
