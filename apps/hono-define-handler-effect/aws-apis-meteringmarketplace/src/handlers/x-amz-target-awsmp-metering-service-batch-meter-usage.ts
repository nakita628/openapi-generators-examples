import { Hono } from 'hono'
import { postXAmzTargetAWSMPMeteringServiceBatchMeterUsageHandler } from '../routes'

export const xAmzTargetAwsmpMeteringServiceBatchMeterUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage',
  postXAmzTargetAWSMPMeteringServiceBatchMeterUsageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
