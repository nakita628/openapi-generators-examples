import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema } from '../components'

export const setChatDescriptionHandler = new Hono().post(
  '/setChatDescription',
  describeRoute({
    description:
      'Use this method to change the description of a group, a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#setchatdescription' },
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
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('New chat description, 0-255 characters')),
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
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('New chat description, 0-255 characters')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
