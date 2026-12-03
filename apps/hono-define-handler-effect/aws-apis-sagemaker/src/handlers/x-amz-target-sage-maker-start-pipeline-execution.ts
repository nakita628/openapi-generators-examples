import { Hono } from 'hono'
import { postXAmzTargetSageMakerStartPipelineExecutionHandler } from '../routes'

export const xAmzTargetSageMakerStartPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartPipelineExecution',
  postXAmzTargetSageMakerStartPipelineExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
