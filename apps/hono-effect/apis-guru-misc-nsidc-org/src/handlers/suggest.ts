import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const suggestHandler = new Hono().get(
  '/suggest',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        q: Schema.String,
        source: Schema.Literals(['NSIDC', 'ADE']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('NSIDC')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
