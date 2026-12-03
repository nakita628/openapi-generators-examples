import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetUserDefinedFunctionsHandler } from '../routes'

export const xAmzTargetAwsGlueGetUserDefinedFunctionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetUserDefinedFunctions',
  postXAmzTargetAWSGlueGetUserDefinedFunctionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
