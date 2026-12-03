import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EndpointNameSchema,
  ListMonitoringSchedulesResponseSchema,
  MonitoringJobDefinitionNameSchema,
  MonitoringScheduleSortKeySchema,
  MonitoringTypeSchema,
  NameContainsSchema,
  ScheduleStatusSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListMonitoringSchedulesRouter = t.router({
  postXAmzTargetSageMakerListMonitoringSchedules: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'EndpointName?': type(EndpointNameSchema).and(
          type('unknown').describe('Name of a specific endpoint to fetch schedules for.'),
        ),
        'SortBy?': type(MonitoringScheduleSortKeySchema).and(
          type('unknown').describe(
            'Whether to sort results by <code>Status</code>, <code>CreationTime</code>, <code>ScheduledTime</code> field. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'Whether to sort the results in <code>Ascending</code> or <code>Descending</code> order. The default is <code>Descending</code>.',
          ),
        ),
        'NameContains?': type(NameContainsSchema).and(
          type('unknown').describe(
            'Filter for monitoring schedules whose name contains a specified string.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only monitoring schedules created before a specified time.',
          ),
        ),
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only monitoring schedules created after a specified time.',
          ),
        ),
        'LastModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only monitoring schedules modified before a specified time.',
          ),
        ),
        'LastModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only monitoring schedules modified after a specified time.',
          ),
        ),
        'StatusEquals?': type(ScheduleStatusSchema).and(
          type('unknown').describe(
            'A filter that returns only monitoring schedules modified before a specified time.',
          ),
        ),
        'MonitoringJobDefinitionName?': type(MonitoringJobDefinitionNameSchema).and(
          type('unknown').describe(
            'Gets a list of the monitoring schedules for the specified monitoring job definition.',
          ),
        ),
        'MonitoringTypeEquals?': type(MonitoringTypeSchema).and(
          type('unknown').describe(
            'A filter that returns only the monitoring schedules for the specified monitoring type.',
          ),
        ),
      }),
    )
    .output(ListMonitoringSchedulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
