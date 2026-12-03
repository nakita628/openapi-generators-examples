import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCancelMLTaskRunHandler } from '../routes'

export const xAmzTargetAwsGlueCancelMlTaskRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CancelMLTaskRun',
  postXAmzTargetAWSGlueCancelMLTaskRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
