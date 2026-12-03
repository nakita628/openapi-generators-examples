import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BotCommandSchema, ErrorSchema } from '../components'

export const setMyCommandsHandler = new Hono().post(
  '/setMyCommands',
  describeRoute({
    description:
      "Use this method to change the list of the bot's commands. Returns *True* on success.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#setmycommands' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }),
            ),
          },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: '',
      },
    },
  }),
  validator(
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
  validator(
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
