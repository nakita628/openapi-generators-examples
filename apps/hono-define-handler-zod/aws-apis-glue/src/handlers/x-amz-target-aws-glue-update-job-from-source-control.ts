import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateJobFromSourceControlHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateJobFromSourceControlHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl',
  postXAmzTargetAWSGlueUpdateJobFromSourceControlHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
