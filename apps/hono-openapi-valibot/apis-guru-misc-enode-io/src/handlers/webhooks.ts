import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.partial(
        v.object({
          secret: v.pipe(
            v.string(),
            v.description(
              'A cryptographically secure secret, generated and provided by your client',
            ),
            v.metadata({ examples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'] }),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              'The HTTPS url to which Enode should POST the event payload when a watched property changes',
            ),
            v.metadata({ examples: ['https://brainpower.co/enode-webhooks/firehose'] }),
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
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: 'Successful',
        },
      },
      security: [{ ClientAccessToken: [] }],
      summary: 'Test Firehose Webhook',
      tags: ['Webhooks 🧪'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
