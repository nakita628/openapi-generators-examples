import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DeleteSubscriptionHandler } from '../routes'

export const xAmzTargetAwsShield20160616DeleteSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DeleteSubscription',
  postXAmzTargetAWSShield20160616DeleteSubscriptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
