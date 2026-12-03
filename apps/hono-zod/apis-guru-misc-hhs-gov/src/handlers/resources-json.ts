import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const resourcesJsonHandler = new Hono().get(
  '/resources.json',
  sValidator('query', z.object({ q: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
