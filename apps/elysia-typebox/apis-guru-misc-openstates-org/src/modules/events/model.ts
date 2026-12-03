import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  event_list_events_getQuery: t.Object({
    jurisdiction: t.Optional(
      t.String({ title: 'Jurisdiction', description: 'Filter by jurisdiction name or ID.' }),
    ),
    deleted: t.Optional(
      t.Boolean({
        title: 'Deleted',
        description: 'Return events marked as deleted?',
        default: false,
      }),
    ),
    before: t.Optional(
      t.String({
        title: 'Before',
        description: 'Limit results to those starting before a given datetime.',
      }),
    ),
    after: t.Optional(
      t.String({
        title: 'After',
        description: 'Limit results to those starting before a given datetime.',
      }),
    ),
    require_bills: t.Optional(
      t.Boolean({
        title: 'Require Bills',
        description: 'Limit results to events with associated bills.',
        default: false,
      }),
    ),
    include: t.Optional(
      t.Array(
        t.UnionEnum(['links', 'sources', 'media', 'documents', 'participants', 'agenda'], {
          title: 'EventInclude',
          description: 'An enumeration.',
          default: undefined,
        }),
        { description: 'Additional includes for the Event response.', default: [] },
      ),
    ),
    apikey: t.Optional(t.String({ title: 'Apikey' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Per Page', default: 20 })),
  }),
  event_list_events_getHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  event_detail_events__event_id__getParams: t.Object({ event_id: t.String({ title: 'Event Id' }) }),
  event_detail_events__event_id__getQuery: t.Object({
    include: t.Optional(
      t.Array(
        t.UnionEnum(['links', 'sources', 'media', 'documents', 'participants', 'agenda'], {
          title: 'EventInclude',
          description: 'An enumeration.',
          default: undefined,
        }),
        { description: 'Additional includes for the Event response.', default: [] },
      ),
    ),
    apikey: t.Optional(t.String({ title: 'Apikey' })),
  }),
  event_detail_events__event_id__getHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
