import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const webhooksHandler = new Hono().post(
  '/webhooks',
  describeRoute({
    description:
      "Create a webhook that triggers a collection with your custom payload.\n\nYou can specify the webhook name and the collection to trigger by using the following attributes of the `webhook` object on your JSON body:\n\n* `name`: the name of the webhook that you're creating.\n* `collection`: the ID of the collection that you want to trigger once this webhook is called.\n\nOnce created, the webhook URL can be retrieved by accessing the `webhookUrl` attribute of the `webhook` object on the response JSON payload.",
    operationId: 'createWebhook',
    responses: { '200': { description: '' } },
    summary: 'Create Webhook',
    tags: ['Webhooks'],
  }),
  validator(
    'query',
    z.object({
      workspace: z
        .string()
        .meta({ examples: ['{{workspace_id}}'] })
        .exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      webhook: z
        .object({
          collection: z
            .string()
            .meta({ examples: ['{{collection_id}}'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['{{webhook_name}}'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
