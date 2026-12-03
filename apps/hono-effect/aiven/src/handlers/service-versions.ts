import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const serviceVersionsHandler = new Hono().get(
  '/service_versions',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        visible_until: Schema.Literals(['end-of-availability', 'end-of-life']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('end-of-availability')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
