import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetUserDefinedFunctionHandler } from '../routes'

export const xAmzTargetAwsGlueGetUserDefinedFunctionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetUserDefinedFunction',
  postXAmzTargetAWSGlueGetUserDefinedFunctionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
