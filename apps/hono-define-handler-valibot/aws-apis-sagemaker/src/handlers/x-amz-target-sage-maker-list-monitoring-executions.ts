import { Hono } from 'hono'
import { postXAmzTargetSageMakerListMonitoringExecutionsHandler } from '../routes'

export const xAmzTargetSageMakerListMonitoringExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListMonitoringExecutions',
  postXAmzTargetSageMakerListMonitoringExecutionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
