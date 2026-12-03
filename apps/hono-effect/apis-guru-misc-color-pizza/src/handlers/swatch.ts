import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const swatchHandler = new Hono().get(
  '/swatch/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ color: Schema.String, name: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
