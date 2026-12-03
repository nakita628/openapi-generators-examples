import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DescribeSubscriptionHandler } from '../routes'

export const xAmzTargetAwsShield20160616DescribeSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeSubscription',
  postXAmzTargetAWSShield20160616DescribeSubscriptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
