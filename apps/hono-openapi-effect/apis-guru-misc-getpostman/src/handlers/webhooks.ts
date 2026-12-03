import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        workspace: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{{workspace_id}}'] }),
        ),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        webhook: Schema.optionalKey(
          Schema.Struct({
            collection: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['{{collection_id}}'] }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['{{webhook_name}}'] }),
            ),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
