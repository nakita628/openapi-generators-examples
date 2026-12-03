import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BotCommandSchema } from '../components'

export const setMyCommandsHandler = new Hono().post(
  '/setMyCommands',
  tbValidator(
    'json',
    Type.Object({
      commands: Type.Array(BotCommandSchema, {
        description:
          "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
      }),
    }),
  ),
  tbValidator(
    'form',
    Type.Object({
      commands: Type.Array(BotCommandSchema, {
        description:
          "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
