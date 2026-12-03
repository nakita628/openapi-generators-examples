import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    toStandardSchemaV1(
      Type.Object({ workspace: Type.Optional(Type.String({ examples: ['{{workspace_id}}'] })) }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        webhook: Type.Optional(
          Type.Object({
            collection: Type.Optional(Type.String({ examples: ['{{collection_id}}'] })),
            name: Type.Optional(Type.String({ examples: ['{{webhook_name}}'] })),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
