import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        secret: z
          .string()
          .meta({
            description: 'A cryptographically secure secret, generated and provided by your client',
            examples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The HTTPS url to which Enode should POST the event payload when a watched property changes',
            examples: ['https://brainpower.co/enode-webhooks/firehose'],
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: 'Successful',
        },
      },
      security: [{ ClientAccessToken: [] }],
      summary: 'Test Firehose Webhook',
      tags: ['Webhooks 🧪'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
