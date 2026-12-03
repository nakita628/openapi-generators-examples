import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetPlanHandler } from '../routes'

export const xAmzTargetAwsGlueGetPlanHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetPlan',
  postXAmzTargetAWSGlueGetPlanHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
