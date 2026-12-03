import { initTRPC, TRPCError } from '@trpc/server'
import { PutScalingPolicyRequestSchema, PutScalingPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleFrontendServicePutScalingPolicyRouter = t.router({
  postXAmzTargetAnyScaleFrontendServicePutScalingPolicy: t.procedure
    .input(PutScalingPolicyRequestSchema)
    .output(PutScalingPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
