import { t, type UnwrapSchema } from 'elysia'
import { CalendarSchema } from '../../components/schemas'

export const CalendarsModel = {
  getCalendarsQuery: t.Object({
    all: t.Optional(t.Boolean()),
    userId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getCalendarsResponse200: t.Array(CalendarSchema),
  putCalendarsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteCalendarsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type CalendarsModel = {
  [k in keyof typeof CalendarsModel]: UnwrapSchema<(typeof CalendarsModel)[k]>
}
