import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetglobaltimeHandler = defineHandler({
  query: z.object({ license: z.string(), locale: z.string() }),
  response: z.object({
    ClockTime: z.string().exactOptional(),
    Code: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
    CurrentDate: z.string().exactOptional(),
    CurrentTime: z.string().exactOptional(),
    Day: z.string().exactOptional(),
    Hour: z.string().exactOptional(),
    Locale: z.string().exactOptional(),
    Minute: z.string().exactOptional(),
    Month: z.string().exactOptional(),
    MonthNumber: z.string().exactOptional(),
    Second: z.string().exactOptional(),
    TimeStamp: z.string().exactOptional(),
    Weekday: z.string().exactOptional(),
    Year: z.string().exactOptional(),
    Zone: z.string().exactOptional(),
  }),
})
