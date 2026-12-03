import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616ListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsShield20160616ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.ListTagsForResource',
  postXAmzTargetAWSShield20160616ListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
