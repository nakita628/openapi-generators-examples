import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  findEventsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  findEventByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findEventByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
