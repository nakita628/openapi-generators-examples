import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStartMLEvaluationTaskRunHandler } from '../routes'

export const xAmzTargetAwsGlueStartMlEvaluationTaskRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun',
  postXAmzTargetAWSGlueStartMLEvaluationTaskRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
