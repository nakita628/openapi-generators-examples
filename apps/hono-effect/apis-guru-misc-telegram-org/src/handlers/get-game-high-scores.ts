import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const getGameHighScoresHandler = new Hono().post(
  '/getGameHighScores',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        chat_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
          }),
        ),
        inline_message_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          }),
        ),
        message_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
          }),
        ),
        user_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Target user id' }),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        chat_id: Schema.optionalKey(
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
            .check(Schema.isInt())
            .annotate({
              description:
                'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
            }),
        ),
        inline_message_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          }),
        ),
        message_id: Schema.optionalKey(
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
            .check(Schema.isInt())
            .annotate({
              description:
                'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
            }),
        ),
        user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ description: 'Target user id' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
