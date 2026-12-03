import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsUpdateMapRunHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsUpdateMapRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.UpdateMapRun',
  postXAmzTargetAWSStepFunctionsUpdateMapRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
