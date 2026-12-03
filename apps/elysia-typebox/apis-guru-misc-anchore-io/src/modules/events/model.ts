import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  list_eventsQuery: t.Object({
    source_servicename: t.Optional(t.String()),
    source_hostid: t.Optional(t.String()),
    event_type: t.Optional(t.String({ pattern: '^[a-z0-9-_.*]+$' })),
    resource_type: t.Optional(t.String()),
    resource_id: t.Optional(t.String()),
    level: t.Optional(t.String()),
    since: t.Optional(t.String()),
    before: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
  }),
  list_eventsHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  delete_eventsQuery: t.Object({
    before: t.Optional(t.String()),
    since: t.Optional(t.String()),
    level: t.Optional(t.String()),
  }),
  delete_eventsHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  delete_eventsResponse200: t.Array(t.String()),
  get_eventParams: t.Object({ eventId: t.String() }),
  get_eventHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  delete_eventParams: t.Object({ eventId: t.String() }),
  delete_eventHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
