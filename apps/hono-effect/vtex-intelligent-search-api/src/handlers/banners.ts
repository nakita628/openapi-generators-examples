import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const bannersHandler = new Hono().get(
  '/banners/:facets',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        facets: Schema.NullOr(Schema.String).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('/')),
        ),
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.optionalKey(Schema.String),
        locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
