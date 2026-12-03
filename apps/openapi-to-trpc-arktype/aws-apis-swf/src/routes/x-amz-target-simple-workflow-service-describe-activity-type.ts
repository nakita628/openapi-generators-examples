import { initTRPC, TRPCError } from '@trpc/server'
import { ActivityTypeDetailSchema, DescribeActivityTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDescribeActivityTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDescribeActivityType: t.procedure
    .input(DescribeActivityTypeInputSchema)
    .output(ActivityTypeDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
