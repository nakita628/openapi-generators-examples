import { Hono } from 'hono'
import { postXAmzTargetSageMakerListMonitoringAlertsHandler } from '../routes'

export const xAmzTargetSageMakerListMonitoringAlertsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListMonitoringAlerts',
  postXAmzTargetSageMakerListMonitoringAlertsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
