import { initTRPC, TRPCError } from '@trpc/server'
import { GetRepositoryPolicyRequestSchema, GetRepositoryPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicy: t.procedure
    .input(GetRepositoryPolicyRequestSchema)
    .output(GetRepositoryPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
