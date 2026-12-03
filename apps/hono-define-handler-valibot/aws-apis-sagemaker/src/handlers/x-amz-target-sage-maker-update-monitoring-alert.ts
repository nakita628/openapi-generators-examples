import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateMonitoringAlertHandler } from '../routes'

export const xAmzTargetSageMakerUpdateMonitoringAlertHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateMonitoringAlert',
  postXAmzTargetSageMakerUpdateMonitoringAlertHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
