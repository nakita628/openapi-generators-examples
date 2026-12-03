import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const regionsHandler = new Hono().get(
  '/regions/:source_language',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ source_language: Schema.Literal('en') })),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
        app_key: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
