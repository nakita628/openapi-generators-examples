import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DescribeDRTAccessHandler } from '../routes'

export const xAmzTargetAwsShield20160616DescribeDrtAccessHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess',
  postXAmzTargetAWSShield20160616DescribeDRTAccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
