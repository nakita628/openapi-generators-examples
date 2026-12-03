import { Hono } from 'hono'
import { postXAmzTargetSageMakerSendPipelineExecutionStepFailureHandler } from '../routes'

export const xAmzTargetSageMakerSendPipelineExecutionStepFailureHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure',
  postXAmzTargetSageMakerSendPipelineExecutionStepFailureHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
