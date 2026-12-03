import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetTagsHandler } from '../routes'

export const xAmzTargetAwsGlueGetTagsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetTags',
  postXAmzTargetAWSGlueGetTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
