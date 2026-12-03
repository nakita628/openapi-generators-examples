import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteMonitoringScheduleHandler } from '../routes'

export const xAmzTargetSageMakerDeleteMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteMonitoringSchedule',
  postXAmzTargetSageMakerDeleteMonitoringScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
