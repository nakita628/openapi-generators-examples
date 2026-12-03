import { initTRPC, TRPCError } from '@trpc/server'
import { SetRepositoryPolicyRequestSchema, SetRepositoryPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicy: t.procedure
    .input(SetRepositoryPolicyRequestSchema)
    .output(SetRepositoryPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
