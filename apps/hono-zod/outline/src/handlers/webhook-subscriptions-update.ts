import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhookSubscriptionsUpdateHandler = new Hono().post(
  '/webhookSubscriptions.update',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the webhook subscription.' }),
      name: z
        .string()
        .max(255)
        .meta({
          description: 'A descriptive name for the webhook subscription.',
          examples: ['Production webhook'],
        }),
      url: z
        .url()
        .max(1024)
        .meta({
          description:
            'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
          examples: ['https://example.com/webhooks/outline'],
        }),
      secret: z
        .string()
        .nullable()
        .meta({
          description: 'An optional secret used to sign webhook requests.',
          examples: ['ol_whs_1234567890abcdef'],
        })
        .exactOptional(),
      events: z
        .array(z.string())
        .meta({
          description:
            'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
          examples: [['documents.create', 'documents.update']],
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
