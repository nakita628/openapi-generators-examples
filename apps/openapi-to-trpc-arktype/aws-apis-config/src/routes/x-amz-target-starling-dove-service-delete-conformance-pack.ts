import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteConformancePackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteConformancePackRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteConformancePack: t.procedure
    .input(DeleteConformancePackRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
