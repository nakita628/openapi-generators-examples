import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const proxyHandler = new Hono().get(
  '/proxy',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Token: Schema.optionalKey(Schema.String),
        Address: Schema.optionalKey(Schema.String),
        Port: Schema.optionalKey(Schema.String),
        Protocol: Schema.optionalKey(Schema.String),
        AccessType: Schema.optionalKey(Schema.String),
        ResponseTime: Schema.optionalKey(Schema.String),
        IsSsl: Schema.optionalKey(Schema.String),
        Uptime: Schema.optionalKey(Schema.String),
        Country: Schema.optionalKey(Schema.String),
        Continent: Schema.optionalKey(Schema.String),
        Timezone: Schema.optionalKey(Schema.String),
        LastTested: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        correlation_id: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('d85ab6a3-51a9-4359-b9d3-41f5dffb366e')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
