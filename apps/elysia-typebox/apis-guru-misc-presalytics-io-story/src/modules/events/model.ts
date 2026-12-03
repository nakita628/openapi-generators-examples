import { t, type UnwrapSchema } from 'elysia'
import { EventSchema } from '../../components/schemas'

export const EventsModel = {
  story_id_events_getParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_events_getResponse200: t.Array(EventSchema),
  story_id_events_postParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_events_postResponse200: t.Object({}),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
