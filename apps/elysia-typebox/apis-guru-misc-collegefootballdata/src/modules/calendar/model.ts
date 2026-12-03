import { t, type UnwrapSchema } from 'elysia'
import { WeekSchema } from '../../components/schemas'

export const CalendarModel = {
  getCalendarQuery: t.Object({ year: t.Integer({ maximum: 9007199254740991 }) }),
  getCalendarResponse200: t.Array(WeekSchema),
} as const

export type CalendarModel = {
  [k in keyof typeof CalendarModel]: UnwrapSchema<(typeof CalendarModel)[k]>
}
