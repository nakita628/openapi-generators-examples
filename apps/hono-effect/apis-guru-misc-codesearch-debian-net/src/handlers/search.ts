import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const searchHandler = new Hono().get(
  '/search',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.String,
        match_mode: Schema.Literals(['literal', 'regexp']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('regexp')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
