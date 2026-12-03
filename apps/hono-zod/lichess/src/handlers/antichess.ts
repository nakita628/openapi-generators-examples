import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const antichessHandler = new Hono().get(
  '/antichess',
  sValidator('query', z.object({ fen: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
