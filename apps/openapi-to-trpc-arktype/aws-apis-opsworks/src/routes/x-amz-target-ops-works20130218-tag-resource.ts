import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218TagResourceRouter = t.router({
  postXAmzTargetOpsWorks20130218TagResource: t.procedure
    .input(TagResourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
