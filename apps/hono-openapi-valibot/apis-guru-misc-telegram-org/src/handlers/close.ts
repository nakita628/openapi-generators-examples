import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema } from '../components'

export const closeHandler = new Hono().post(
  '/close',
  describeRoute({
    description:
      "Use this method to close the bot instance before moving it from one local server to another. You need to delete the webhook before calling this method to ensure that the bot isn't launched again after server restart. The method will return error 429 in the first 10 minutes after the bot is launched. Returns *True* on success. Requires no parameters.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#close' },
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
  (c) => { throw new Error('Not implemented') },
)
