import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeMaintenanceWindowsForTargetResultSchema,
  MaintenanceWindowResourceTypeSchema,
  TargetsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTarget: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Targets: type(TargetsSchema).and(
          type('unknown').describe(
            'The managed node ID or key-value pair to retrieve information about.',
          ),
        ),
        ResourceType: type(MaintenanceWindowResourceTypeSchema).and(
          type('unknown').describe(
            'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
          ),
        ),
      }),
    )
    .output(DescribeMaintenanceWindowsForTargetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
