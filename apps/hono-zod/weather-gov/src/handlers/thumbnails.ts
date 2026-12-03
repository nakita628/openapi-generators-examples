import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const thumbnailsHandler = new Hono().get(
  '/thumbnails/satellite/:area',
  sValidator('param', z.object({ area: z.enum(['a', 'e', 'g', 'h', 'p', 's', 'w']) })),
  (c) => { throw new Error('Not implemented') },
)
