import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DescribeProtectionHandler } from '../routes'

export const xAmzTargetAwsShield20160616DescribeProtectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeProtection',
  postXAmzTargetAWSShield20160616DescribeProtectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
