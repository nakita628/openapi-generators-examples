import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616CreateProtectionGroupHandler } from '../routes'

export const xAmzTargetAwsShield20160616CreateProtectionGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup',
  postXAmzTargetAWSShield20160616CreateProtectionGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
