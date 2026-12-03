import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const thumbnailsHandler = new Hono().get(
  '/thumbnails/satellite/:area',
  sValidator('param', type({ area: "'a' | 'e' | 'g' | 'h' | 'p' | 's' | 'w'" })),
  (c) => { throw new Error('Not implemented') },
)
