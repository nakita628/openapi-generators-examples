import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsPublishStateMachineVersionHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsPublishStateMachineVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion',
  postXAmzTargetAWSStepFunctionsPublishStateMachineVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
