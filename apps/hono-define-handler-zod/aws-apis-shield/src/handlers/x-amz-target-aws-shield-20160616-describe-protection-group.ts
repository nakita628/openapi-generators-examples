import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DescribeProtectionGroupHandler } from '../routes'

export const xAmzTargetAwsShield20160616DescribeProtectionGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup',
  postXAmzTargetAWSShield20160616DescribeProtectionGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
