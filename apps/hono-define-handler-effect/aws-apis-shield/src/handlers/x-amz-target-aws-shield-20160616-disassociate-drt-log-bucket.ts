import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DisassociateDRTLogBucketHandler } from '../routes'

export const xAmzTargetAwsShield20160616DisassociateDrtLogBucketHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket',
  postXAmzTargetAWSShield20160616DisassociateDRTLogBucketHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
