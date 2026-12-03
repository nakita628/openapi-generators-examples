import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616UpdateProtectionGroupHandler } from '../routes'

export const xAmzTargetAwsShield20160616UpdateProtectionGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup',
  postXAmzTargetAWSShield20160616UpdateProtectionGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
