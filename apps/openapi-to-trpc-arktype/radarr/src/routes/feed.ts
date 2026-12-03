import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CalendarReleaseTypeSchema } from '../components'

const t = initTRPC.create()

export const feedRouter = t.router({
  getFeedV3CalendarRadarrIcs: t.procedure
    .input(
      type({
        'pastDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'futureDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tags?': 'string',
        'unmonitored?': 'boolean',
        'releaseTypes?': type(CalendarReleaseTypeSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
