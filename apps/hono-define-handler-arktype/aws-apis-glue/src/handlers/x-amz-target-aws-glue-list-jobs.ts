import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListJobsHandler } from '../routes'

export const xAmzTargetAwsGlueListJobsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListJobs',
  postXAmzTargetAWSGlueListJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
