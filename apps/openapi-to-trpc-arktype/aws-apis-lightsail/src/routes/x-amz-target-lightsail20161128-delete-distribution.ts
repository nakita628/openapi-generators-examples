import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDistributionRequestSchema, DeleteDistributionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteDistributionRouter = t.router({
  postXAmzTargetLightsail20161128DeleteDistribution: t.procedure
    .input(DeleteDistributionRequestSchema)
    .output(DeleteDistributionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
