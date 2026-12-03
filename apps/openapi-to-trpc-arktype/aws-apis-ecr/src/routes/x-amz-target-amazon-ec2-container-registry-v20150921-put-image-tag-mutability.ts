import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutImageTagMutabilityRequestSchema,
  PutImageTagMutabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutability: t.procedure
    .input(PutImageTagMutabilityRequestSchema)
    .output(PutImageTagMutabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
