import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTaskRequestSchema, UpdateTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateTaskRouter = t.router({
  postXAmzTargetFmrsServiceUpdateTask: t.procedure
    .input(UpdateTaskRequestSchema)
    .output(UpdateTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
