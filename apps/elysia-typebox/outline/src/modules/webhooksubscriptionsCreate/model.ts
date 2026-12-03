import { t, type UnwrapSchema } from 'elysia'
import { WebhookSubscriptionSchema } from '../../components/schemas'

export const WebhooksubscriptionsCreateModel = {
  webhookSubscriptionsCreateBody: t.Object({
    name: t.String({
      maxLength: 255,
      example: 'Production webhook',
      description: 'A descriptive name for the webhook subscription.',
    }),
    url: t.String({
      format: 'uri',
      maxLength: 1024,
      example: 'https://example.com/webhooks/outline',
      description:
        'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
    }),
    secret: t.Optional(
      t.Union([
        t.String({
          example: 'ol_whs_1234567890abcdef',
          description: 'An optional secret used to sign webhook requests.',
        }),
        t.Null(),
      ]),
    ),
    events: t.Array(t.String(), {
      example: ['documents.create', 'documents.update'],
      description:
        'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
    }),
  }),
  webhookSubscriptionsCreateResponse200: t.Object({ data: t.Optional(WebhookSubscriptionSchema) }),
  webhookSubscriptionsCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type WebhooksubscriptionsCreateModel = {
  [k in keyof typeof WebhooksubscriptionsCreateModel]: UnwrapSchema<
    (typeof WebhooksubscriptionsCreateModel)[k]
  >
}
