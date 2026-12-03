import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webhookSubscriptionsCreateHandler = new Hono().post(
  '/webhookSubscriptions.create',
  sValidator(
    'json',
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('A descriptive name for the webhook subscription.'),
        v.metadata({ examples: ['Production webhook'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url(), v.maxCodePoints(1024)),
        v.description(
          'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
        ),
        v.metadata({ examples: ['https://example.com/webhooks/outline'] }),
      ),
      secret: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('An optional secret used to sign webhook requests.'),
          v.metadata({ examples: ['ol_whs_1234567890abcdef'] }),
        ),
      ),
      events: v.pipe(
        v.array(v.string()),
        v.description(
          'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
        ),
        v.metadata({ examples: [['documents.create', 'documents.update']] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
