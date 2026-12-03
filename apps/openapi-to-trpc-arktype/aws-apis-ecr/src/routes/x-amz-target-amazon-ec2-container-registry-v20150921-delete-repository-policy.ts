import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRepositoryPolicyRequestSchema,
  DeleteRepositoryPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicy: t.procedure
    .input(DeleteRepositoryPolicyRequestSchema)
    .output(DeleteRepositoryPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
