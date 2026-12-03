import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListMonitoringAlertsResponseSchema, MonitoringScheduleNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListMonitoringAlertsRouter = t.router({
  postXAmzTargetSageMakerListMonitoringAlerts: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        MonitoringScheduleName: type(MonitoringScheduleNameSchema).and(
          type('unknown').describe('The name of a monitoring schedule.'),
        ),
      }),
    )
    .output(ListMonitoringAlertsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
