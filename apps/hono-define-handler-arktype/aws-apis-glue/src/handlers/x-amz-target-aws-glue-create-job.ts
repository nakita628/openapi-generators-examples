import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateJobHandler } from '../routes'

export const xAmzTargetAwsGlueCreateJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateJob',
  postXAmzTargetAWSGlueCreateJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
