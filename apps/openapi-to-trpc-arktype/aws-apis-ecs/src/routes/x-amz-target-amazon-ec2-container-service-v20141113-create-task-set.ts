import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTaskSetRequestSchema, CreateTaskSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113CreateTaskSetRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateTaskSet: t.procedure
    .input(CreateTaskSetRequestSchema)
    .output(CreateTaskSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
