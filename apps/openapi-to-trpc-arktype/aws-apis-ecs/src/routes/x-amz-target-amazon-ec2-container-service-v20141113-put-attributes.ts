import { initTRPC, TRPCError } from '@trpc/server'
import { PutAttributesRequestSchema, PutAttributesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113PutAttributesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113PutAttributes: t.procedure
    .input(PutAttributesRequestSchema)
    .output(PutAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
