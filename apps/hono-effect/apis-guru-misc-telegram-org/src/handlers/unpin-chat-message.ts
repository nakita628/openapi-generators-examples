import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const unpinChatMessageHandler = new Hono().post(
  '/unpinChatMessage',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
        message_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Identifier of a message to unpin. If not specified, the most recent pinned message (by sending date) will be unpinned.',
          }),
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
                'Identifier of a message to unpin. If not specified, the most recent pinned message (by sending date) will be unpinned.',
            }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
