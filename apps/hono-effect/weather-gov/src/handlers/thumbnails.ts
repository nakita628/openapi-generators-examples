import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const thumbnailsHandler = new Hono().get(
  '/thumbnails/satellite/:area',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ area: Schema.Literals(['a', 'e', 'g', 'h', 'p', 's', 'w']) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
