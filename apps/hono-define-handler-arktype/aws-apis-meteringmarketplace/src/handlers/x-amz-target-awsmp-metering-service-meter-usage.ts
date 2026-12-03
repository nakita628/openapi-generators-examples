import { Hono } from 'hono'
import { postXAmzTargetAWSMPMeteringServiceMeterUsageHandler } from '../routes'

export const xAmzTargetAwsmpMeteringServiceMeterUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPMeteringService.MeterUsage',
  postXAmzTargetAWSMPMeteringServiceMeterUsageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
