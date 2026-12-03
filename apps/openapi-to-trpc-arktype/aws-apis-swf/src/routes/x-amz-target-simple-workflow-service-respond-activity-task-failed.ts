import { initTRPC, TRPCError } from '@trpc/server'
import { RespondActivityTaskFailedInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailed: t.procedure
    .input(RespondActivityTaskFailedInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
