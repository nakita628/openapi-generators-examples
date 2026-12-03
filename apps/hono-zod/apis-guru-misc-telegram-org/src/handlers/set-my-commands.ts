import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BotCommandSchema } from '../components'

export const setMyCommandsHandler = new Hono().post(
  '/setMyCommands',
  sValidator(
    'json',
    z.object({
      commands: z
        .array(BotCommandSchema)
        .meta({
          description:
            "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        }),
    }),
  ),
  sValidator(
    'form',
    z.object({
      commands: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BotCommandSchema),
        )
        .meta({
          description:
            "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
