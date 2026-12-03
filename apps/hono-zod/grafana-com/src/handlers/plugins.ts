import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pluginsHandler = new Hono().get(
  '/plugins/:slug',
  sValidator('param', z.object({ slug: z.string() })),
  sValidator('query', z.object({ version: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
