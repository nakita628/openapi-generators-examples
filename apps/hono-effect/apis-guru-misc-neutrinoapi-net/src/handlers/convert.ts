import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const convertHandler = new Hono().get(
  '/convert',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'from-value': Schema.String,
        'from-type': Schema.String,
        'to-type': Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
