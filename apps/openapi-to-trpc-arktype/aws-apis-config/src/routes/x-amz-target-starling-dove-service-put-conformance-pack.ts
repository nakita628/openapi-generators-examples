import { initTRPC, TRPCError } from '@trpc/server'
import { PutConformancePackRequestSchema, PutConformancePackResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutConformancePackRouter = t.router({
  postXAmzTargetStarlingDoveServicePutConformancePack: t.procedure
    .input(PutConformancePackRequestSchema)
    .output(PutConformancePackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
