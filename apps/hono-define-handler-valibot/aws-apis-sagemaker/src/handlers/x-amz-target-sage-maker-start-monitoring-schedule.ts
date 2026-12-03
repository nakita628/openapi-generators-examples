import { Hono } from 'hono'
import { postXAmzTargetSageMakerStartMonitoringScheduleHandler } from '../routes'

export const xAmzTargetSageMakerStartMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartMonitoringSchedule',
  postXAmzTargetSageMakerStartMonitoringScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
