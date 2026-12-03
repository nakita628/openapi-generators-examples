import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListMonitoringAlertHistoryResponseSchema,
  MonitoringAlertHistorySortKeySchema,
  MonitoringAlertNameSchema,
  MonitoringAlertStatusSchema,
  MonitoringScheduleNameSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListMonitoringAlertHistoryRouter = t.router({
  postXAmzTargetSageMakerListMonitoringAlertHistory: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'MonitoringScheduleName?': type(MonitoringScheduleNameSchema).and(
          type('unknown').describe('The name of a monitoring schedule.'),
        ),
        'MonitoringAlertName?': type(MonitoringAlertNameSchema).and(
          type('unknown').describe('The name of a monitoring alert.'),
        ),
        'SortBy?': type(MonitoringAlertHistorySortKeySchema).and(
          type('unknown').describe(
            'The field used to sort results. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sort order, whether <code>Ascending</code> or <code>Descending</code>, of the alert history. The default is <code>Descending</code>.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only alerts created on or before the specified time.',
          ),
        ),
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only alerts created on or after the specified time.',
          ),
        ),
        'StatusEquals?': type(MonitoringAlertStatusSchema).and(
          type('unknown').describe('A filter that retrieves only alerts with a specific status.'),
        ),
      }),
    )
    .output(ListMonitoringAlertHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
