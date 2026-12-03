import { initTRPC, TRPCError } from '@trpc/server'
import { APIStatsResponseSchema } from '../components'

const t = initTRPC.create()

export const statsJsonRouter = t.router({
  getStatsJson: t.procedure.output(APIStatsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
