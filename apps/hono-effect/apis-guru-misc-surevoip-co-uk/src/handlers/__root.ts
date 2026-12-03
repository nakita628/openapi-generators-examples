import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        hypermedia: Schema.Literals(['yes', 'no']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('yes')),
        ),
        'content-type': Schema.Literals([
          'application/json',
          'text/html',
          'text/xml',
          'application/xml',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
