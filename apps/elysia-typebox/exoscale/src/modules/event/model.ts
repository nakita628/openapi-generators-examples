import { t, type UnwrapSchema } from 'elysia'
import { EventSchema } from '../../components/schemas'

export const EventModel = {
  listEventsQuery: t.Object({ from: t.Optional(t.Date()), to: t.Optional(t.Date()) }),
  listEventsResponse200: t.Array(EventSchema),
} as const

export type EventModel = { [k in keyof typeof EventModel]: UnwrapSchema<(typeof EventModel)[k]> }
