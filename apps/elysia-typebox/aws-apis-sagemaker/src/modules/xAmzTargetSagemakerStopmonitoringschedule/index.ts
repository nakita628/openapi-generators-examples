import { Elysia, t } from 'elysia'
import {
  MonitoringScheduleNameSchema,
  ResourceNotFoundSchema,
  StopMonitoringScheduleRequestSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStopmonitoringscheduleModel } from './model'

export const xAmzTargetSagemakerStopmonitoringschedule = new Elysia()
  .model({
    MonitoringScheduleName: MonitoringScheduleNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StopMonitoringScheduleRequest: StopMonitoringScheduleRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopMonitoringSchedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStopmonitoringscheduleModel.StopMonitoringScheduleHeaders,
    body: 'StopMonitoringScheduleRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Stops a previously started monitoring schedule.',
      operationId: 'StopMonitoringSchedule',
    },
  })
