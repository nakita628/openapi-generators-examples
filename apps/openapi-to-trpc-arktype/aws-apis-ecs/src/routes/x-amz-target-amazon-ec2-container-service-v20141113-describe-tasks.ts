import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTasksRequestSchema, DescribeTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTasksRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTasks: t.procedure
    .input(DescribeTasksRequestSchema)
    .output(DescribeTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
