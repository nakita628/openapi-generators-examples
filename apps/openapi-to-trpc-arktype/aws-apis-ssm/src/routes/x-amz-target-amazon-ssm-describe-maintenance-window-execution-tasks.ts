import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeMaintenanceWindowExecutionTasksResultSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        WindowExecutionId: type(MaintenanceWindowExecutionIdSchema).and(
          type('unknown').describe(
            'The ID of the maintenance window execution whose task executions should be retrieved.',
          ),
        ),
        'Filters?': type(MaintenanceWindowFilterListSchema).and(
          type('unknown').describe(
            'Optional filters used to scope down the returned tasks. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
          ),
        ),
      }),
    )
    .output(DescribeMaintenanceWindowExecutionTasksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
