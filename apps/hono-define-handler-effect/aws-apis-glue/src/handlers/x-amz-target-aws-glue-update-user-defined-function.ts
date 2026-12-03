import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateUserDefinedFunctionHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateUserDefinedFunctionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction',
  postXAmzTargetAWSGlueUpdateUserDefinedFunctionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
