import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeMaintenanceWindowsResultSchema,
  MaintenanceWindowFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindows: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(MaintenanceWindowFilterListSchema).and(
          type('unknown').describe(
            'Optional filters used to narrow down the scope of the returned maintenance windows. Supported filter keys are <code>Name</code> and <code>Enabled</code>. For example, <code>Name=MyMaintenanceWindow</code> and <code>Enabled=True</code>.',
          ),
        ),
      }),
    )
    .output(DescribeMaintenanceWindowsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
