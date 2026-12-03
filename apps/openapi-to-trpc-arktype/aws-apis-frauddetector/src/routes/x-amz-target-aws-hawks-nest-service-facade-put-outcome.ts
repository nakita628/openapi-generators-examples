import { initTRPC, TRPCError } from '@trpc/server'
import { PutOutcomeRequestSchema, PutOutcomeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutOutcomeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutOutcome: t.procedure
    .input(PutOutcomeRequestSchema)
    .output(PutOutcomeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
