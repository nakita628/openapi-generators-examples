import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsHandler } from '../routes'

export const xAmzTargetAwsShield20160616AssociateProactiveEngagementDetailsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails',
    postXAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
