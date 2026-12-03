import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const webhooksHandler = new Hono()
  .put(
    '/webhooks/firehose',
    describeRoute({
      operationId: 'putWebhooksFirehose',
      responses: { '204': { content: {}, description: 'No Content' } },
      security: [{ ClientAccessToken: [] }],
      summary: 'Update Firehose Webhook',
      tags: ['Webhooks 🧪'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cryptographically secure secret, generated and provided by your client',
              jsonSchemaExamples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTTPS url to which Enode should POST the event payload when a watched property changes',
              jsonSchemaExamples: ['https://brainpower.co/enode-webhooks/firehose'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/firehose/test',
    describeRoute({
      description: 'Trigger a test payload to be sent to your configured Firehose Webhook url.',
      operationId: 'postWebhooksFirehoseTest',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Successful',
        },
      },
      security: [{ ClientAccessToken: [] }],
      summary: 'Test Firehose Webhook',
      tags: ['Webhooks 🧪'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
