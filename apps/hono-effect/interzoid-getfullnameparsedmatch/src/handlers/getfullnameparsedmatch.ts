import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getfullnameparsedmatchHandler = new Hono().get(
  '/getfullnameparsedmatch',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ license: Schema.String, firstname: Schema.String, lastname: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
