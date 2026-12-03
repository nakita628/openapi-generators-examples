import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTaskExecutionRequestSchema, UpdateTaskExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateTaskExecutionRouter = t.router({
  postXAmzTargetFmrsServiceUpdateTaskExecution: t.procedure
    .input(UpdateTaskExecutionRequestSchema)
    .output(UpdateTaskExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
