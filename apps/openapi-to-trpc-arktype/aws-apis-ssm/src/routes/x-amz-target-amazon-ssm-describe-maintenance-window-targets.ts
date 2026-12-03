import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeMaintenanceWindowTargetsResultSchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowTargets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        WindowId: type(MaintenanceWindowIdSchema).and(
          type('unknown').describe(
            'The ID of the maintenance window whose targets should be retrieved.',
          ),
        ),
        'Filters?': type(MaintenanceWindowFilterListSchema).and(
          type('unknown').describe(
            'Optional filters that can be used to narrow down the scope of the returned window targets. The supported filter keys are <code>Type</code>, <code>WindowTargetId</code>, and <code>OwnerInformation</code>.',
          ),
        ),
      }),
    )
    .output(DescribeMaintenanceWindowTargetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
