import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopPipelineExecutionHandler } from '../routes'

export const xAmzTargetSageMakerStopPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopPipelineExecution',
  postXAmzTargetSageMakerStopPipelineExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
