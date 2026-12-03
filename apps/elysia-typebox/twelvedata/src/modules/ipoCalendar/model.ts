import { t, type UnwrapSchema } from 'elysia'
import { GetIpoCalendar200ResponseValueInnerSchema } from '../../components/schemas'

export const IpoCalendarModel = {
  GetIpoCalendarQuery: t.Object({
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
  }),
  GetIpoCalendarResponse200: t.Record(
    t.String(),
    t.Array(GetIpoCalendar200ResponseValueInnerSchema),
  ),
} as const

export type IpoCalendarModel = {
  [k in keyof typeof IpoCalendarModel]: UnwrapSchema<(typeof IpoCalendarModel)[k]>
}
