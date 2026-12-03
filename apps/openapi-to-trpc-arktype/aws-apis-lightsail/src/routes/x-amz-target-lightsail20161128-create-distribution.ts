import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDistributionRequestSchema, CreateDistributionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateDistributionRouter = t.router({
  postXAmzTargetLightsail20161128CreateDistribution: t.procedure
    .input(CreateDistributionRequestSchema)
    .output(CreateDistributionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
