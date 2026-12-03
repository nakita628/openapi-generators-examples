import { Elysia, t } from 'elysia'
import {
  DeleteMonitoringScheduleRequestSchema,
  MonitoringScheduleNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletemonitoringscheduleModel } from './model'

export const xAmzTargetSagemakerDeletemonitoringschedule = new Elysia()
  .model({
    DeleteMonitoringScheduleRequest: DeleteMonitoringScheduleRequestSchema,
    MonitoringScheduleName: MonitoringScheduleNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteMonitoringSchedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletemonitoringscheduleModel.DeleteMonitoringScheduleHeaders,
    body: 'DeleteMonitoringScheduleRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Deletes a monitoring schedule. Also stops the schedule had not already been stopped. This does not delete the job execution history of the monitoring schedule. ',
      operationId: 'DeleteMonitoringSchedule',
    },
  })
