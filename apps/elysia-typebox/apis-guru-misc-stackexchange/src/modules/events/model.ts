import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  getEventsQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
    since: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
