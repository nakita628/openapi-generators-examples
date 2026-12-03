import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { BotCommandSchema } from '../components'

export const setMyCommandsHandler = new Hono().post(
  '/setMyCommands',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        commands: Schema.Array(BotCommandSchema).annotate({
          description:
            "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        }),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        commands: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(BotCommandSchema)),
        ).annotate({
          description:
            "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
