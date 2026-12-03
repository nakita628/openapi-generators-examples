import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeMaintenanceWindowTasksResultSchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowTasksRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowTasks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        WindowId: type(MaintenanceWindowIdSchema).and(
          type('unknown').describe(
            'The ID of the maintenance window whose tasks should be retrieved.',
          ),
        ),
        'Filters?': type(MaintenanceWindowFilterListSchema).and(
          type('unknown').describe(
            'Optional filters used to narrow down the scope of the returned tasks. The supported filter keys are <code>WindowTaskId</code>, <code>TaskArn</code>, <code>Priority</code>, and <code>TaskType</code>.',
          ),
        ),
      }),
    )
    .output(DescribeMaintenanceWindowTasksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
