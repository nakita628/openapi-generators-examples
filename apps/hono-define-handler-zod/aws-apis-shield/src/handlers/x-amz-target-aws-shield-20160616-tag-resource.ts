import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616TagResourceHandler } from '../routes'

export const xAmzTargetAwsShield20160616TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.TagResource',
  postXAmzTargetAWSShield20160616TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
