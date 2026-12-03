import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetMinuteUsageResponseSchema } from '../components'

const t = initTRPC.create()

export const minuteUsageRouter = t.router({
  postMinuteUsage: t.procedure
    .input(
      type({
        month: type('number.integer >= 1 & number.integer <= 12').describe(
          'The month being requested, with a value of 1-12.',
        ),
        year: type('number.integer >= 2018 & number.integer <= 3000').describe(
          'The year being requested, in the format of YYYY.',
        ),
      }),
    )
    .output(GetMinuteUsageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
