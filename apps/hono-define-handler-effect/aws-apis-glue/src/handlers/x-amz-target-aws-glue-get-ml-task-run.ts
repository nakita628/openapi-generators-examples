import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetMLTaskRunHandler } from '../routes'

export const xAmzTargetAwsGlueGetMlTaskRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetMLTaskRun',
  postXAmzTargetAWSGlueGetMLTaskRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
