import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateUserDefinedFunctionHandler } from '../routes'

export const xAmzTargetAwsGlueCreateUserDefinedFunctionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateUserDefinedFunction',
  postXAmzTargetAWSGlueCreateUserDefinedFunctionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
