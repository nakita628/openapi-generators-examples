import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ChatSchema, ErrorSchema } from '../components'

export const getChatHandler = new Hono().post(
  '/getChat',
  describeRoute({
    description:
      'Use this method to get up to date information about the chat (current name of the user for one-on-one conversations, current username of a user, group or channel, etc.). Returns a [Chat](https://core.telegram.org/bots/api/#chat) object on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#getchat' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(v.object({ ok: v.optional(v.boolean(), true), result: ChatSchema })),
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
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        ),
      ),
    }),
  ),
  validator(
    'form',
    v.object({
      chat_id: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.string(),
        ]),
        v.description(
          'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
