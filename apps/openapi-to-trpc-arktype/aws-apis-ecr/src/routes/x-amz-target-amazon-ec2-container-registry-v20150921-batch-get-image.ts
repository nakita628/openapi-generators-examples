import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetImageRequestSchema, BatchGetImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImageRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImage: t.procedure
    .input(BatchGetImageRequestSchema)
    .output(BatchGetImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
