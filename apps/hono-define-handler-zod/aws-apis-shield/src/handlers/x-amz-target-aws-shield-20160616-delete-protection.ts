import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DeleteProtectionHandler } from '../routes'

export const xAmzTargetAwsShield20160616DeleteProtectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DeleteProtection',
  postXAmzTargetAWSShield20160616DeleteProtectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
