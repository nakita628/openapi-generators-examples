import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const webhooksHandler = new Hono().get(
  '/webhooks/default/secret',
  describeRoute({
    description:
      'Get the signing secret for the default webhook endpoint. This is used to verify that webhook requests are coming from Replicate.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/webhooks/default/secret\n```\n\nThe response will be a JSON object with a `key` property:\n\n```json\n{\n  "key": "..."\n}\n```\n',
    operationId: 'webhooks.default.secret.get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  key: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The signing secret.' }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Success',
      },
    },
    summary: 'Get the signing secret for the default webhook',
  }),
  (c) => { throw new Error('Not implemented') },
)
