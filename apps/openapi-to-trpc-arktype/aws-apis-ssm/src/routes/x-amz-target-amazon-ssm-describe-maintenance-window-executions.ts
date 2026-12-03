import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeMaintenanceWindowExecutionsResultSchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        WindowId: type(MaintenanceWindowIdSchema).and(
          type('unknown').describe(
            'The ID of the maintenance window whose executions should be retrieved.',
          ),
        ),
        'Filters?': type(MaintenanceWindowFilterListSchema).and(
          type('unknown').describe(
            '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key. A string between 1 and 128 characters. Supported keys include <code>ExecutedBefore</code> and <code>ExecutedAfter</code>.</p> </li> <li> <p>Values. An array of strings, each between 1 and 256 characters. Supported values are date/time strings in a valid ISO 8601 date/time format, such as <code>2021-11-04T05:00:00Z</code>.</p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(DescribeMaintenanceWindowExecutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
