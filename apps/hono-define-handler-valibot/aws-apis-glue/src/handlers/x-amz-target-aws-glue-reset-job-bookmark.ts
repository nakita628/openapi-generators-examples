import { Hono } from 'hono'
import { postXAmzTargetAWSGlueResetJobBookmarkHandler } from '../routes'

export const xAmzTargetAwsGlueResetJobBookmarkHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ResetJobBookmark',
  postXAmzTargetAWSGlueResetJobBookmarkHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
