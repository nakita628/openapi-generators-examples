import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const teamIntegrationLogsHandler = new Hono().get(
  '/team.integrationLogs',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String,
        app_id: Schema.optionalKey(Schema.String),
        change_type: Schema.optionalKey(Schema.String),
        count: Schema.optionalKey(Schema.String),
        page: Schema.optionalKey(Schema.String),
        service_id: Schema.optionalKey(Schema.String),
        user: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
