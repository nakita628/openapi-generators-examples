import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const contentJsonHandler = new Hono().get(
  '/content.json',
  sValidator('query', z.object({ url: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
