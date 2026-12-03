import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DisableProactiveEngagementHandler } from '../routes'

export const xAmzTargetAwsShield20160616DisableProactiveEngagementHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement',
  postXAmzTargetAWSShield20160616DisableProactiveEngagementHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
