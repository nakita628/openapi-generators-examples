import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsCreateActivityHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsCreateActivityHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.CreateActivity',
  postXAmzTargetAWSStepFunctionsCreateActivityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
