import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { EndpointListSchema } from '../components'

export const makeSubUserKeyHandler = new Hono().post(
  '/makeSubUserKey',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        apiID: Schema.String,
        apiKey: Schema.String,
        siteName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('localhost'))),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(EndpointListSchema)),
  (c) => { throw new Error('Not implemented') },
)
