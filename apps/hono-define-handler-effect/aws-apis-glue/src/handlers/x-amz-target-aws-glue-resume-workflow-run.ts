import { Hono } from 'hono'
import { postXAmzTargetAWSGlueResumeWorkflowRunHandler } from '../routes'

export const xAmzTargetAwsGlueResumeWorkflowRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ResumeWorkflowRun',
  postXAmzTargetAWSGlueResumeWorkflowRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
