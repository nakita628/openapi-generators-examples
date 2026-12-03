import { initTRPC, TRPCError } from '@trpc/server'
import { PutScalingPolicyInputSchema, PutScalingPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftPutScalingPolicyRouter = t.router({
  postXAmzTargetGameLiftPutScalingPolicy: t.procedure
    .input(PutScalingPolicyInputSchema)
    .output(PutScalingPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
