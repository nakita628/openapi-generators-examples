import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const teamAccessLogsHandler = new Hono().get(
  '/team.accessLogs',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String,
        before: Schema.optionalKey(Schema.String),
        count: Schema.optionalKey(Schema.String),
        page: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
