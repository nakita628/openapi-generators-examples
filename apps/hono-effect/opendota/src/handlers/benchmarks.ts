import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const benchmarksHandler = new Hono().get(
  '/benchmarks',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        hero_id: Schema.String,
        bracket: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        role: Schema.optionalKey(Schema.Literals(['core', 'support'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
