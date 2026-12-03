import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsSendTaskHeartbeatHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsSendTaskHeartbeatHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat',
  postXAmzTargetAWSStepFunctionsSendTaskHeartbeatHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
