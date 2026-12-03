import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const globalpageloadHandler = new Hono().get(
  '/globalpageload',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ license: Schema.String, origin: Schema.String, url: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
