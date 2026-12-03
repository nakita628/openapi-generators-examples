import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const comicIdHandler = new Hono().get(
  '/:comicId/info.0.json',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        comicId: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
