import { t, type UnwrapSchema } from 'elysia'

export const GetEventsModel = {
  getGet_eventsQuery: t.Object({
    is_filtered: t.Optional(t.Boolean()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type GetEventsModel = {
  [k in keyof typeof GetEventsModel]: UnwrapSchema<(typeof GetEventsModel)[k]>
}
