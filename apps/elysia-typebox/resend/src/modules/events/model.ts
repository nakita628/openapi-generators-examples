import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  eventsListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  eventsGetParams: t.Object({ identifier: t.String() }),
  eventsRemoveParams: t.Object({ identifier: t.String() }),
  eventsUpdateParams: t.Object({ identifier: t.String() }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
