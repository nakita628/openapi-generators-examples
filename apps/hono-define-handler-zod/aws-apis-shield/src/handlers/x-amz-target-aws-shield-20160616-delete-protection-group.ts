import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DeleteProtectionGroupHandler } from '../routes'

export const xAmzTargetAwsShield20160616DeleteProtectionGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup',
  postXAmzTargetAWSShield20160616DeleteProtectionGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
