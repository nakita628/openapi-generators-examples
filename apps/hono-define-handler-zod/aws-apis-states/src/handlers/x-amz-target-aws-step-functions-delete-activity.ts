import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsDeleteActivityHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsDeleteActivityHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DeleteActivity',
  postXAmzTargetAWSStepFunctionsDeleteActivityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
