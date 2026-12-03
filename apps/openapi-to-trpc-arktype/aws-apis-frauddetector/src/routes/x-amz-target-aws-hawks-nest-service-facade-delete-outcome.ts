import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteOutcomeRequestSchema, DeleteOutcomeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteOutcomeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteOutcome: t.procedure
    .input(DeleteOutcomeRequestSchema)
    .output(DeleteOutcomeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
