import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202EnableEnhancedMonitoringHandler } from '../routes'

export const xAmzTargetKinesis20131202EnableEnhancedMonitoringHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring',
  postXAmzTargetKinesis20131202EnableEnhancedMonitoringHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
