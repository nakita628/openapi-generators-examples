import { initTRPC, TRPCError } from '@trpc/server'
import { BalloonStatsResponseSchema } from '../components'

const t = initTRPC.create()

export const vmBalloonStatsRouter = t.router({
  getVmBalloonStats: t.procedure.output(BalloonStatsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
