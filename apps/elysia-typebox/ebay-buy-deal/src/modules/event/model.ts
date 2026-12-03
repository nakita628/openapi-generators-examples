import { t, type UnwrapSchema } from 'elysia'

export const EventModel = {
  getEventsQuery: t.Object({ limit: t.Optional(t.String()), offset: t.Optional(t.String()) }),
  getEventsHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
  getEventParams: t.Object({ event_id: t.String() }),
  getEventHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
} as const

export type EventModel = { [k in keyof typeof EventModel]: UnwrapSchema<(typeof EventModel)[k]> }
