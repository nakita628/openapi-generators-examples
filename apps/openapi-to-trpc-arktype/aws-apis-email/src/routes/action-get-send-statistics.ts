import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetSendStatisticsRouter = t.router({
  getActionGetSendStatistics: t.procedure
    .input(type({ Action: "'GetSendStatistics'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSendStatistics: t.procedure
    .input(type({ Action: "'GetSendStatistics'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
