import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const qodHandler = new Hono()
  .get(
    '/qod',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qod/categories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          detailed: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/qod/languages', (c) => { throw new Error('Not implemented') })
