import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateSourceControlFromJobHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateSourceControlFromJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob',
  postXAmzTargetAWSGlueUpdateSourceControlFromJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
