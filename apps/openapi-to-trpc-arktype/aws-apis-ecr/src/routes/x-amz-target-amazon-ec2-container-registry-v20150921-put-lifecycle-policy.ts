import { initTRPC, TRPCError } from '@trpc/server'
import { PutLifecyclePolicyRequestSchema, PutLifecyclePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicy: t.procedure
    .input(PutLifecyclePolicyRequestSchema)
    .output(PutLifecyclePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
