import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const nameAuthoritiesHandler = new Hono().get(
  '/nameAuthorities',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        outputFormat: Schema.Literals(['json', 'xml']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
