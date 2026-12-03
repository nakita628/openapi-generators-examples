import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                ok: v.optional(v.boolean(), true),
                result: v.optional(v.boolean(), true),
              }),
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
    v.object({
      commands: v.pipe(
        v.array(BotCommandSchema),
        v.description(
          "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        ),
      ),
    }),
  ),
  validator(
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
