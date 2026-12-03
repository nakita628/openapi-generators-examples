import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceTagResourceRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceTagResource: t.procedure
    .input(TagResourceInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
