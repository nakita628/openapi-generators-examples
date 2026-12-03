import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsTagResourceHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.TagResource',
  postXAmzTargetAWSStepFunctionsTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
