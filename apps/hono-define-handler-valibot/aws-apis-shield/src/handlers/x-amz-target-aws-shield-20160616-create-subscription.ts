import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616CreateSubscriptionHandler } from '../routes'

export const xAmzTargetAwsShield20160616CreateSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.CreateSubscription',
  postXAmzTargetAWSShield20160616CreateSubscriptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
