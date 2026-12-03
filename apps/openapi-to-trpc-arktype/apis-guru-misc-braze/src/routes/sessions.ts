import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  getSessionsDataSeries: t.procedure
    .input(
      type({
        'length?': 'string',
        'unit?': 'string',
        'ending_at?': 'string',
        'app_id?': 'string',
        'segment_id?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
