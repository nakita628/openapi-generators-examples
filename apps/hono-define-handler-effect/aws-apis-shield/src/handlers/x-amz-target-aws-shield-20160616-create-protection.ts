import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616CreateProtectionHandler } from '../routes'

export const xAmzTargetAwsShield20160616CreateProtectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.CreateProtection',
  postXAmzTargetAWSShield20160616CreateProtectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
