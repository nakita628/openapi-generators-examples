import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616ListProtectionGroupsHandler } from '../routes'

export const xAmzTargetAwsShield20160616ListProtectionGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.ListProtectionGroups',
  postXAmzTargetAWSShield20160616ListProtectionGroupsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
