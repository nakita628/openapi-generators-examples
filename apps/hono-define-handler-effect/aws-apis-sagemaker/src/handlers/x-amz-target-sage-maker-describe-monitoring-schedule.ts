import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeMonitoringScheduleHandler } from '../routes'

export const xAmzTargetSageMakerDescribeMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeMonitoringSchedule',
  postXAmzTargetSageMakerDescribeMonitoringScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
