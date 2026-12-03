import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const networkHandler = new Hono().get(
  '/network/:networkId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        networkId: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
