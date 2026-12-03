import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceRouter = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResource: t.procedure
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
