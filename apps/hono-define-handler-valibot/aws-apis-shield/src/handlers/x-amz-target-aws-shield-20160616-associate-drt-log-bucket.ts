import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616AssociateDRTLogBucketHandler } from '../routes'

export const xAmzTargetAwsShield20160616AssociateDrtLogBucketHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket',
  postXAmzTargetAWSShield20160616AssociateDRTLogBucketHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
