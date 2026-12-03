import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteJobHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteJob',
  postXAmzTargetAWSGlueDeleteJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
