import { t, type UnwrapSchema } from 'elysia'
import { EventRepresentationSchema } from '../../components/schemas'

export const EventsModel = {
  getByRealmEventsParams: t.Object({ realm: t.String() }),
  getByRealmEventsQuery: t.Object({
    client: t.Optional(t.String()),
    dateFrom: t.Optional(t.String()),
    dateTo: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ipAddress: t.Optional(t.String()),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(t.Array(t.String())),
    user: t.Optional(t.String()),
  }),
  getByRealmEventsResponse2XX: t.Array(EventRepresentationSchema),
  deleteByRealmEventsParams: t.Object({ realm: t.String() }),
  getByRealmEventsConfigParams: t.Object({ realm: t.String() }),
  putByRealmEventsConfigParams: t.Object({ realm: t.String() }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
