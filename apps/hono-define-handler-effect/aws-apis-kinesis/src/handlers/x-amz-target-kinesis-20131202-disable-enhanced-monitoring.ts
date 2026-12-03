import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202DisableEnhancedMonitoringHandler } from '../routes'

export const xAmzTargetKinesis20131202DisableEnhancedMonitoringHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring',
  postXAmzTargetKinesis20131202DisableEnhancedMonitoringHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
