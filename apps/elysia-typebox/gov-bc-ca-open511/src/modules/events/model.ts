import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  getEventsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
    status: t.Optional(t.UnionEnum(['ALL', 'ACTIVE', 'ARCHIVED'], { default: 'ALL' })),
    severity: t.Optional(t.String({ default: 'MAJOR' })),
    jurisdiction: t.Optional(t.String({ default: 'drivebc.ca' })),
    event_type: t.Optional(
      t.UnionEnum(
        ['CONSTRUCTION', 'SPECIAL_EVENT', 'INCIDENT', 'WEATHER_CONDITION', 'ROAD_CONDITION'],
        { default: 'INCIDENT' },
      ),
    ),
    created: t.Optional(t.String({ default: '>2015-09-01T12:00:00Z' })),
    updated: t.Optional(t.String({ default: '>2015-09-01T12:00:00Z' })),
    road_name: t.Optional(t.String({ default: 'Highway 99' })),
    area_id: t.Optional(t.String({ default: 'drivebc.ca/1' })),
    bbox: t.Optional(t.String({ default: '-130,48,-116,60' })),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
