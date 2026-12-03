import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetJobBookmarkHandler } from '../routes'

export const xAmzTargetAwsGlueGetJobBookmarkHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetJobBookmark',
  postXAmzTargetAWSGlueGetJobBookmarkHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
