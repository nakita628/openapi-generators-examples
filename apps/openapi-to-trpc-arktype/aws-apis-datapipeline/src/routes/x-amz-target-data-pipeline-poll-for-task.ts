import { initTRPC, TRPCError } from '@trpc/server'
import { PollForTaskInputSchema, PollForTaskOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelinePollForTaskRouter = t.router({
  postXAmzTargetDataPipelinePollForTask: t.procedure
    .input(PollForTaskInputSchema)
    .output(PollForTaskOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
