import { initTRPC, TRPCError } from '@trpc/server'
import { GetDistributionsRequestSchema, GetDistributionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDistributionsRouter = t.router({
  postXAmzTargetLightsail20161128GetDistributions: t.procedure
    .input(GetDistributionsRequestSchema)
    .output(GetDistributionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
