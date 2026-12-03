import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const kickChatMemberHandler = new Hono().post(
  '/kickChatMember',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
          description:
            'Unique identifier for the target group or username of the target supergroup or channel (in the format `@channelusername`)',
        }),
        until_date: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Date when the user will be unbanned, unix time. If user is banned for more than 366 days or less than 30 seconds from the current time they are considered to be banned forever',
          }),
        ),
        user_id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier of the target user',
        }),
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
            'Unique identifier for the target group or username of the target supergroup or channel (in the format `@channelusername`)',
        }),
        until_date: Schema.optionalKey(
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
                'Date when the user will be unbanned, unix time. If user is banned for more than 366 days or less than 30 seconds from the current time they are considered to be banned forever',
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
          .annotate({ description: 'Unique identifier of the target user' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
