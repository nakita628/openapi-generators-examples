import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceUntagResourceRouter = t.router({
  postXAmzTargetStarlingDoveServiceUntagResource: t.procedure
    .input(UntagResourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
