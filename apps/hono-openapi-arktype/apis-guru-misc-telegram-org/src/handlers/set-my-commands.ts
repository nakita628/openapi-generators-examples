import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(type({ ok: 'boolean', result: 'boolean' })) },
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
    type({
      commands: type(BotCommandSchema)
        .array()
        .describe(
          "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        ),
    }),
  ),
  validator(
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
