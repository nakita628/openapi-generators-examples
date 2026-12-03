import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const assetsHandler = new Hono().get(
  '/assets',
  sValidator('query', z.object({ window: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
