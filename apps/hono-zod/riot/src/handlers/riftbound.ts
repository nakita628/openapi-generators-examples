import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const riftboundHandler = new Hono().get(
  '/riftbound/content/v1/contents',
  sValidator('query', z.object({ locale: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
