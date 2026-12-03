import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { InputFileSchema } from '../components'

export const setChatPhotoHandler = new Hono().post(
  '/setChatPhoto',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        chat_id: Schema.Union([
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
          Schema.String,
        ]).annotate({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
        photo: InputFileSchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
