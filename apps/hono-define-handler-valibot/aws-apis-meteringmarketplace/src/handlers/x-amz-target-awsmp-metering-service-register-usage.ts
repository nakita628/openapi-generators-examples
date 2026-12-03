import { Hono } from 'hono'
import { postXAmzTargetAWSMPMeteringServiceRegisterUsageHandler } from '../routes'

export const xAmzTargetAwsmpMeteringServiceRegisterUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPMeteringService.RegisterUsage',
  postXAmzTargetAWSMPMeteringServiceRegisterUsageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
