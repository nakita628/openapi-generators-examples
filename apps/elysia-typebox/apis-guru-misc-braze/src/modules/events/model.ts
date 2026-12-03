import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  customEventsAnalyticsQuery: t.Object({
    event: t.Optional(t.String({ example: 'event_name' })),
    length: t.Optional(t.String({ example: '24' })),
    unit: t.Optional(t.String({ example: 'hour' })),
    ending_at: t.Optional(t.String({ example: '2014-12-10T23:59:59-05:00' })),
    app_id: t.Optional(t.String({ example: '{{app_identifier}}' })),
    segment_id: t.Optional(t.String({ example: '{{segment_identifier}}' })),
  }),
  customEventsListQuery: t.Object({ page: t.Optional(t.String({ example: '3' })) }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
