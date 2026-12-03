import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, WebhookInfoSchema } from '../components'

export const getWebhookInfoHandler = new Hono().post(
  '/getWebhookInfo',
  describeRoute({
    description:
      'Use this method to get current webhook status. Requires no parameters. On success, returns a [WebhookInfo](https://core.telegram.org/bots/api/#webhookinfo) object. If the bot is using [getUpdates](https://core.telegram.org/bots/api/#getupdates), will return an object with the *url* field empty.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#getwebhookinfo' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.object({ ok: v.optional(v.boolean(), true), result: WebhookInfoSchema }),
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
