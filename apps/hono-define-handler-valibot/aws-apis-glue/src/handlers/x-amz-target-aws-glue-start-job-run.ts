import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStartJobRunHandler } from '../routes'

export const xAmzTargetAwsGlueStartJobRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartJobRun',
  postXAmzTargetAWSGlueStartJobRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
