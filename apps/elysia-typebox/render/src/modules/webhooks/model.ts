import { t, type UnwrapSchema } from 'elysia'
import { WebhookEventWithCursorSchema, WebhookWithCursorSchema } from '../../components/schemas'

export const WebhooksModel = {
  listWebhooksQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
    ownerId: t.Optional(t.Array(t.String())),
  }),
  listWebhooksResponse200: t.Array(WebhookWithCursorSchema),
  createWebhookBody: t.Object({
    ownerId: t.String({
      description: 'The ID of the owner (team or personal user) whose resources should be returned',
    }),
    url: t.String(),
    name: t.String(),
    enabled: t.Boolean(),
    eventFilter: t.Array(t.Unknown(), {
      description:
        'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
    }),
  }),
  createWebhookResponse201: t.Object({
    id: t.Unknown(),
    url: t.String(),
    name: t.String(),
    secret: t.String(),
    enabled: t.Boolean(),
    eventFilter: t.Unknown(),
  }),
  retrieveWebhookParams: t.Object({
    webhookId: t.String({ pattern: '^whk-[0-9a-z]{20}$', example: 'whk-d04m9b1r0fns73ckp94f' }),
  }),
  retrieveWebhookResponse200: t.Unknown(),
  deleteWebhookParams: t.Object({
    webhookId: t.String({ pattern: '^whk-[0-9a-z]{20}$', example: 'whk-d04m9b1r0fns73ckp94f' }),
  }),
  updateWebhookParams: t.Object({
    webhookId: t.String({ pattern: '^whk-[0-9a-z]{20}$', example: 'whk-d04m9b1r0fns73ckp94f' }),
  }),
  updateWebhookBody: t.Object({
    name: t.Optional(t.String()),
    url: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
    eventFilter: t.Optional(t.Unknown()),
  }),
  updateWebhookResponse200: t.Unknown(),
  listWebhookEventsQuery: t.Object({
    sentBefore: t.Optional(t.Date()),
    sentAfter: t.Optional(t.Date()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
    cursor: t.Optional(t.String()),
  }),
  listWebhookEventsResponse200: t.Array(WebhookEventWithCursorSchema),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
