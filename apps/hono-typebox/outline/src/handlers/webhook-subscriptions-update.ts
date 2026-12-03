import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const webhookSubscriptionsUpdateHandler = new Hono().post(
  '/webhookSubscriptions.update',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        format: 'uuid',
        description: 'Unique identifier for the webhook subscription.',
      }),
      name: Type.String({
        maxLength: 255,
        description: 'A descriptive name for the webhook subscription.',
        examples: ['Production webhook'],
      }),
      url: Type.String({
        format: 'uri',
        maxLength: 1024,
        description:
          'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
        examples: ['https://example.com/webhooks/outline'],
      }),
      secret: Type.Optional(
        Type.Union([
          Type.String({
            description: 'An optional secret used to sign webhook requests.',
            examples: ['ol_whs_1234567890abcdef'],
          }),
          Type.Null(),
        ]),
      ),
      events: Type.Array(Type.String(), {
        description:
          'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
        examples: [['documents.create', 'documents.update']],
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
