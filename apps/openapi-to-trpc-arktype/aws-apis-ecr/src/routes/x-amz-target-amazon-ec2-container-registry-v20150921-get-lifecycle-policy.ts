import { initTRPC, TRPCError } from '@trpc/server'
import { GetLifecyclePolicyRequestSchema, GetLifecyclePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicy: t.procedure
    .input(GetLifecyclePolicyRequestSchema)
    .output(GetLifecyclePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
