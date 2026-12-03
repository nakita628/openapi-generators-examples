import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616ListResourcesInProtectionGroupHandler } from '../routes'

export const xAmzTargetAwsShield20160616ListResourcesInProtectionGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup',
  postXAmzTargetAWSShield20160616ListResourcesInProtectionGroupHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
