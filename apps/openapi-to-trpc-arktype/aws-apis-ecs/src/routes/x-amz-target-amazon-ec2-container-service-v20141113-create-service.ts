import { initTRPC, TRPCError } from '@trpc/server'
import { CreateServiceRequestSchema, CreateServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113CreateServiceRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateService: t.procedure
    .input(CreateServiceRequestSchema)
    .output(CreateServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
