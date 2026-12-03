import { Elysia, t } from 'elysia'
import {
  MonitoringScheduleNameSchema,
  ResourceNotFoundSchema,
  StartMonitoringScheduleRequestSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStartmonitoringscheduleModel } from './model'

export const xAmzTargetSagemakerStartmonitoringschedule = new Elysia()
  .model({
    MonitoringScheduleName: MonitoringScheduleNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StartMonitoringScheduleRequest: StartMonitoringScheduleRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StartMonitoringSchedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStartmonitoringscheduleModel.StartMonitoringScheduleHeaders,
    body: 'StartMonitoringScheduleRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Starts a previously stopped monitoring schedule.</p> <note> <p>By default, when you successfully create a new schedule, the status of a monitoring schedule is <code>scheduled</code>.</p> </note>',
      operationId: 'StartMonitoringSchedule',
    },
  })
