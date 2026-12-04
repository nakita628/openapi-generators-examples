import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const feedRouter = t.router({
  getFeedV1CalendarReadarrIcs: t.procedure
    .input(
      type({
        'pastDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'futureDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tagList?': 'string',
        'unmonitored?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
