import { initTRPC, TRPCError } from '@trpc/server'
import { RemoveTargetsRequestSchema, RemoveTargetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsRemoveTargetsRouter = t.router({
  postXAmzTargetAWSEventsRemoveTargets: t.procedure
    .input(RemoveTargetsRequestSchema)
    .output(RemoveTargetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
