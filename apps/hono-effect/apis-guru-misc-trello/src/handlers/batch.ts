import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const batchHandler = new Hono().get(
  '/batch',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ urls: Schema.String, key: Schema.String, token: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
