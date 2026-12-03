import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const setGameScoreHandler = new Hono().post(
  '/setGameScore',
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
        disable_edit_message: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Pass True, if the game message should not be automatically edited to include the current scoreboard',
          }),
        ),
        force: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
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
        score: Schema.Number.check(Schema.isInt()).annotate({
          description: 'New score, must be non-negative',
        }),
        user_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'User identifier' }),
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
        disable_edit_message: Schema.optionalKey(
          Schema.String.check(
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
            .annotate({
              description:
                'Pass True, if the game message should not be automatically edited to include the current scoreboard',
            }),
        ),
        force: Schema.optionalKey(
          Schema.String.check(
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
            .annotate({
              description:
                'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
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
        score: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ description: 'New score, must be non-negative' }),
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
          .annotate({ description: 'User identifier' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
