import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteUserDefinedFunctionHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteUserDefinedFunctionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction',
  postXAmzTargetAWSGlueDeleteUserDefinedFunctionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
