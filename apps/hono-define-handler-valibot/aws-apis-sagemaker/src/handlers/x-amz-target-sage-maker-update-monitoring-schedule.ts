import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateMonitoringScheduleHandler } from '../routes'

export const xAmzTargetSageMakerUpdateMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateMonitoringSchedule',
  postXAmzTargetSageMakerUpdateMonitoringScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
