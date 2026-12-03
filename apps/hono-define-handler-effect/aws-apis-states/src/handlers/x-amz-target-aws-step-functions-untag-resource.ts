import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsUntagResourceHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.UntagResource',
  postXAmzTargetAWSStepFunctionsUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
