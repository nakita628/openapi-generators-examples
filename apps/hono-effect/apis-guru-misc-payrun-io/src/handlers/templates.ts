import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const templatesHandler = new Hono().get(
  '/Templates',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
