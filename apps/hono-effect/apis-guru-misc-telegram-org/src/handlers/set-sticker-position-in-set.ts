import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const setStickerPositionInSetHandler = new Hono().post(
  '/setStickerPositionInSet',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        position: Schema.Number.check(Schema.isInt()).annotate({
          description: 'New sticker position in the set, zero-based',
        }),
        sticker: Schema.String.annotate({ description: 'File identifier of the sticker' }),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        position: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ description: 'New sticker position in the set, zero-based' }),
        sticker: Schema.String.annotate({ description: 'File identifier of the sticker' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
