import { t, type UnwrapSchema } from 'elysia'
import { SandboxEventSchema, WebhookDetailSchema } from '../../components/schemas'

export const EventsModel = {
  getEventsSandboxesBySandboxIDParams: t.Object({ sandboxID: t.String() }),
  getEventsSandboxesBySandboxIDQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
    orderAsc: t.Optional(t.Boolean({ default: false })),
    types: t.Optional(t.Array(t.String())),
  }),
  getEventsSandboxesBySandboxIDResponse200: t.Array(SandboxEventSchema),
  getEventsSandboxesQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
    orderAsc: t.Optional(t.Boolean({ default: false })),
    types: t.Optional(t.Array(t.String())),
  }),
  getEventsSandboxesResponse200: t.Array(SandboxEventSchema),
  getEventsWebhooksResponse200: t.Array(WebhookDetailSchema),
  getEventsWebhooksByWebhookIDParams: t.Object({ webhookID: t.String({ format: 'uuid' }) }),
  deleteEventsWebhooksByWebhookIDParams: t.Object({ webhookID: t.String({ format: 'uuid' }) }),
  patchEventsWebhooksByWebhookIDParams: t.Object({ webhookID: t.String({ format: 'uuid' }) }),
  getEventsWebhooksByWebhookIDDeliveriesParams: t.Object({
    webhookID: t.String({ format: 'uuid' }),
  }),
  getEventsWebhooksByWebhookIDDeliveriesQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    orderAsc: t.Optional(t.Boolean({ default: false })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    deliveryStatus: t.Optional(t.Array(t.UnionEnum(['success', 'failed'], { default: undefined }))),
    eventType: t.Optional(t.Array(t.String())),
  }),
  getEventsWebhooksByWebhookIDStatsParams: t.Object({ webhookID: t.String({ format: 'uuid' }) }),
  getEventsWebhooksByWebhookIDStatsQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
