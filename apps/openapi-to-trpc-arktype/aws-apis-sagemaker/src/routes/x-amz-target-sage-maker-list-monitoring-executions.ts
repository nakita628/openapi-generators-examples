import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EndpointNameSchema,
  ExecutionStatusSchema,
  ListMonitoringExecutionsResponseSchema,
  MonitoringExecutionSortKeySchema,
  MonitoringJobDefinitionNameSchema,
  MonitoringScheduleNameSchema,
  MonitoringTypeSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListMonitoringExecutionsRouter = t.router({
  postXAmzTargetSageMakerListMonitoringExecutions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'MonitoringScheduleName?': type(MonitoringScheduleNameSchema).and(
          type('unknown').describe('Name of a specific schedule to fetch jobs for.'),
        ),
        'EndpointName?': type(EndpointNameSchema).and(
          type('unknown').describe('Name of a specific endpoint to fetch jobs for.'),
        ),
        'SortBy?': type(MonitoringExecutionSortKeySchema).and(
          type('unknown').describe(
            'Whether to sort results by <code>Status</code>, <code>CreationTime</code>, <code>ScheduledTime</code> field. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'Whether to sort the results in <code>Ascending</code> or <code>Descending</code> order. The default is <code>Descending</code>.',
          ),
        ),
        'ScheduledTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe('Filter for jobs scheduled before a specified time.'),
        ),
        'ScheduledTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe('Filter for jobs scheduled after a specified time.'),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only jobs created before a specified time.',
          ),
        ),
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only jobs created after a specified time.',
          ),
        ),
        'LastModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only jobs modified after a specified time.',
          ),
        ),
        'LastModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only jobs modified before a specified time.',
          ),
        ),
        'StatusEquals?': type(ExecutionStatusSchema).and(
          type('unknown').describe('A filter that retrieves only jobs with a specific status.'),
        ),
        'MonitoringJobDefinitionName?': type(MonitoringJobDefinitionNameSchema).and(
          type('unknown').describe(
            'Gets a list of the monitoring job runs of the specified monitoring job definitions.',
          ),
        ),
        'MonitoringTypeEquals?': type(MonitoringTypeSchema).and(
          type('unknown').describe(
            'A filter that returns only the monitoring job runs of the specified monitoring type.',
          ),
        ),
      }),
    )
    .output(ListMonitoringExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
