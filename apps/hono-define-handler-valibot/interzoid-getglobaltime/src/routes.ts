import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetglobaltimeHandler = defineHandler({
  query: v.object({ license: v.string(), locale: v.string() }),
  response: v.partial(
    v.object({
      ClockTime: v.string(),
      Code: v.string(),
      Credits: v.string(),
      CurrentDate: v.string(),
      CurrentTime: v.string(),
      Day: v.string(),
      Hour: v.string(),
      Locale: v.string(),
      Minute: v.string(),
      Month: v.string(),
      MonthNumber: v.string(),
      Second: v.string(),
      TimeStamp: v.string(),
      Weekday: v.string(),
      Year: v.string(),
      Zone: v.string(),
    }),
  ),
})
