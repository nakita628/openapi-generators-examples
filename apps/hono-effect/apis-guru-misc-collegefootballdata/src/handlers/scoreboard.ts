import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const scoreboardHandler = new Hono().get(
  '/scoreboard',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        classification: Schema.optionalKey(Schema.String),
        conference: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
