import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616GetSubscriptionStateHandler } from '../routes'

export const xAmzTargetAwsShield20160616GetSubscriptionStateHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.GetSubscriptionState',
  postXAmzTargetAWSShield20160616GetSubscriptionStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
