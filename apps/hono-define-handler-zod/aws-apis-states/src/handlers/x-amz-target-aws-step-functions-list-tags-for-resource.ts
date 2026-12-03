import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListTagsForResource',
  postXAmzTargetAWSStepFunctionsListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
