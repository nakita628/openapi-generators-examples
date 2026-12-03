import { Hono } from 'hono'
import { postXAmzTargetSageMakerSendPipelineExecutionStepSuccessHandler } from '../routes'

export const xAmzTargetSageMakerSendPipelineExecutionStepSuccessHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess',
  postXAmzTargetSageMakerSendPipelineExecutionStepSuccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
