import { t, type UnwrapSchema } from 'elysia'
import { EventRecordSchema } from '../../components/schemas'

export const EventsModel = {
  getEventsQuery: t.Object({
    company: t.Optional(t.String()),
    site: t.Optional(t.String()),
    deal: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['all', 'clicks', 'contacts'], { default: undefined })),
    nexttoken: t.Optional(t.String()),
    queryexecutionid: t.Optional(t.String()),
  }),
  getEventsResponse200: t.Array(EventRecordSchema),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
