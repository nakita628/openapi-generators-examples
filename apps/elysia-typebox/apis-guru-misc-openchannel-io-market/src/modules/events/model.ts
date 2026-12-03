import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = { getEventsByEventIdParams: t.Object({ eventId: t.String() }) } as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
