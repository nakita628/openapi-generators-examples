import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateMonitoringScheduleHandler } from '../routes'

export const xAmzTargetSageMakerCreateMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateMonitoringSchedule',
  postXAmzTargetSageMakerCreateMonitoringScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
