import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, UserSchema } from '../components'

export const getMeHandler = new Hono().post(
  '/getMe',
  describeRoute({
    description:
      "A simple method for testing your bot's auth token. Requires no parameters. Returns basic information about the bot in form of a [User](https://core.telegram.org/bots/api/#user) object.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#getme' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(v.object({ ok: v.optional(v.boolean(), true), result: UserSchema })),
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
