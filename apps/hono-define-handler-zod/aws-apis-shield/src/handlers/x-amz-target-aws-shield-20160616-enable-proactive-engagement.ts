import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616EnableProactiveEngagementHandler } from '../routes'

export const xAmzTargetAwsShield20160616EnableProactiveEngagementHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement',
  postXAmzTargetAWSShield20160616EnableProactiveEngagementHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
