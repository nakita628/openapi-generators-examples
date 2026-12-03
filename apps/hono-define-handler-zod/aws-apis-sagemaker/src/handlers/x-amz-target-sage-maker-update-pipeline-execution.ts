import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdatePipelineExecutionHandler } from '../routes'

export const xAmzTargetSageMakerUpdatePipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdatePipelineExecution',
  postXAmzTargetSageMakerUpdatePipelineExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
