import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WeekSchema } from '../components'

const t = initTRPC.create()

export const calendarRouter = t.router({
  getCalendar: t.procedure
    .input(type({ year: 'number.integer' }))
    .output(type(WeekSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
