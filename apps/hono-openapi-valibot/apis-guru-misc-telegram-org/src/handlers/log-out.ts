import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema } from '../components'

export const logOutHandler = new Hono().post(
  '/logOut',
  describeRoute({
    description:
      'Use this method to log out from the cloud Bot API server before launching the bot locally. You **must** log out the bot before running it locally, otherwise there is no guarantee that the bot will receive updates. After a successful call, you can immediately log in on a local server, but will not be able to log in back to the cloud Bot API server for 10 minutes. Returns *True* on success. Requires no parameters.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#logout' },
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
