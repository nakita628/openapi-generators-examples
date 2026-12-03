import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowExecutionTaskIdSchema,
  MaintenanceWindowFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        WindowExecutionId: type(MaintenanceWindowExecutionIdSchema).and(
          type('unknown').describe(
            'The ID of the maintenance window execution the task is part of.',
          ),
        ),
        TaskId: type(MaintenanceWindowExecutionTaskIdSchema).and(
          type('unknown').describe(
            'The ID of the specific task in the maintenance window task that should be retrieved.',
          ),
        ),
        'Filters?': type(MaintenanceWindowFilterListSchema).and(
          type('unknown').describe(
            'Optional filters used to scope down the returned task invocations. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
          ),
        ),
      }),
    )
    .output(DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
