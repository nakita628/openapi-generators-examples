import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeMaintenanceWindowScheduleResultSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowResourceTypeSchema,
  PatchOrchestratorFilterListSchema,
  TargetsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowSchedule: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'WindowId?': type(MaintenanceWindowIdSchema).and(
          type('unknown').describe(
            'The ID of the maintenance window to retrieve information about.',
          ),
        ),
        'Targets?': type(TargetsSchema).and(
          type('unknown').describe(
            'The managed node ID or key-value pair to retrieve information about.',
          ),
        ),
        'ResourceType?': type(MaintenanceWindowResourceTypeSchema).and(
          type('unknown').describe(
            'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
          ),
        ),
        'Filters?': type(PatchOrchestratorFilterListSchema).and(
          type('unknown').describe(
            'Filters used to limit the range of results. For example, you can limit maintenance window executions to only those scheduled before or after a certain date and time.',
          ),
        ),
      }),
    )
    .output(DescribeMaintenanceWindowScheduleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
