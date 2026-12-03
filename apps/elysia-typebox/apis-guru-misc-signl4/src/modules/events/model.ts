import { t, type UnwrapSchema } from 'elysia'
import { EventParameterInfoSchema } from '../../components/schemas'

export const EventsModel = {
  postEventsPagedQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getEventsByEventIdOverviewParams: t.Object({ eventId: t.String() }),
  getEventsByEventIdParametersParams: t.Object({ eventId: t.String() }),
  getEventsByEventIdParametersResponse200: t.Array(EventParameterInfoSchema),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
