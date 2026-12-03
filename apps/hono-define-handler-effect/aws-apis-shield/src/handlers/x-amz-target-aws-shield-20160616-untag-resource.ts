import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616UntagResourceHandler } from '../routes'

export const xAmzTargetAwsShield20160616UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.UntagResource',
  postXAmzTargetAWSShield20160616UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
