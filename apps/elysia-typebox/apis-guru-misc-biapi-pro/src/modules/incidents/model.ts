import { t, type UnwrapSchema } from 'elysia'

export const IncidentsModel = {
  getIncidentsQuery: t.Object({
    state: t.Optional(t.String()),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    weboob_id: t.Optional(t.String()),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type IncidentsModel = {
  [k in keyof typeof IncidentsModel]: UnwrapSchema<(typeof IncidentsModel)[k]>
}
