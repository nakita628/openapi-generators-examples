import { Hono } from 'hono'
import { postXAmzTargetSageMakerListMonitoringAlertHistoryHandler } from '../routes'

export const xAmzTargetSageMakerListMonitoringAlertHistoryHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListMonitoringAlertHistory',
  postXAmzTargetSageMakerListMonitoringAlertHistoryHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
