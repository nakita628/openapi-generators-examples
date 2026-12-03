import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getglobaltimeRouter = t.router({
  getGetglobaltime: t.procedure
    .input(type({ license: 'string', locale: 'string' }))
    .output(
      type({
        'ClockTime?': 'string',
        'Code?': 'string',
        'Credits?': 'string',
        'CurrentDate?': 'string',
        'CurrentTime?': 'string',
        'Day?': 'string',
        'Hour?': 'string',
        'Locale?': 'string',
        'Minute?': 'string',
        'Month?': 'string',
        'MonthNumber?': 'string',
        'Second?': 'string',
        'TimeStamp?': 'string',
        'Weekday?': 'string',
        'Year?': 'string',
        'Zone?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
