import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const categorizeHandler = new Hono().post(
  '/categorize',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        type: Schema.String.annotate({ description: 'type of the transaction (default: unknown)' }),
        value: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'value of the transaction' }),
        wording: Schema.String.annotate({ description: 'label of the transaction' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
