import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BotCommandSchema } from '../components'

export const setMyCommandsHandler = new Hono().post(
  '/setMyCommands',
  sValidator(
    'json',
    v.object({
      commands: v.pipe(
        v.array(BotCommandSchema),
        v.description(
          "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        ),
      ),
    }),
  ),
  sValidator(
    'form',
    v.object({
      commands: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(BotCommandSchema),
        ),
        v.description(
          "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
