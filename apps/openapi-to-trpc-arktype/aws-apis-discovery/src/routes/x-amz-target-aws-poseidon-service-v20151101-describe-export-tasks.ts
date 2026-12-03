import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeExportTasksRequestSchema, DescribeExportTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasks: t.procedure
    .input(DescribeExportTasksRequestSchema)
    .output(DescribeExportTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
