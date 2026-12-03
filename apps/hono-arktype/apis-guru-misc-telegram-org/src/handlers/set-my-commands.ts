import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BotCommandSchema } from '../components'

export const setMyCommandsHandler = new Hono().post(
  '/setMyCommands',
  sValidator(
    'json',
    type({
      commands: type(BotCommandSchema)
        .array()
        .describe(
          "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        ),
    }),
  ),
  sValidator(
    'form',
    type({
      commands: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BotCommandSchema).array(),
        )
        .describe(
          "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
