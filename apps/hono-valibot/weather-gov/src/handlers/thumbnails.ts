import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const thumbnailsHandler = new Hono().get(
  '/thumbnails/satellite/:area',
  sValidator('param', v.object({ area: v.picklist(['a', 'e', 'g', 'h', 'p', 's', 'w']) })),
  (c) => { throw new Error('Not implemented') },
)
