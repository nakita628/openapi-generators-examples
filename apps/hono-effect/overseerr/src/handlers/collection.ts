import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const collectionHandler = new Hono().get(
  '/collection/:collectionId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        collectionId: Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [537982] }),
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
