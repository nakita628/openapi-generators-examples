import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopMonitoringScheduleHandler } from '../routes'

export const xAmzTargetSageMakerStopMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopMonitoringSchedule',
  postXAmzTargetSageMakerStopMonitoringScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
