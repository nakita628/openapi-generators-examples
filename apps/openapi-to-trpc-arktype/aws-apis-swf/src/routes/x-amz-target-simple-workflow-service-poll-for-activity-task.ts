import { initTRPC, TRPCError } from '@trpc/server'
import { ActivityTaskSchema, PollForActivityTaskInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServicePollForActivityTaskRouter = t.router({
  postXAmzTargetSimpleWorkflowServicePollForActivityTask: t.procedure
    .input(PollForActivityTaskInputSchema)
    .output(ActivityTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
