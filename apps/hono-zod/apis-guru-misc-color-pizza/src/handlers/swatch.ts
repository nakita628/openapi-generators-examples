import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const swatchHandler = new Hono().get(
  '/swatch/',
  sValidator('query', z.object({ color: z.string(), name: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
