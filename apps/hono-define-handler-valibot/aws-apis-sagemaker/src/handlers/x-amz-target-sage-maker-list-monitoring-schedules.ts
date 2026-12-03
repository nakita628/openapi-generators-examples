import { Hono } from 'hono'
import { postXAmzTargetSageMakerListMonitoringSchedulesHandler } from '../routes'

export const xAmzTargetSageMakerListMonitoringSchedulesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListMonitoringSchedules',
  postXAmzTargetSageMakerListMonitoringSchedulesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
