import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreatePipelineHandler } from '../routes'

export const xAmzTargetSageMakerCreatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreatePipeline',
  postXAmzTargetSageMakerCreatePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
