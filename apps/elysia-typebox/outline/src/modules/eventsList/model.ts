import { t, type UnwrapSchema } from 'elysia'
import { EventSchema, PaginationSchema, SortingSchema } from '../../components/schemas'

export const EventsListModel = {
  eventsListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      name: t.Optional(
        t.String({
          description:
            'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
        }),
      ),
      actorId: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Filter to events performed by the selected user',
        }),
      ),
      documentId: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Filter to events performed in the selected document',
        }),
      ),
      collectionId: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Filter to events performed in the selected collection',
        }),
      ),
      auditLog: t.Optional(
        t.Boolean({
          description:
            'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
        }),
      ),
    }),
  ]),
  eventsListResponse200: t.Object({
    data: t.Optional(t.Array(EventSchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  eventsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type EventsListModel = {
  [k in keyof typeof EventsListModel]: UnwrapSchema<(typeof EventsListModel)[k]>
}
