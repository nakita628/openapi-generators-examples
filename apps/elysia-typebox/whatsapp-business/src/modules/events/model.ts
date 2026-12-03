import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  getMessageHistoryEventsParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Message-History-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getMessageHistoryEventsQuery: t.Object({
    status_filter: t.Optional(
      t.UnionEnum(['SENT', 'DELIVERED', 'READ', 'FAILED', 'DELETED'], {
        example: 'DELIVERED',
        description: 'Message delivery status',
        default: undefined,
      }),
    ),
    fields: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  getMessageHistoryEventsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
