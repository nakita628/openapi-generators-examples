import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { BotCommandSchema, ErrorSchema } from '../components'

export const getMyCommandsHandler = new Hono().post(
  '/getMyCommands',
  describeRoute({
    description:
      "Use this method to get the current list of the bot's commands. Requires no parameters. Returns Array of [BotCommand](https://core.telegram.org/bots/api/#botcommand) on success.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#getmycommands' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.object({ ok: v.optional(v.boolean(), true), result: v.array(BotCommandSchema) }),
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
  (c) => { throw new Error('Not implemented') },
)
