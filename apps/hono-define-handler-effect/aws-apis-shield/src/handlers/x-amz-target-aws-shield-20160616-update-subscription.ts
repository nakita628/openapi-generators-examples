import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616UpdateSubscriptionHandler } from '../routes'

export const xAmzTargetAwsShield20160616UpdateSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.UpdateSubscription',
  postXAmzTargetAWSShield20160616UpdateSubscriptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
