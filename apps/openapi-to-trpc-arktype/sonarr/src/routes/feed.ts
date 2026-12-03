import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const feedRouter = t.router({
  getFeedV3CalendarSonarrIcs: t.procedure
    .input(
      type({
        'pastDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'futureDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tags?': 'string',
        'unmonitored?': 'boolean',
        'premieresOnly?': 'boolean',
        'asAllDay?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
