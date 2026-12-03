import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const setChatDescriptionHandler = new Hono().post(
  '/setChatDescription',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'New chat description, 0-255 characters' }),
        ),
      }),
    ),
  ),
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
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'New chat description, 0-255 characters' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
